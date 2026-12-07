// Preparing a video to share: turn the host's file into a fragmented MP4 that every browser's
// player can play piece by piece (Media Source Extensions), saved in OPFS (see store.js).
// Tracks already in a codec browsers play (H.264, VP9, AV1 video; AAC, Opus sound) are copied as
// they are, which is quick; others are re-encoded in the browser (WebCodecs), which takes a while.
// While writing, we note where each fragment starts and its time: that's the index viewers use to
// ask for the right piece when they jump. Fragments start at key frames: a re-encoded video gets one
// every FRAGMENT_SECONDS, so its fragments stay small; a copied one keeps the file's own (viewers
// fetch big fragments in pieces, see feed.js).
import {
  Input,
  Output,
  Conversion,
  BlobSource,
  StreamTarget,
  Mp4OutputFormat,
  ALL_FORMATS,
  getFirstEncodableVideoCodec,
  getFirstEncodableAudioCodec,
} from "mediabunny";
import { newVideoWriter, savePrepared, preparedFile, freeSpace, clearPrepared } from "./store.js";

export const MAX_BYTES = 10 * 1024 ** 3; // 10 GB
const COPY_VIDEO = ["avc", "vp9", "av1"];
const COPY_AUDIO = ["aac", "opus"];
const FRAGMENT_SECONDS = 2;

const playable = async (track) => {
  const codecs = await track.getCodecParameterString();
  return !!codecs && MediaSource.isTypeSupported(`video/mp4; codecs="${codecs}"`);
};

/** Copy the video if browsers play it as is; otherwise re-encode, with a key frame every FRAGMENT_SECONDS */
async function videoOptions(track) {
  if (COPY_VIDEO.includes(track.codec) && (await playable(track))) return { codec: track.codec };
  const codec = await getFirstEncodableVideoCodec(COPY_VIDEO, { width: track.displayWidth, height: track.displayHeight });
  if (!codec) throw new Error("This browser can’t convert that video.");
  return { codec, keyFrameInterval: FRAGMENT_SECONDS };
}

/** Copy the sound if browsers play it as is; otherwise re-encode: stereo at most, Opus always at 48 kHz
 *  (players reject an MP4 whose Opus says otherwise). No sound, or none we can make: discard it. */
async function audioOptions(track) {
  if (!track) return { discard: true };
  if (COPY_AUDIO.includes(track.codec) && (await playable(track))) return { codec: track.codec };
  const codec = await getFirstEncodableAudioCodec(COPY_AUDIO);
  if (!codec) return { discard: true };
  const options = { codec, numberOfChannels: Math.min(track.numberOfChannels, 2) };
  if (codec === "opus") options.sampleRate = 48000;
  return options;
}

/**
 * Prepares `file`; onProgress(0…1). Resolves with the description saved next to it, or throws
 * (with a message to show). signal: an AbortSignal to cancel.
 */
export async function prepare(file, { onProgress, signal }) {
  if (file.size > MAX_BYTES) throw new Error("That file is over 10 GB.");
  if ((await freeSpace()) < file.size * 1.1) throw new Error("Not enough space in this browser for that file.");
  navigator.storage.persist?.(); // ask the browser not to clear it when space runs low

  const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });
  const video = await input.getPrimaryVideoTrack();
  if (!video) throw new Error("No video found in that file.");
  const audio = await input.getPrimaryAudioTrack();

  const videoChoice = await videoOptions(video);
  const audioChoice = await audioOptions(audio);

  const writer = await newVideoWriter();
  const index = [];
  let initEnd = 0;
  const output = new Output({
    format: new Mp4OutputFormat({
      fastStart: "fragmented",
      minimumFragmentDuration: FRAGMENT_SECONDS,
      onMoov: (data, position) => (initEnd = position + data.length),
      onMoof: (data, position, timestamp) => index.push([position, timestamp]),
    }),
    target: new StreamTarget(writer, { chunked: true }),
  });
  const conversion = await Conversion.init({
    input,
    output,
    tracks: "primary",
    video: videoChoice,
    audio: audioChoice,
    showWarnings: false,
  });
  if (!conversion.isValid) {
    await clearPrepared();
    throw new Error(`Can’t convert that file (${conversion.discardedTracks.map((d) => `${d.track.type}: ${d.reason}`).join(", ")}).`);
  }
  const lostSound = audio && !conversion.utilizedTracks.includes(audio);
  conversion.onProgress = (p) => onProgress(p);
  const cancel = () => conversion.cancel();
  signal?.addEventListener("abort", cancel);
  try {
    await conversion.execute();
  } catch (err) {
    await clearPrepared();
    if (signal?.aborted) throw new Error("Canceled.", { cause: err });
    throw err;
  } finally {
    signal?.removeEventListener("abort", cancel);
  }

  const meta = {
    id: crypto.randomUUID().slice(0, 13),
    title: file.name,
    size: (await preparedFile()).size,
    duration: await input.computeDuration(),
    mime: await output.getMimeType(),
    initEnd,
    index,
    lostSound: !!lostSound,
  };
  await savePrepared(meta);
  return meta;
}
