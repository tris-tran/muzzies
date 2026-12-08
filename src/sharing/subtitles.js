// The main video's subtitles: one file, one language, picked by the host alongside the video. Read
// here into WebVTT (what <track> plays) and kept in the room with the main video (see main.js), so
// everyone has them: they're small, a film's are some 100 kB.
//
//   const { name, text } = await readSubtitles(file)   text: WebVTT   (throws if it isn't subtitles)

const MAX_BYTES = 1024 * 1024;

/** UTF-8, or else the old Windows encoding many .srt files still come in (accents, ñ…) */
function decode(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}

/** SRT → WebVTT: a header, and dots in the times instead of commas ("00:01:02,500" → "00:01:02.500") */
export function srtToVtt(srt) {
  const body = srt
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .replace(/(\d+):(\d{1,2}):(\d{1,2})[,.](\d{1,3})/g, (_, h, m, s, ms) =>
      [h.padStart(2, "0"), m.padStart(2, "0"), `${s.padStart(2, "0")}.${ms.padEnd(3, "0")}`].join(":"),
    );
  return `WEBVTT\n\n${body}\n`;
}

export async function readSubtitles(file) {
  if (file.size > MAX_BYTES) throw new Error("That subtitles file is too big (over 1 MB).");
  const text = decode(new Uint8Array(await file.arrayBuffer())).replace(/^\uFEFF/, "");
  let vtt = srtToVtt(text);
  if (/^WEBVTT/.test(text)) vtt = text.replace(/\r\n?/g, "\n");
  if (!vtt.includes("-->")) throw new Error(`${file.name} doesn't look like subtitles (an .srt file).`);
  return { name: file.name.replace(/\.[^.]+$/, "").slice(0, 80), text: vtt };
}
