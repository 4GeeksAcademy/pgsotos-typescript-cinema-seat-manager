import {
  createSeatMatrix,
  printSeatMatrix,
  reserveSeat,
  countSeats,
  findAdjacentSeats,
  ROWS,
  COLUMNS,
} from "./seats";

/** Prints occupied/available totals. */
function reportCounts(matrix: number[][]): void {
  const [occupied, available] = countSeats(matrix);
  console.log(`Occupied: ${occupied} | Available: ${available}`);
}

/** Prints the first adjacent pair, or a clear message when there is none. */
function reportAdjacent(matrix: number[][]): void {
  const pair = findAdjacentSeats(matrix);
  if (pair.length === 0) {
    console.log("No two adjacent free seats are available.");
  } else {
    console.log(`Adjacent seats found: row ${pair[0]}, columns ${pair[1]} and ${pair[2]}.`);
  }
}

/** Shows state, counts and adjacent search for one scenario. */
function showScenario(title: string, matrix: number[][]): void {
  console.log(`\n=== ${title} ===`);
  printSeatMatrix(matrix);
  reportCounts(matrix);
  reportAdjacent(matrix);
}

// Scenario 1: empty room
const emptyRoom = createSeatMatrix();
showScenario("Scenario 1: empty room", emptyRoom);

// Scenario 2: partially occupied room, with reservations and validation
const partialRoom = createSeatMatrix();
console.log("\n=== Scenario 2: partially occupied room ===");
console.log(reserveSeat(partialRoom, 1, 1));
console.log(reserveSeat(partialRoom, 1, 2));
console.log(reserveSeat(partialRoom, 1, 1)); // already occupied
console.log(reserveSeat(partialRoom, 9, 1)); // row out of range
console.log(reserveSeat(partialRoom, 3, 0)); // column out of range
console.log(reserveSeat(partialRoom, 1.5, 2)); // not an integer
printSeatMatrix(partialRoom);
reportCounts(partialRoom);
reportAdjacent(partialRoom);

// Scenario 3: almost full, only isolated free seats (no pair side by side)
const almostFullRoom = createSeatMatrix();
for (let r = 1; r <= ROWS; r++) {
  for (let c = 1; c <= COLUMNS; c++) {
    // Free seats only in even columns, so no two free seats are side by side.
    const keepFree = (r + c) % 4 === 0 && c % 2 === 0;
    if (!keepFree) {
      reserveSeat(almostFullRoom, r, c);
    }
  }
}
showScenario("Scenario 3: almost full, isolated free seats", almostFullRoom);

// Scenario 4: full room
const fullRoom = createSeatMatrix();
for (let r = 1; r <= ROWS; r++) {
  for (let c = 1; c <= COLUMNS; c++) {
    reserveSeat(fullRoom, r, c);
  }
}
showScenario("Scenario 4: full room", fullRoom);
console.log(reserveSeat(fullRoom, 4, 5)); // fails on a full room
