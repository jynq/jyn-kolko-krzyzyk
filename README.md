# Tic-tac-toe

**English** | [Polski](README.pl.md)

Tic-tac-toe built with React, TypeScript and Tailwind CSS. Polish and English interface.

**Play online:** https://kolko-krzyzyk.jyn.com.pl

## Features

- Two players on one device or a game against the computer (easy, or hard that never loses)
- Saved score, undo and highlighted winning line
- Keyboard: `1`–`9` places a mark, `U` or `Ctrl/Cmd+Z` undoes, `N` starts a new game
- Light and dark theme
- Installable PWA that works offline (browser menu → Install, or Share → Add to Home Screen on iOS)

## Installation

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/jynq/jyn-kolko-krzyzyk.git
cd jyn-kolko-krzyzyk
npm install
npm run dev
```

## Checks and build

```bash
npm test
npm run build
```

Pushes to `main` are deployed to GitHub Pages. Game logic is in `lib/game.ts`.
