# Tic-tac-toe: game rules (spec)

Machine-readable form: [`schemas/game-state.schema.json`](../schemas/game-state.schema.json).

## Board
- R1. The board has 9 cells, indexed 0 to 8, row by row from the top left.
- R2. A cell is empty (`null`), `"X"` or `"O"`.

## Turns
- R3. X always moves first.
- R4. Players alternate. A move places the current player's mark in an empty cell.
- R5. A move on an occupied cell, or after the game is over, is rejected and changes nothing.

## Outcome
- R6. A player wins with three marks in a row, column or diagonal (8 lines).
- R7. If all 9 cells are filled and nobody has won, the game is a draw.
- R8. The status is `playing`, `won` (with `winner` and the winning `line`) or `draw`.

## Modes
- R9. Two players can share one device, or one player can play X against the computer as O.
- R10. The computer never loses: it plays a perfect strategy (minimax).

## Interface
- R11. Every cell is a button with an accessible label ("Row 1, column 2, empty").
- R12. The status line announces whose turn it is or the result, and is read out by screen readers.
- R13. "New game" resets the board at any time.
