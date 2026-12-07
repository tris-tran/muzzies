import basicSsl from "@vitejs/plugin-basic-ssl";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// MUZZIES_LAN=1 (./run-dev.sh): the dev server is open to the local network, to try it on a phone.
// Over HTTPS, with a self-signed certificate (accept the warning once): plain http://<ip> isn't a
// secure context, and the app needs one (its keys, the video storage, the one-tab lock).
const lan = process.env.MUZZIES_LAN === "1";

// Builds into docs/ (./build.sh): a static website. Relative paths, so it works from any folder,
// e.g. https://<user>.github.io/<repo>/, without any config: GitHub Pages can serve docs/ straight
// from the branch. (Vite's "copy public/ into the build" folder is off: there are no static files to copy.)
export default defineConfig({
  plugins: [svelte(), lan && basicSsl()].filter(Boolean),
  base: "./",
  publicDir: false,
  // The video converter (mediabunny, ~600 kB) is its own chunk, only loaded by a host who shares a file
  build: { outDir: "docs", emptyOutDir: true, chunkSizeWarningLimit: 700 },
  // IPv4 (all of the computer's addresses on the network, or just this computer): Firefox finds no
  // addresses for WebRTC in a page served from [::1], which is what "localhost" can bind to.
  server: { host: (lan && "0.0.0.0") || "127.0.0.1" },
  preview: { host: "127.0.0.1" },
});
