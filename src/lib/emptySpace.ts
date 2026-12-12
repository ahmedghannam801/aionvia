/**
 * The largest free rectangle on a screen.
 *
 * The character is allowed a second appearance, but only in space that was
 * measured on the page as it actually rendered. The page is sampled on a grid
 * of cells, each cell marked free or taken, and this finds the largest
 * rectangle of free cells.
 *
 * A rectangle rather than a bounding box of all free cells: a page can be
 * empty in two corners with content between them, and a character placed in
 * the middle of that bounding box would sit on the content.
 *
 * The search is the classic largest-rectangle-in-a-histogram: for every row,
 * each column keeps how many free cells stack above it, and the widest
 * rectangle that stack supports is measured against the best so far. It is
 * linear in the number of cells, which matters because the caller runs it on
 * a page that is already laid out.
 */

export interface FreeRegion {
  /** The first free column, counted from the left of the sampled area. */
  col: number;
  /** The first free row, counted from the top of the sampled area. */
  row: number;
  /** How many columns the region spans. */
  cols: number;
  /** How many rows the region spans. */
  rows: number;
}

/**
 * The largest rectangle of free cells, or `null` when every cell is taken.
 *
 * Ties keep the first region found, so the answer is stable for a given page
 * rather than jumping between equally large regions on every measurement.
 */
export function largestFreeRect(grid: readonly (readonly boolean[])[]): FreeRegion | null {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  if (rows === 0 || cols === 0) return null;

  const heights = new Array<number>(cols).fill(0);
  let best: FreeRegion | null = null;
  const areaOf = (region: FreeRegion | null): number => (region ? region.cols * region.rows : 0);

  for (let row = 0; row < rows; row += 1) {
    const line = grid[row];
    for (let col = 0; col < cols; col += 1) {
      heights[col] = line[col] ? heights[col] + 1 : 0;
    }

    const stack: { height: number; col: number }[] = [];
    for (let col = 0; col <= cols; col += 1) {
      const height = col === cols ? 0 : heights[col];
      let start = col;
      while (stack.length > 0 && stack[stack.length - 1].height >= height) {
        const top = stack.pop();
        if (!top) break;
        const width = col - top.col;
        if (top.height * width > areaOf(best)) {
          best = { col: top.col, row: row - top.height + 1, cols: width, rows: top.height };
        }
        start = top.col;
      }
      stack.push({ height, col: start });
    }
  }

  return best;
}
