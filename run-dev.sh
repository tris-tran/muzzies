#!/usr/bin/env bash
# Runs the dev server, with live reload, open to the local network so you can try it on a phone.
# Ctrl+C stops it.
#   On this computer: https://localhost:5173
#   On a phone on the same Wi-Fi: the "Network" address it prints (https://192.168.…:5173)
# It's HTTPS with a self-signed certificate: the browser warns once, accept it ("Advanced" →
# "Proceed"). Plain http wouldn't do on a phone: the app needs a secure context.
# To try a room with two people on one computer, open it in a normal and a private window
# (each window needs its own storage, so each one is a different person).
set -euo pipefail
cd "$(dirname "$0")"

[[ -d node_modules ]] || npm install
MUZZIES_LAN=1 exec npx vite --port 5173 --strictPort
