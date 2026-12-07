// YouTube: finding the video id in a link, and loading the IFrame Player API once.

/** "https://youtu.be/ID", "…watch?v=ID", "…/shorts/ID", "…/embed/ID" or the bare ID → ID, or '' */
export function youtubeId(text) {
  const s = text.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const url = new URL(s);
    if (url.hostname === "youtu.be") return url.pathname.slice(1, 12);
    if (url.hostname.endsWith("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;
      const m = url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/);
      if (m) return m[1];
    }
  } catch {
    /* not a link */
  }
  return "";
}

let api = null;
/** Resolves with window.YT once the IFrame API is ready */
export function loadYouTube() {
  api ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
  return api;
}
