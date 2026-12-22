#!/usr/bin/env bash
# Remove o splash Cadê Plasma do usuário atual.
set -euo pipefail

ID="kde-plasma-loading"
DEST="$HOME/.local/share/plasma/look-and-feel/$ID"

rm -rf "$DEST"
echo "Removido: $DEST"

# Se era o tema ativo, volta para o Breeze.
RC="$HOME/.config/ksplashrc"
if [[ -f "$RC" ]] && grep -q "^Theme=$ID$" "$RC"; then
    if command -v kwriteconfig6 >/dev/null 2>&1; then
        kwriteconfig6 --file ksplashrc --group KSplash --key Theme org.kde.breeze.desktop
        echo "Tema ativo restaurado para Breeze."
    fi
fi
