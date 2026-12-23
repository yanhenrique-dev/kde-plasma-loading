# Post para o r/kde

- Subreddit: https://www.reddit.com/r/kde/
- Link do projeto: https://github.com/yanhenrique-dev/kde-plasma-loading
- Link na KDE Store: https://store.kde.org/p/2385083/
- Vídeo para anexar (upload nativo do Reddit): `screenshots/preview.mp4` (640×360, 60 fps, 4,8 s — 2 ciclos)
- Imagem estática (alternativa): `contents/previews/splash.png` (1920×1080)

## Título (escolha um)

1. KDE Plasma Loading — a fully vector splash screen for KDE Plasma 6 (v1.1.1)
2. I rewrote my Plasma 6 splash screen as vector QML — no more 100 PNG frames
3. KDE Plasma Loading: animated vector splash screen for Plasma 6

## Texto (inglês — use este no r/kde)

```
Hi r/kde,

I made KDE Plasma Loading, an animated splash screen for KDE Plasma 6, and just released v1.1.1.

It started as 100 PNG frames (400×400), which looked blurry on HiDPI/4K displays and decoded a new image every 25 ms. In the latest version (v1.1.1) I rewrote the whole animation as vector shapes in QML: three dots and a chevron, drawn with QtQuick.Shapes and animated with a vsync-synced property animation. No raster images at all.

What changed:
- Vector rendering: sharp at any resolution/scale (720p to 4K/HiDPI)
- Much smaller package (~0.9 MB of PNGs → a few KB of QML)
- Sizing follows Kirigami.Units (gridUnit * 16)
- Respects the reduced-motion / animations-disabled preference: shows a static logo
- Fade in/out uses Kirigami.Units durations, matching the rest of Plasma
- Scripts now install/remove through kpackagetool6 (Plasma/LookAndFeel)

Preview: (attach screenshots/preview.mp4 here)
Repo + source: https://github.com/yanhenrique-dev/kde-plasma-loading

Install (Plasma 6):
    git clone https://github.com/yanhenrique-dev/kde-plasma-loading.git
    cd kde-plasma-loading
    ./install.sh

Or get it from System Settings → Colors & Themes → Splash Screen → Get New…, then pick "KDE Plasma Loading".
Preview without applying: ksplashqml kde-plasma-loading --test

It's MIT-licensed and based on the KDE Plasma logo animation I had made earlier for Plymouth. It's a community project, not an official KDE release. It's also on the KDE Store: https://store.kde.org/p/2385083/ (or install from the repo below).

Feedback and suggestions are welcome — especially from anyone running multi-monitor or unusual DPI setups. Happy to answer questions about the QML side too.
```

## Versão em português (para referência/crosspost)

```
Oi, r/kde!

Fiz o KDE Plasma Loading, uma tela de carregamento animada para o KDE Plasma 6, e acabei de lançar a v1.1.1.

Começou como 100 quadros PNG (400×400), que ficavam borrados em telas HiDPI/4K e decodificavam uma imagem nova a cada 25 ms. Na versão mais recente (v1.1.1) reescrevi toda a animação em vetor no QML: três círculos e um chevron, desenhados com QtQuick.Shapes e animados com uma animação sincronizada ao vsync. Sem imagens raster.

O que mudou:
- Renderização vetorial: nítido em qualquer resolução/escala (720p a 4K/HiDPI)
- Pacote muito menor (~0,9 MB de PNGs → poucos KB de QML)
- Tamanho segue Kirigami.Units (gridUnit * 16)
- Respeita a preferência de reduzir movimento/animações desativadas: mostra o logo estático
- Fade in/out usa durações do Kirigami.Units, como o resto do Plasma
- Scripts agora instalam/removem via kpackagetool6 (Plasma/LookAndFeel)

Preview: (anexar screenshots/preview.mp4)
Repositório: https://github.com/yanhenrique-dev/kde-plasma-loading

Instalação (Plasma 6):
    git clone https://github.com/yanhenrique-dev/kde-plasma-loading.git
    cd kde-plasma-loading
    ./install.sh

Ou pegue em Preferências do Sistema → Cores e Temas → Tela de Apresentação → Obter novos… e escolha "KDE Plasma Loading".
Pré-visualizar sem aplicar: ksplashqml kde-plasma-loading --test

Licença MIT. É um projeto da comunidade, sem afiliação oficial com o KDE. Também está na KDE Store: https://store.kde.org/p/2385083/ (ou instale pelo repositório abaixo).

Feedback é bem-vindo — principalmente de quem usa múltiplos monitores ou DPI fora do comum.
```

## Dicas para o post

- Anexe o `screenshots/preview.mp4` como vídeo nativo do Reddit (não como link) para aparecer o player.
- O tema se chama "KDE Plasma Loading", mas é um projeto da comunidade (não oficial do KDE); o próprio post já deixa isso claro.
- Se o auto-promoção for questionada, deixe claro que é código aberto (MIT) e que está no GitHub.
