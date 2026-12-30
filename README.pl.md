# Tic-tac-toe

[English](README.md) | **Polski**

Kółko i krzyżyk w React, TypeScript i Tailwind CSS. Interfejs po polsku.

**Zagraj online:** https://kolko-krzyzyk.jyn.com.pl

## Funkcje

- dwóch graczy na jednym urządzeniu albo gra z komputerem (łatwy lub trudny, który nie przegrywa)
- zapisywany wynik, cofanie ruchu i podświetlenie zwycięskiej linii
- klawiatura: `1`–`9` stawia znak, `U` lub `Ctrl/Cmd+Z` cofa, `N` zaczyna nową grę
- instalowalna PWA działająca offline (menu przeglądarki → Zainstaluj, a w iOS Udostępnij → Do ekranu początkowego)

## Instalacja

Wymaga Node.js 22.12 or newer.

```bash
git clone https://github.com/jynq/jyn-kolko-krzyzyk.git
cd jyn-kolko-krzyzyk
npm install
npm run dev
```

## Testy i build

```bash
npm test
npm run build
```

Push na `main` wdraża grę na GitHub Pages. Logika gry jest w `lib/game.ts`.
