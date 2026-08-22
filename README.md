# FLIPERAMA

Portal web de jogos de fliperama clássicos, jogáveis direto no navegador via emulação do [Internet Archive](https://archive.org/details/internetarcade). Catálogo com 28 títulos (Space Invaders, Pac-Man, Out Run, Metal Slug, Street Fighter e mais), busca instantânea, filtros por categoria e estética neon retrô.

## Funcionalidades

- **Catálogo de jogos** — cards gerados a partir de `js/games.js`, com título, ano, categoria e cor temática.
- **Busca instantânea** — filtra por título, categoria ou ano conforme você digita.
- **Filtros por categoria** — Clássico, Plataforma, Tiro, Luta, Corrida, Esporte e Aventura.
- **Modal de jogo** — emulador carregado em iframe (Emularity/MAME via Archive.org).
- **Emuladores alternativos** — cada jogo oferece versões para outras plataformas (NES, Genesis, Atari 2600, PSX etc.).
- **Tela cheia** — botão no modal usando Fullscreen API.
- **Acessibilidade** — skip link, `aria-live` no contador, navegação por teclado (`ESC` fecha o modal).
- **Detalhes visuais** — letreiro neon piscante, marquee estilo arcade e botão "INSERT COIN" interativo.

## Stack

Projeto estático puro — **sem build, sem dependências, sem framework**:

| Camada | Tecnologia |
|---|---|
| Marcação | HTML5 semântico |
| Estilo | CSS3 custom properties, animações |
| Lógica | JavaScript vanilla (ES6+, IIFE) |
| Fontes | Google Fonts — Press Start 2P + Share Tech Mono |
| Emulação | Internet Archive (iframe embed) |

## Como rodar

Basta abrir o `index.html` no navegador, ou servir localmente:

```bash
# Python
python -m http.server 5173

# ou Node.js
npx serve .
```

Depois acesse `http://localhost:5173`. É recomendado servir por HTTP (em vez de abrir o arquivo direto) para evitar restrições de iframe.

## Estrutura

```
fliperama/
├── index.html      # página única: header, busca, grade de jogos, modal
├── css/
│   └── style.css   # tema neon arcade, grid responsivo, animações
├── js/
│   ├── games.js    # catálogo: categorias + lista de jogos e alternativos
│   └── app.js      # render dos cards, busca, filtros, modal, emuladores
└── shots/          # screenshots de referência
```

## Como adicionar um jogo

Adicione uma entrada ao array `GAMES` em [js/games.js](js/games.js):

```js
{
  item: "arcade_pacman",              // identificador do item no Archive.org
  title: "Pac-Man",                   // nome exibido no card
  year: 1980,                         // ano de lançamento
  cat: "classic",                     // chave de CATEGORIES
  alts: [                             // opcional: emuladores alternativos
    { label: "Atari 2600", item: "pacman_a2600" }
  ]
}
```

O `item` deve ser o identificador de um item jogável do [Internet Arcade](https://archive.org/details/internetarcade) (ou de outra coleção com emulador embutido do Archive.org).

## Créditos e aviso legal

Todos os jogos são executados pelos servidores de emulação do **Internet Archive** (coleção Internet Arcade / Console Living Room). Este projeto é apenas um portal de catálogo — nenhuma ROM é hospedada aqui. Os direitos das ROMs pertencem aos respectivos detentores; jogue por curiosidade histórica e apoie os criadores originais.
