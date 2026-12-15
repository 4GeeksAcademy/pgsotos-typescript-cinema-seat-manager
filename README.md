# Cinema Seat Manager

Command-line prototype in TypeScript that manages seat reservations for an 8 x 10 cinema room. The room is a single two-dimensional array (`1` = occupied, `0` = available); no objects or classes.

## Run

```bash
npm install
npm run console    # runs the four test scenarios
npm run typecheck  # strict TypeScript check
```

## Functions (`src/seats.ts`)

| Function | What it does |
|---|---|
| `createSeatMatrix()` | Builds the empty 8 x 10 matrix. |
| `printSeatMatrix(matrix)` | Prints the room with row and column numbers (`X` occupied, `L` free). |
| `reserveSeat(matrix, row, column)` | Reserves a seat (1-based). Returns a success or failure message. |
| `countSeats(matrix)` | Returns `[occupied, available]`. |
| `findAdjacentSeats(matrix)` | Returns `[row, column, column + 1]` for the first free pair in a row, or `[]`. |

## Scenarios (`src/main.ts`)

1. Empty room.
2. Partially occupied room, including invalid and repeated reservations.
3. Almost full room with only isolated free seats (no adjacent pair).
4. Full room.
