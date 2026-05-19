export const GRID_SIZE = 4;
export const EMPTY = 0;

export type Board = number[];

export function createSolvedBoard(): Board {
  return Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) =>
    i === GRID_SIZE * GRID_SIZE - 1 ? EMPTY : i + 1,
  );
}

export function indexToRowCol(index: number): [row: number, col: number] {
  return [Math.floor(index / GRID_SIZE), index % GRID_SIZE];
}

export function rowColToIndex(row: number, col: number): number {
  return row * GRID_SIZE + col;
}

export function findEmpty(board: Board): number {
  return board.indexOf(EMPTY);
}

export function canMove(board: Board, tileIndex: number): boolean {
  const emptyIndex = findEmpty(board);
  const [tileRow, tileCol] = indexToRowCol(tileIndex);
  const [emptyRow, emptyCol] = indexToRowCol(emptyIndex);
  return (
    (tileRow === emptyRow && Math.abs(tileCol - emptyCol) === 1) ||
    (tileCol === emptyCol && Math.abs(tileRow - emptyRow) === 1)
  );
}

export function moveTile(board: Board, tileIndex: number): Board | null {
  if (!canMove(board, tileIndex)) return null;
  const next = [...board];
  const emptyIndex = findEmpty(board);
  [next[tileIndex], next[emptyIndex]] = [next[emptyIndex], next[tileIndex]];
  return next;
}

export type Direction = "up" | "down" | "left" | "right";

export function moveInDirection(
  board: Board,
  direction: Direction,
): Board | null {
  const emptyIndex = findEmpty(board);
  const [emptyRow, emptyCol] = indexToRowCol(emptyIndex);

  let tileIndex: number | undefined;
  switch (direction) {
    case "left":
      if (emptyCol < GRID_SIZE - 1)
        tileIndex = rowColToIndex(emptyRow, emptyCol + 1);
      break;
    case "right":
      if (emptyCol > 0) tileIndex = rowColToIndex(emptyRow, emptyCol - 1);
      break;
    case "up":
      if (emptyRow < GRID_SIZE - 1)
        tileIndex = rowColToIndex(emptyRow + 1, emptyCol);
      break;
    case "down":
      if (emptyRow > 0) tileIndex = rowColToIndex(emptyRow - 1, emptyCol);
      break;
  }

  if (tileIndex === undefined) return null;
  return moveTile(board, tileIndex);
}

export function isSolved(board: Board): boolean {
  for (let i = 0; i < GRID_SIZE * GRID_SIZE - 1; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[GRID_SIZE * GRID_SIZE - 1] === EMPTY;
}

/** Random valid moves from solved — always produces a solvable board. */
export function shuffleBoard(moveCount = 250): Board {
  let board = createSolvedBoard();
  for (let i = 0; i < moveCount; i++) {
    const emptyIndex = findEmpty(board);
    const [emptyRow, emptyCol] = indexToRowCol(emptyIndex);
    const neighbors: number[] = [];
    if (emptyRow > 0) neighbors.push(rowColToIndex(emptyRow - 1, emptyCol));
    if (emptyRow < GRID_SIZE - 1)
      neighbors.push(rowColToIndex(emptyRow + 1, emptyCol));
    if (emptyCol > 0) neighbors.push(rowColToIndex(emptyRow, emptyCol - 1));
    if (emptyCol < GRID_SIZE - 1)
      neighbors.push(rowColToIndex(emptyRow, emptyCol + 1));
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)]!;
    board = moveTile(board, pick)!;
  }
  return board;
}
