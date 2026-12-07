// The one prepared video, kept in this browser's private storage (OPFS): video.mp4 plus video.json,
// its description: { id, title, size, duration, mime, initEnd, index: [[byte offset, seconds], …] }.
// Only one at a time: preparing a new one replaces it.

const VIDEO = "video.mp4";
const META = "video.json";
const root = () => navigator.storage.getDirectory();

/** The prepared video's description, or null */
export async function loadPrepared() {
  try {
    const file = await (await (await root()).getFileHandle(META)).getFile();
    return JSON.parse(await file.text());
  } catch {
    return null;
  }
}

/** The prepared video itself, as a File (read lazily: fine for 10 GB) */
export async function preparedFile() {
  return (await (await root()).getFileHandle(VIDEO)).getFile();
}

/** Somewhere to write a new video.mp4 (the old one and its description are deleted first) */
export async function newVideoWriter() {
  await clearPrepared();
  const handle = await (await root()).getFileHandle(VIDEO, { create: true });
  return handle.createWritable();
}

export async function savePrepared(meta) {
  const writer = await (await (await root()).getFileHandle(META, { create: true })).createWritable();
  await writer.write(JSON.stringify(meta));
  await writer.close();
}

export async function clearPrepared() {
  const dir = await root();
  for (const name of [META, VIDEO]) await dir.removeEntry(name).catch(() => {});
}

/** Bytes we may still use, counting the space the current prepared video would free */
export async function freeSpace() {
  const { quota = 0, usage = 0 } = (await navigator.storage.estimate?.()) ?? {};
  const current = await preparedFile().then(
    (f) => f.size,
    () => 0,
  );
  return quota - usage + current;
}
