# Melodia Ardente

Site estático (HTML, CSS e JavaScript puro). Não precisa de instalação nem servidor.

## Testar no computador
Na pasta do projeto: `python -m http.server 8000` e abra http://localhost:8000.
(Abrindo o `index.html` com dois cliques, o YouTube costuma recusar o vídeo.)

## Publicar no GitHub Pages
1. **Criar o repositório:** em github.com, `+` > New repository, nome `melodia-ardente`, **Public**.
2. **Enviar os arquivos:** "uploading an existing file", arraste o **conteúdo** da pasta (o `index.html` deve ficar na raiz) e confirme em Commit changes.
3. **Ativar o Pages:** Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
4. **Acessar:** após alguns minutos, `https://SEU-USUARIO.github.io/melodia-ardente/`.
5. **Atualizar:** Add file > Upload files (ou edite pelo lápis) e faça o commit. Ou, com Git: `git add .`, `git commit -m "ajuste"`, `git push`.

O repositório e o site são públicos: qualquer pessoa com o link pode ler o poema.

## Onde mexer
- Textos e poema: `index.html`
- Cores e fontes: `css/style.css`
- Coruja e ramos: `js/animations.js`
- Música: ID do vídeo em `js/main.js`. Para começar num ponto exato, confira o tempo no vídeo e acrescente `&start=SEGUNDOS`.
