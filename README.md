# Cadê Plasma Loading — Tela de carregamento do KDE Plasma 6

![Animação do splash](screenshots/preview.webp)

Tela de apresentação (splash/loading) animada para **KDE Plasma 6**: o logo do Cadê Plasma em **100 quadros PNG** (400×400, fundo transparente), em loop contínuo de **2,5 s** (40 fps), sobre fundo preto.

> Esta é a versão **KSplash** (a tela que aparece enquanto o Plasma abre). A animação reaproveita os quadros da versão Plymouth (boot) anterior, que não faz parte deste pacote.

## Instalação

### 1) Pelas Preferências do Sistema (recomendado)

Preferências do Sistema → **Cores e Temas → Tela de Apresentação** → **Obter novos…**

### 2) Pelo script (sem root, só para o seu usuário)

```bash
git clone https://github.com/yanhenrique-dev/kde-plasma-loading.git
cd kde-plasma-loading
./install.sh
```

Depois selecione em **Cores e Temas → Tela de Apresentação** → **Cadê Plasma Loading**.

### 3) Manual com o tarball da Release

Baixe `kde-plasma-loading-1.0.0.tar.gz` da [Release](https://github.com/yanhenrique-dev/kde-plasma-loading/releases) e rode:

```bash
kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.0.0.tar.gz
```

## Pré-visualizar sem aplicar

```bash
ksplashqml kde-plasma-loading --test
```

## Desinstalar

```bash
./uninstall.sh
# ou: kpackagetool6 -t Plasma/LookAndFeel -r kde-plasma-loading
```

## Estrutura do repositório

```
metadata.json              Metadados do pacote Plasma/LookAndFeel (Id = kde-plasma-loading)
contents/
  splash/
    Splash.qml             Ciclo de quadros a 40 fps, fundo preto, fade por estágio do KSplash
    images/frames/         frame-001.png … frame-100.png (fonte canônica da animação)
  previews/splash.png      Miniatura 1920×1080 para Preferências/KDE Store
install.sh / uninstall.sh  Instala/remove em ~/.local/share/plasma/look-and-feel/
scripts/package.sh         Gera dist/kde-plasma-loading-1.0.0.tar.gz (upload KDE Store)
source/                    Gerador dos quadros (render-loop.html + render-frames.cjs)
screenshots/               preview.webp / preview.mp4 / contact-sheet.png
STORE.md                   Roteiro + textos prontos para publicar na KDE Store
```

## Regerar os quadros

```bash
npm i -D playwright-core   # e um Chromium disponível (ou defina CHROMIUM_PATH)
node source/render-frames.cjs
```

Os quadros cobrem 2,4 s da animação original (24 ms por quadro); reproduzidos a 40 fps pelo `Splash.qml`, o ciclo fica em 2,5 s.

Requer **Plasma 6**. Licença **MIT** — veja [LICENSE](LICENSE).

---

## English

Animated splash (loading) screen for KDE Plasma 6: the Cadê Plasma logo as 100 transparent PNG frames (400×400) looping every 2.5 s at 40 fps over a black background. Install via System Settings → Colors & Themes → Splash Screen → Get New…, with `./install.sh`, or `kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.0.0.tar.gz`. Preview with `ksplashqml kde-plasma-loading --test`. Requires Plasma 6. MIT licensed.