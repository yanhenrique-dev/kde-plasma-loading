# Publicar na KDE Store — roteiro pronto

Produto: **KDE Plasma Loading** · Categoria: **Plasma 6 Splashscreens**
Upload (passo único manual, exige login Opendesktop/Pling): https://store.kde.org/product/add

## Arquivos para enviar

| Campo da loja | Arquivo |
|---|---|
| Arquivo do produto (.tar.gz) | `dist/kde-plasma-loading-1.1.1.tar.gz` (gerar com `./scripts/package.sh`; mesmo arquivo anexado à Release v1.1.1) |
| Imagem de capa / preview | `contents/previews/splash.png` (1920×1080) |
| Preview animado/vídeo (se houver campo) | `screenshots/preview.webp` ou `screenshots/preview.mp4` (640×360, 60 fps) |
| Código-fonte / Homepage | https://github.com/yanhenrique-dev/kde-plasma-loading |
| Licença | MIT |

## Título

KDE Plasma Loading — Splash Screen for KDE Plasma 6

## Descrição (copiar/colar — inglês, público da loja)

```
Animated loading splash screen for KDE Plasma 6.

The KDE Plasma logo is drawn as vector shapes directly in QML (three dots and a chevron), looping every 2.4 seconds over a black background. No raster images: it stays sharp at any resolution or scale factor, from 720p to 4K/HiDPI.

Sizing follows Kirigami units, the animation is synced to the display refresh, and the logo is shown static when reduced motion / animations are disabled.

Install via System Settings > Colors & Themes > Splash Screen > Get New, or manually:
kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.1.1.tar.gz

Preview without applying:  ksplashqml kde-plasma-loading --test

Requires Plasma 6. MIT licensed. Community project, not an official KDE release. Source and install/remove scripts on GitHub.
```

## Descrição em português (alternativa)

```
Tela de carregamento animada para o KDE Plasma 6.

O logo do KDE Plasma é desenhado em vetor no próprio QML (três círculos e um chevron), em loop contínuo de 2,4 segundos sobre fundo preto. Sem imagens raster: fica nítido em qualquer resolução ou escala, de 720p a 4K/HiDPI.

O tamanho segue unidades do Kirigami, a animação é sincronizada à taxa de atualização da tela e o logo aparece estático quando animações/"reduzir movimento" estão desativadas.

Instale em Preferências do Sistema > Cores e Temas > Tela de Apresentação > Obter novos, ou manualmente com o kpackagetool6. Pré-visualize com: ksplashqml kde-plasma-loading --test

Requer Plasma 6. Licença MIT. Projeto da comunidade, sem afiliação oficial com o KDE.
```

## Tags sugeridas

kde, plasma, plasma6, splash, splashscreen, loading, boot, animated, vector, minimal, black, logo

## Depois de publicar

1. Colar a URL do produto no README (seção de instalação) e no post do Reddit (`REDDIT.md`).
2. Na KDE Store, conferir se o download baixa o `.tar.gz` e se ele instala pelo "Obter novos…" das Preferências (categoria Plasma 6 Splashscreens).
3. Atualizações futuras: gerar novo tarball, subir nova versão do produto na loja e nova Release no GitHub com o mesmo arquivo.
