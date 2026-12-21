#!/usr/bin/env bash
# Rebuilds every brand asset from source with Bun and the system Chromium
# (CHROME_BIN overrides /usr/bin/chromium). No npm dependencies.
set -euo pipefail
cd "$(dirname "$0")"
B=../brand R=../readme S=../social
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$B" "$R" "$S" ../demo

bun logo.ts "$TMP"
bun art.ts

# One browser for every static render.
{
  echo '['
  for t in dark light; do
    for s in 512 1024; do echo "[\"$B/logo-$t.svg\",\"$B/logo-$t-$s.png\",$s,$s],"; done
  done
  for s in 512 1024; do echo "[\"$B/logo-mono.svg\",\"$B/logo-mono-$s.png\",$s,$s],"; done
  echo "[\"$TMP/favicon-16.svg\",\"$B/favicon-16.png\",16,16],"
  echo "[\"$B/favicon-dark.svg\",\"$B/favicon-32.png\",32,32],"
  echo "[\"$TMP/favicon-48.svg\",\"$B/favicon-48.png\",48,48],"
  echo "[\"$TMP/apple-touch.svg\",\"$B/apple-touch-icon.png\",180,180],"
  for t in dark light; do
    echo "[\"hero.html\",\"$R/hero-$t.png\",800,440,2,\"$t\"],"
    echo "[\"hero.html\",\"$R/hero-narrow-$t.png\",360,520,2,\"$t\"],"
  done
  echo "[\"banner.html\",\"$S/npm-banner.png\",1200,400,1,\"dark\"],"
  echo "[\"social.html\",\"$S/social-preview.png\",1280,640,1,\"dark\"]"
  echo ']'
} >"$TMP/jobs.json"
bun render.ts --batch "$TMP/jobs.json"

bun ico.ts "$B/favicon.ico" "$B/favicon-16.png" "$B/favicon-32.png" "$B/favicon-48.png"
bun demo.ts
echo "assets rebuilt"
