#!/usr/bin/env bash
# Build the portfolio + blog into one folder, the same way CI does, then optionally serve it.
#   scripts/build-local.sh          build into ./public-local
#   scripts/build-local.sh serve    build, then serve on http://localhost:8000
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public-local
rm -rf "$OUT"
hugo --minify --baseURL http://localhost:8000/blog/ --destination "$OUT/blog"
cp index.html styles.css script.js robots.txt sitemap.xml "$OUT/"
mkdir -p "$OUT/assets/projects"
cp assets/favicon.svg assets/avatar.jpg assets/analytics.js "$OUT/assets/"
cp assets/*.pdf "$OUT/assets/" 2>/dev/null || true
cp assets/projects/* "$OUT/assets/projects/" 2>/dev/null || true
rm -f "$OUT/assets/projects/README.md"
echo "Built into $OUT/"
if [[ "${1:-}" == "serve" ]]; then python3 -m http.server 8000 --directory "$OUT"; fi
