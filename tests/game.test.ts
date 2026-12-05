import { describe, expect, it } from "vitest";
import Ajv2020 from "ajv/dist/2020";
import schema from "../schemas/game-state.schema.json";
import { bestMove, type GameState, LINES, newGame, play } from "../src/game";

const validate = new Ajv2020({ allErrors: true }).compile(schema);
const playAll = (moves: number[]) => moves.reduce(play, newGame());

describe("game rules (specs/game-rules.md)", () => {
  it("R1, R3: starts empty with X to move", () => {
    const g = newGame();
    expect(g.board).toEqual(Array(9).fill(null));
    expect(g.next).toBe("X");
    expect(g.status).toBe("playing");
  });

  it("R4: players alternate", () => {
    const g = playAll([0, 4]);
    expect(g.board[0]).toBe("X");
    expect(g.board[4]).toBe("O");
    expect(g.next).toBe("X");
  });

  it("R5: rejects occupied cells, out-of-range cells and moves after the end", () => {
    const g = playAll([0]);
    expect(play(g, 0)).toBe(g);
    expect(play(g, 9)).toBe(g);
    expect(play(g, -1)).toBe(g);
    const won = playAll([0, 3, 1, 4, 2]);
    expect(play(won, 8)).toBe(won);
  });

  it.each(LINES.map((l) => [l]))("R6: X wins on line %j", (line) => {
    const others = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((c) => !line.includes(c));
    const g = playAll([line[0], others[0], line[1], others[1], line[2]]);
    expect(g.status).toBe("won");
    expect(g.winner).toBe("X");
    expect(g.line).toEqual(line);
  });

  it("R7: a full board with no line is a draw", () => {
    const g = playAll([0, 1, 2, 4, 3, 5, 7, 6, 8]);
    expect(g.status).toBe("draw");
  });

  it("R8: every reachable state matches the JSON Schema", () => {
    const seen: GameState[] = [];
    const walk = (g: GameState) => {
      seen.push(g);
      if (g.status === "playing") for (let i = 0; i < 9; i++) if (g.board[i] === null) walk(play(g, i));
    };
    walk(newGame());
    expect(seen.length).toBeGreaterThan(5000);
    for (const g of seen) expect(validate(JSON.parse(JSON.stringify(g)))).toBe(true);
  });

  it("R10: the computer never loses, whatever X does", () => {
    const explore = (g: GameState): void => {
      if (g.status !== "playing") {
        expect(g.winner).not.toBe("X");
        return;
      }
      if (g.next === "O") {
        const move = bestMove(g);
        expect(move).not.toBeNull();
        explore(play(g, move as number));
      } else {
        for (let i = 0; i < 9; i++) if (g.board[i] === null) explore(play(g, i));
      }
    };
    explore(newGame());
  });

  it("R10: the computer takes a winning move", () => {
    // O has 4 and 5; X has 0 and 1 and could win at 2, but O wins first at 3.
    const g = playAll([0, 4, 1, 5, 8]);
    expect(bestMove(g)).toBe(3);
  });
});
