# KDE Store — publicação e atualização

Produto: **KDE Plasma Loading** · Categoria: **Plasma 6 Splashscreens** · Página publicada: https://store.kde.org/p/2385083/
Upload (passo único manual, exige login Opendesktop/Pling): https://store.kde.org/product/add

## Arquivos para enviar

| Campo da loja | Arquivo |
|---|---|
| Arquivo do produto (.tar.gz) | `dist/kde-plasma-loading-1.1.2.tar.gz` (gerar com `./scripts/package.sh`; mesmo arquivo anexado à Release v1.1.2) |
| Imagem de capa / preview | `contents/previews/splash.png` (1920×1080) |
| Preview animado/vídeo (se houver campo) | `screenshots/preview.webp` ou `screenshots/preview.mp4` (640×360, 60 fps) |
| Código-fonte / Homepage | https://github.com/yanhenrique-dev/kde-plasma-loading |
| Licença | MIT |

## Título

KDE Plasma Loading — Splash Screen for KDE Plasma 6

## Resumo curto (campo "Summary"/linha curta, se existir)

```
Animated vector splash screen for KDE Plasma 6 — sharp at any resolution, no PNG frames.
```

## Product Description (copiar/colar — inglês, público da loja)

```
Animated loading splash screen for KDE Plasma 6.

The KDE Plasma logo is drawn as vector shapes directly in QML (three dots and a chevron), looping every 2.4 seconds over a black background. No raster images: it stays sharp at any resolution or scale factor, from 720p to 4K/HiDPI.

Sizing follows Kirigami units, the animation is synced to the display refresh, and the logo is shown static when reduced motion / animations are disabled.

Install via System Settings > Colors & Themes > Splash Screen > Get New, or manually:
kpackagetool6 -t Plasma/LookAndFeel -i kde-plasma-loading-1.1.2.tar.gz

Preview without applying:  ksplashqml kde-plasma-loading --test

Requires Plasma 6. MIT licensed. Community project, not an official KDE release.

Project page, source and install/remove scripts:
https://github.com/yanhenrique-dev/kde-plasma-loading
```

## Descrição em português (alternativa)

```
Tela de carregamento animada para o KDE Plasma 6.

O logo do KDE Plasma é desenhado em vetor no próprio QML (três círculos e um chevron), em loop contínuo de 2,4 segundos sobre fundo preto. Sem imagens raster: fica nítido em qualquer resolução ou escala, de 720p a 4K/HiDPI.

O tamanho segue unidades do Kirigami, a animação é sincronizada à taxa de atualização da tela e o logo aparece estático quando animações/"reduzir movimento" estão desativadas.

Instale em Preferências do Sistema > Cores e Temas > Tela de Apresentação > Obter novos, ou manualmente com o kpackagetool6. Pré-visualize com: ksplashqml kde-plasma-loading --test

Requer Plasma 6. Licença MIT. Projeto da comunidade, sem afiliação oficial com o KDE.

Página do projeto, código-fonte e scripts de instalação/remoção:
https://github.com/yanhenrique-dev/kde-plasma-loading
```

## Tags sugeridas

kde, plasma, plasma6, splash, splashscreen, loading, boot, animated, vector, minimal, black, logo

## Atualizar o produto já publicado (2385083)

A KDE Store não tem API oficial de escrita — a atualização é feita pelo editor do produto (o mesmo caminho que o KNS/“Obter novos…” usa para baixar o arquivo).

1. Entre em https://store.kde.org/ com a conta Opendesktop/Pling dona do produto.
2. Clique no avatar/menu do usuário (canto superior direito) → **Products** → encontre **KDE Plasma Loading** → **Edit**. O editor também abre direto em https://store.kde.org/p/2385083/edit.
3. **Basics**: ajuste o nome para `KDE Plasma Loading`, o campo **Version** para `1.1.2` e cole a descrição nova (seção acima). Troque a imagem de capa/preview por `contents/previews/splash.png` e, se houver campo de vídeo, envie `screenshots/preview.mp4` (ou `preview.webp`).
4. **Files**: envie `dist/kde-plasma-loading-1.1.2.tar.gz` (gerado por `./scripts/package.sh`; mesmo arquivo da Release v1.1.2). Deixe o arquivo novo como compatível com OCS/“Get New Stuff” e **arquive/remova o tarball antigo (1.1.1 ou anterior)** — só o mais recente compatível deve ser oferecido em *Obter novos…*.
5. **Changelogs**: adicione uma entrada `1.1.2` com o resumo (pode colar as notas da Release v1.1.2 do GitHub).
6. Salve. A loja pode exibir *“Product will be validated from our moderators”* — é normal, aguarde a moderação/indexação (alguns minutos a algumas horas).
7. Confira em outra máquina/sessão: Preferências do Sistema → Cores e Temas → Tela de Apresentação → **Obter novos…** deve baixar a v1.1.2; quem já tinha a 1.0.0 instalada vê a atualização disponível.

### Automatizar as próximas atualizações (opcional)

Existe uma GitHub Action não oficial, [LabyStudio/opendesktop-publish](https://github.com/LabyStudio/opendesktop-publish), que faz login no OpenDesktop e usa as mesmas páginas do editor para enviar o tarball de uma Release, ajustar a versão e publicar o changelog. Precisa guardar usuário/senha do OpenDesktop nos secrets do repositório (`OPENDESKTOP_USERNAME` / `OPENDESKTOP_PASSWORD`) e `product-id: 2385083`.

## Depois de atualizar

1. Conferir se o download da loja baixa o `.tar.gz` novo e se ele instala pelo “Obter novos…” das Preferências (categoria Plasma 6 Splashscreens).
2. Atualizações futuras: gerar novo tarball, subir nova versão do produto na loja e nova Release no GitHub com o mesmo arquivo.
