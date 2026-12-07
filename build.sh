#!/usr/bin/env bash
# Builds the site into docs/: a static website (plain HTML, JS and CSS, relative paths), ready to
# be served by any static host, from any folder.
set -euo pipefail
cd "$(dirname "$0")"

[[ -d node_modules ]] || npm install
npx vite build
touch docs/.nojekyll # GitHub Pages: serve the files as they are (no Jekyll, which skips names starting with _)
echo "==> docs/ is ready"
