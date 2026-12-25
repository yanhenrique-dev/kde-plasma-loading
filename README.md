# KDE Plasma Loading — Tela de carregamento do KDE Plasma 6

![Animação do splash](screenshots/preview.webp)

Tela de apresentação (splash/loading) animada para **KDE Plasma 6**: o logo do KDE Plasma desenhado em **vetor no próprio QML** (três círculos e um chevron), em loop contínuo de **2,4 s**, sobre fundo preto.

> Esta é a versão **KSplash** (a tela que aparece enquanto o Plasma abre). A animação reaproveita os keyframes da versão Plymouth (boot) anterior, que não faz parte deste pacote.

Como a animação é vetorial (sem imagens raster), o logo fica nítido em qualquer resolução/escala (HiDPI/4K), o pacote tem poucos KB e a animação é sincronizada aos quadros da tela. O tamanho segue `Kirigami.Units.gridUnit * 14` e, quando o usuário desativa animações/"reduzir movimento", o logo aparece estático.

## Instalação

### 1) Pelas Preferências do Sistema (recomendado)

Preferências do Sistema → **Cores e Temas → Tela de Apresentação** → **Obter novos…** — procure por **KDE Plasma Loading**.

Página do tema na KDE Store: https://store.kde.org/p/2385083/

### 2) Pelo script (sem root, só para o seu usuário)

```bash
git clone https://github.com/yanhenrique-dev/kde-plasma-loading.git
cd kde-plasma-loading
./install.sh
```

O script instala via `kpackagetool6 -t Plasma/LookAndFeel` (com fallback para cópia manual em `~/.local/share/plasma/look-and-feel/`).
Depois selecione em **Cores e Temas → Tela de Apresentação** → **KDE Plasma Loading**.

### 3) Manual com o tarball da Release

Baixe `kde-plasma-loading-1.1.2.tar.gz` da [Release](https://github.com/yanhenrique-dev/kde-plasma-loading/releases) e rode:

```bash
kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.1.2.tar.gz
```

## Pré-visualizar sem aplicar

```bash
ksplashqml kde-plasma-loading --test
# ou em janela: ksplashqml kde-plasma-loading --test --window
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
  splash/Splash.qml        Animação vetorial (QtQuick.Shapes + Kirigami), fade por estágio do KSplash
  previews/splash.png      Miniatura 1920×1080 para Preferências/KDE Store
install.sh / uninstall.sh  Instala/remove via kpackagetool6 (com fallback manual)
scripts/package.sh         Gera dist/kde-plasma-loading-<versão>.tar.gz (upload KDE Store)
screenshots/               preview.webp / preview.mp4 / contact-sheet.png
STORE.md                   Roteiro + textos prontos para publicar/atualizar na KDE Store
REDDIT.md                  Texto pronto para divulgar no r/kde
.github/workflows/kde-store.yml  Publica cada Release automaticamente na KDE Store (action não oficial)
.github/actions/opendesktop-publish/  Cópia local da action com patch do fluxo de upload ticket
```

## Personalizar a animação

Tudo fica em `contents/splash/Splash.qml`:

- geometria dos 3 círculos (`LogoDot`) e do chevron (`PathSvg`) nas coordenadas do viewBox 1525×1467;
- tempos e escalas em `dotDefinitions`, `dotTimes`, `dotScales`, `chevronTimes` e `chevronValues`;
- duração do ciclo em `cycleDuration` (2400 ms) e cor em `logoColor`;
- tamanho em `logoSize` (`Kirigami.Units.gridUnit * 14`).

As curvas de easing (`ease-out`, `ease-in` e o overshoot final) são reproduzidas em `bezierEasing()`.
A v1.0.0 usava 100 quadros PNG 400×400 (`source/render-frames.cjs`); eles foram substituídos por esta animação vetorial.

Requer **Plasma 6** (Qt 6, Kirigami e QtQuick.Shapes já incluídos no Plasma). Licença **MIT** — veja [LICENSE](LICENSE).
Projeto da comunidade, sem afiliação oficial com o KDE.

---

## English

Animated splash (loading) screen for KDE Plasma 6: the KDE Plasma logo is drawn as vector shapes directly in QML (three dots and a chevron), looping every 2.4 s over a black background. Because it is fully vector, it stays sharp at any resolution or scale factor (HiDPI/4K), the package is only a few KB, and the animation is synced to the display refresh. Sizing follows `Kirigami.Units.gridUnit * 14`, and a static logo is shown when animations/reduced motion are disabled.

Install via System Settings → Colors & Themes → Splash Screen → Get New… (or from the KDE Store page: https://store.kde.org/p/2385083/), with `./install.sh`, or with `kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.1.2.tar.gz`. Preview with `ksplashqml kde-plasma-loading --test`. Requires Plasma 6. MIT licensed. Community project, not an official KDE release.
