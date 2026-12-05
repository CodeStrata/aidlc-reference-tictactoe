// Renders GameState and forwards clicks. All rules live in game.ts.
import { bestMove, type GameState, newGame, play } from "./game";

const boardEl = document.querySelector<HTMLDivElement>("#board")!;
const statusEl = document.querySelector<HTMLParagraphElement>("#status")!;
const newGameBtn = document.querySelector<HTMLButtonElement>("#new-game")!;
let state: GameState = newGame();

const vsComputer = () =>
  document.querySelector<HTMLInputElement>('input[name="mode"]:checked')?.value === "computer";

function statusText(g: GameState): string {
  if (g.status === "won") return `${g.winner} wins.`;
  if (g.status === "draw") return "Draw.";
  return `${g.next} to move.`;
}

function render(): void {
  boardEl.replaceChildren(
    ...state.board.map((cell, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cell" + (state.line?.includes(i) ? " win" : "");
      b.textContent = cell ?? "";
      b.disabled = cell !== null || state.status !== "playing";
      b.setAttribute("aria-label", `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}, ${cell ?? "empty"}`);
      b.addEventListener("click", () => move(i));
      return b;
    }),
  );
  statusEl.textContent = statusText(state);
}

function move(i: number): void {
  state = play(state, i);
  if (vsComputer() && state.status === "playing" && state.next === "O") {
    const reply = bestMove(state);
    if (reply !== null) state = play(state, reply);
  }
  render();
}

newGameBtn.addEventListener("click", () => {
  state = newGame();
  render();
});
document.querySelectorAll('input[name="mode"]').forEach((el) =>
  el.addEventListener("change", () => {
    state = newGame();
    render();
  }),
);
render();
