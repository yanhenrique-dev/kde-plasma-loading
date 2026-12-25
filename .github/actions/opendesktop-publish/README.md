# opendesktop-publish (vendored, patched)

Cópia da GitHub Action [LabyStudio/opendesktop-publish](https://github.com/LabyStudio/opendesktop-publish) v1.1.1 (MIT, © 2026 LabyStudio), mantida aqui em `.github/actions/` para publicar as Releases na KDE Store.

**Patch local:** o serviço de arquivos da OpenDesktop passou a usar *upload tickets* (`data-uploadticket-uri` → `POST /p/<id>/uploadticket/` → upload no URL assinado retornado). A versão original procurava `fileUri`/`client_id`/`owner_id` embutidos no HTML da página de edição e falhava com `the edit page has no fileServerUri, clientId, ownerId`. `src/opendesktop.js` foi ajustado para usar o fluxo de ticket (mantendo o fluxo antigo como fallback) e aceitar respostas `ok`/`success` no registro do arquivo.

Licença original em `LICENSE`.
