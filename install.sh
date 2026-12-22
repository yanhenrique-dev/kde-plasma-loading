#!/usr/bin/env bash
# Instala o splash Cadê Plasma (KSplash, Plasma 6) para o usuário atual — sem root.
# Depois selecione em: Preferências do Sistema → Cores e Temas → Tela de Apresentação.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ID="kde-plasma-loading"
DEST="$HOME/.local/share/plasma/look-and-feel/$ID"

echo "==> Instalando $ID em $DEST"
rm -rf "$DEST"
mkdir -p "$DEST"
cp "$HERE/metadata.json" "$DEST/"
cp -r "$HERE/contents" "$DEST/"

if command -v kpackagetool6 >/dev/null 2>&1; then
    kpackagetool6 -t Plasma/LookAndFeel -s "$ID" >/dev/null 2>&1 || true
fi

echo "OK. Selecione em Preferências do Sistema → Cores e Temas → Tela de Apresentação."
echo "Pré-visualizar sem aplicar:  ksplashqml $ID --test"
