#!/usr/bin/env bash
# Remove o splash KDE Plasma Loading do usuário atual.
set -euo pipefail

ID="kde-plasma-loading"
DEST="${XDG_DATA_HOME:-$HOME/.local/share}/plasma/look-and-feel/$ID"

if command -v kpackagetool6 >/dev/null 2>&1; then
    kpackagetool6 -t Plasma/LookAndFeel -r "$ID" >/dev/null 2>&1 || rm -rf "$DEST"
else
    rm -rf "$DEST"
fi
echo "Removido: $DEST"

# Se era o tema ativo, volta para o Breeze.
RC="$HOME/.config/ksplashrc"
if [[ -f "$RC" ]] && grep -q "^Theme=$ID$" "$RC"; then
    if command -v kwriteconfig6 >/dev/null 2>&1; then
        kwriteconfig6 --file ksplashrc --group KSplash --key Theme org.kde.breeze.desktop
        echo "Tema ativo restaurado para Breeze."
    fi
fi
