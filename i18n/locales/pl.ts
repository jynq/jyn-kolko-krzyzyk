import { Player } from '../../types';

export const pl = {
  meta: {
    title: 'Kółko i krzyżyk',
    description: 'Kółko i krzyżyk: zagraj ze znajomym albo z komputerem.',
  },
  title: 'Kółko i krzyżyk',
  subtitle: 'Ułóż trzy znaki w linii, aby wygrać',
  author: '<JYN/> – strona autora',
  language: 'Język',
  toLight: 'Włącz jasny motyw',
  toDark: 'Włącz ciemny motyw',
  rights: 'Wszelkie prawa zastrzeżone.',
  mode: 'Tryb gry',
  twoPlayers: '2 graczy',
  withComputer: 'Z komputerem',
  difficulty: 'Poziom:',
  difficulties: { easy: 'Łatwy', hard: 'Trudny' },
  status: {
    won: (winner: Player | null) => `Koniec gry: wygrywa ${winner}`,
    draw: 'Koniec gry: remis',
    thinking: 'Komputer myśli…',
    yourTurn: 'Twój ruch',
    turn: (player: Player) => `Ruch gracza ${player}`,
  },
  score: 'Wynik',
  draws: 'Remisy',
  you: 'Ty (X)',
  computer: 'Komputer (O)',
  player: (player: Player) => `Gracz ${player}`,
  board: 'Plansza gry',
  square: (index: number, row: number, column: number, value: Player | null) =>
    `Pole ${index} (wiersz ${row}, kolumna ${column}): ${value ? `zajęte przez ${value}` : 'puste'}`,
  result: {
    draw: 'Remis!',
    drawHint: 'Nikt nie dał się pokonać. Czas na rewanż!',
    computerWon: 'Komputer wygrywa',
    computerWonHint: 'Tym razem się nie udało. Spróbuj ponownie!',
    youWon: 'Wygrywasz!',
    playerWon: (player: Player | null) => `Wygrywa ${player}!`,
    wonHint: 'Gratulacje, świetna gra!',
    again: 'Jeszcze raz',
  },
  undo: 'Cofnij',
  undoHint: 'Cofnij ruch (U)',
  newGame: 'Nowa gra',
  newGameHint: 'Nowa gra (N)',
  resetScore: 'Wyzeruj wynik',
  shortcuts: { label: 'Skróty:', move: 'ruch', undo: 'cofnij', newGame: 'nowa gra' },
};

export type Messages = typeof pl;
