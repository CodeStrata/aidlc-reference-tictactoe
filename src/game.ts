// Pure tic-tac-toe rules. See specs/game-rules.md (rule numbers in comments) and
// schemas/game-state.schema.json. No DOM access here.

export type Player = "X" | "O";
export type Cell = Player | null;

export interface GameState {
  readonly board: readonly Cell[];
  readonly next: Player;
  readonly status: "playing" | "won" | "draw";
  readonly winner?: Player;
  readonly line?: readonly [number, number, number];
}

export const LINES: readonly (readonly [number, number, number])[] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

/** R1, R3: an empty board, X to move. */
export function newGame(): GameState {
  return { board: Array<Cell>(9).fill(null), next: "X", status: "playing" };
}

/** R4, R5: place the current player's mark; an invalid move returns the same state. */
export function play(state: GameState, cell: number): GameState {
  if (state.status !== "playing" || !Number.isInteger(cell) || cell < 0 || cell > 8 || state.board[cell] !== null) {
    return state;
  }
  const board = state.board.slice();
  board[cell] = state.next;
  return evaluate(board, state.next === "X" ? "O" : "X");
}

/** R6-R8: work out the status of a board. */
export function evaluate(board: readonly Cell[], next: Player): GameState {
  for (const line of LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark !== null && mark === board[b] && mark === board[c]) {
      return { board, next, status: "won", winner: mark, line };
    }
  }
  if (board.every((c) => c !== null)) {
    return { board, next, status: "draw" };
  }
  return { board, next, status: "playing" };
}

/** R10: the computer's move, by minimax. Prefers faster wins and slower losses. */
export function bestMove(state: GameState): number | null {
  if (state.status !== "playing") return null;
  const me = state.next;
  let best: number | null = null;
  let bestScore = -Infinity;
  for (let i = 0; i < 9; i++) {
    if (state.board[i] !== null) continue;
    const score = -negamax(play(state, i), me === "X" ? "O" : "X", 1);
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return best;
}

function negamax(state: GameState, toMove: Player, depth: number): number {
  if (state.status === "won") return state.winner === toMove ? 10 - depth : depth - 10;
  if (state.status === "draw") return 0;
  let best = -Infinity;
  for (let i = 0; i < 9; i++) {
    if (state.board[i] !== null) continue;
    best = Math.max(best, -negamax(play(state, i), toMove === "X" ? "O" : "X", depth + 1));
  }
  return best;
}
