#!/usr/bin/env bash
# Gera dist/kde-plasma-loading-<versão>.tar.gz — arquivo de upload da KDE Store
# (categoria "Plasma 6 Splashscreens") e da Release do GitHub.
# Estrutura interna: pasta kde-plasma-loading/ com metadata.json + contents/.
set -euo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
ID="kde-plasma-loading"
VERSION="$(sed -n 's/^[[:space:]]*"Version":[[:space:]]*"\([^"]*\)".*/\1/p' "$HERE/metadata.json" | head -n1)"
STAGE="$HERE/dist/stage"
OUT="$HERE/dist/$ID-$VERSION.tar.gz"

rm -rf "$STAGE"
mkdir -p "$STAGE/$ID"
cp "$HERE/metadata.json" "$STAGE/$ID/"
cp -r "$HERE/contents" "$STAGE/$ID/"

mkdir -p "$HERE/dist"
tar -czf "$OUT" -C "$STAGE" "$ID"
rm -rf "$STAGE"

echo "OK: $OUT"
LIST="$(tar -tzf "$OUT")"
printf '%s\n' "$LIST" | sed -n '1,12p' || true
echo "... ($(printf '%s\n' "$LIST" | wc -l) arquivos no total)"
sha256sum "$OUT"
