#!/usr/bin/env bash
# Instala o splash KDE Plasma Loading (KSplash, Plasma 6) para o usuário atual — sem root.
# Depois selecione em: Preferências do Sistema → Cores e Temas → Tela de Apresentação.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ID="kde-plasma-loading"
DEST="${XDG_DATA_HOME:-$HOME/.local/share}/plasma/look-and-feel/$ID"

echo "==> Instalando $ID em $DEST"

# Pacote limpo (só metadata.json + contents/) para o kpackagetool6.
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
cp "$HERE/metadata.json" "$STAGE/"
cp -r "$HERE/contents" "$STAGE/"

fallback_install() {
    # Cópia manual no diretório do usuário (sistemas sem kpackagetool6 ou sem a
    # estrutura Plasma/LookAndFeel instalada).
    echo "Aviso: kpackagetool6 não pôde instalar o pacote; copiando manualmente."
    rm -rf "$DEST"
    mkdir -p "$DEST"
    cp "$HERE/metadata.json" "$DEST/"
    cp -r "$HERE/contents" "$DEST/"
}

if command -v kpackagetool6 >/dev/null 2>&1; then
    if [[ -d "$DEST" ]]; then
        kpackagetool6 -t Plasma/LookAndFeel -u "$STAGE" \
            || kpackagetool6 -t Plasma/LookAndFeel -i "$STAGE" \
            || fallback_install
    else
        kpackagetool6 -t Plasma/LookAndFeel -i "$STAGE" || fallback_install
    fi
else
    fallback_install
fi

echo "OK. Selecione em Preferências do Sistema → Cores e Temas → Tela de Apresentação."
echo "Pré-visualizar sem aplicar:  ksplashqml $ID --test   (ou --window para abrir em janela)"
