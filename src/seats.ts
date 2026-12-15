// Seat matrix: 0 = available, 1 = occupied. Rows and columns are 1-based for staff.

export const ROWS = 8;
export const COLUMNS = 10;

const AVAILABLE = 0;
const OCCUPIED = 1;

/** Builds an empty room: ROWS x COLUMNS matrix filled with 0 (available). */
export function createSeatMatrix(rows: number = ROWS, columns: number = COLUMNS): number[][] {
  const matrix: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < columns; c++) {
      row.push(AVAILABLE);
    }
    matrix.push(row);
  }
  return matrix;
}

/** Prints the room to the console: X = occupied, L = free, with row and column numbers. */
export function printSeatMatrix(matrix: number[][]): void {
  let header = "     ";
  for (let c = 0; c < matrix[0].length; c++) {
    header += String(c + 1).padStart(3, " ");
  }
  console.log(header);

  for (let r = 0; r < matrix.length; r++) {
    let line = `Row ${String(r + 1).padStart(2, " ")}`;
    for (let c = 0; c < matrix[r].length; c++) {
      line += matrix[r][c] === OCCUPIED ? "  X" : "  L";
    }
    console.log(line);
  }
}

/**
 * Reserves the seat at (row, column). Returns a message saying whether it worked.
 * Fails if the position is outside the room or the seat is already occupied.
 */
export function reserveSeat(matrix: number[][], row: number, column: number): string {
  const validRow = Number.isInteger(row) && row >= 1 && row <= matrix.length;
  const validColumn = Number.isInteger(column) && column >= 1 && column <= matrix[0].length;
  if (!validRow || !validColumn) {
    return `Failed: seat (row ${row}, column ${column}) does not exist.`;
  }
  if (matrix[row - 1][column - 1] === OCCUPIED) {
    return `Failed: seat (row ${row}, column ${column}) is already occupied.`;
  }
  matrix[row - 1][column - 1] = OCCUPIED;
  return `Success: seat (row ${row}, column ${column}) reserved.`;
}

/** Counts seats in the whole room. Returns [occupied, available]. */
export function countSeats(matrix: number[][]): [number, number] {
  let occupied = 0;
  let available = 0;
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c] === OCCUPIED) {
        occupied++;
      } else {
        available++;
      }
    }
  }
  return [occupied, available];
}

/**
 * Finds the first pair of free seats side by side in the same row.
 * Scans top to bottom, left to right. Returns [row, column, column + 1],
 * or an empty array when no pair exists.
 */
export function findAdjacentSeats(matrix: number[][]): number[] {
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length - 1; c++) {
      if (matrix[r][c] === AVAILABLE && matrix[r][c + 1] === AVAILABLE) {
        return [r + 1, c + 1, c + 2];
      }
    }
  }
  return [];
}
