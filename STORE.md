# Publicar na KDE Store — roteiro pronto

Produto: **Cadê Plasma Loading** · Categoria: **Plasma 6 Splashscreens**
Upload (passo único manual, exige login Opendesktop/Pling): https://store.kde.org/product/add

## Arquivos para enviar

| Campo da loja | Arquivo |
|---|---|
| Arquivo do produto (.tar.gz) | `dist/kde-plasma-loading-1.0.0.tar.gz` (gerar com `./scripts/package.sh`; mesmo arquivo anexado à Release v1.0.0) |
| Imagem de capa / preview | `contents/previews/splash.png` (1920×1080) |
| Preview animado/vídeo (se houver campo) | `screenshots/preview.webp` / `screenshots/preview.mp4` |
| Código-fonte / Homepage | https://github.com/yanhenrique-dev/kde-plasma-loading |
| Licença | MIT |

## Título

Cadê Plasma Loading — KDE Plasma 6 Splash Screen

## Descrição (copiar/colar — inglês, público da loja)

```
Animated loading splash screen for KDE Plasma 6.

The Cadê Plasma logo animates in 100 transparent PNG frames (400x400), looping continuously every 2.5 seconds at 40 fps over a black background.

Install via System Settings > Colors & Themes > Splash Screen > Get New, or manually:
kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.0.0.tar.gz

Preview without applying:  ksplashqml kde-plasma-loading --test

Requires Plasma 6. MIT licensed. Source and install/remove scripts on GitHub.
```

## Descrição em português (alternativa)

```
Tela de carregamento animada para o KDE Plasma 6.

O logo do Cadê Plasma é animado em 100 quadros PNG transparentes (400x400), em loop contínuo de 2,5 segundos a 40 fps, sobre fundo preto.

Instale em Preferências do Sistema > Cores e Temas > Tela de Apresentação > Obter novos, ou manualmente com o kpackagetool6. Pré-visualize com: ksplashqml kde-plasma-loading --test

Requer Plasma 6. Licença MIT.
```

## Tags sugeridas

kde, plasma, plasma6, splash, splashscreen, loading, boot, animated, minimal, black, logo

## Depois de publicar

1. Colar a URL do produto no README (seção de instalação).
2. Na KDE Store, conferir se o download baixa o `.tar.gz` e se ele instala pelo "Obter novos…" das Preferências (categoria Plasma 6 Splashscreens).
3. Atualizações futuras: gerar novo tarball, subir nova versão do produto na loja e nova Release no GitHub com o mesmo arquivo.