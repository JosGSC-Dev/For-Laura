# Melodia Ardente

Experiência romântica e interativa feita para Laura. Site estático, desenvolvido com HTML, CSS e JavaScript puro, preparado para GitHub Pages.

## Testar localmente

Na pasta `melodia-ardente`, execute:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` no navegador. É preferível usar um servidor local em vez de abrir o `index.html` diretamente, especialmente para testar o player incorporado do YouTube.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `melodia-ardente`).
2. Envie o conteúdo desta pasta para a raiz do repositório; `index.html` deve ficar na raiz.
3. Acesse **Settings > Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
5. Após a publicação, acesse `https://SEU-USUARIO.github.io/melodia-ardente/`.
6. Para atualizar o site, envie os arquivos alterados e faça um novo commit.

## Música de Undertale

O player utiliza o vídeo oficial incorporado do YouTube, sem baixar ou hospedar o áudio. O vídeo Pianotale, do Sheet Music Boss, traz a faixa **Once Upon a Time** a partir de `0:03`; a faixa seguinte começa em `1:28`. Por isso, o player usa os parâmetros `start=3` e `end=88` para enquadrar o trecho escolhido.

O player aparece como um mini player fixo no canto inferior da tela, permanecendo visível enquanto a carta é rolada. O botão **×** interrompe a música imediatamente e fecha o mini player. O parâmetro `end=88` encerra a reprodução em 1:28, antes do início da faixa seguinte. A reprodução depende de conexão com a internet e da disponibilidade do vídeo e do player do YouTube no navegador. Se a incorporação não carregar, use o link **Abrir no YouTube** exibido abaixo do vídeo.

## Onde editar

- `index.html`: textos, poema, telas, ilustração principal do piano e estrutura do player.
- `css/style.css`: paleta, tipografia, layout mobile-first, animações e responsividade.
- `js/animations.js`: desenho SVG da coruja principal, ramos e estrelas. Duas pequenas corujas decorativas cruzam a tela por trás da carta, em movimento lento e discreto, sem interceptar toques.
- `js/piano.js`: teclado interativo de duas oitavas (Dó 4 a Dó 6) e síntese de notas individuais com timbre suave inspirado em piano pela Web Audio API.
- `js/main.js`: navegação, animações de revelação e incorporação do vídeo.
- `assets/icons/coruja.svg`: favicon.

## Observações

- O site não utiliza backend, banco de dados, chaves secretas ou instalação de dependências.
- O teclado interativo gera notas individuais; não reproduz a melodia de Undertale.
- O site e o poema ficarão públicos para qualquer pessoa que acessar o endereço do GitHub Pages.
- O Google Fonts é uma melhoria visual opcional; fontes de sistema são utilizadas como alternativa caso a conexão externa não esteja disponível.
