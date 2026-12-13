// Ember Maze — TypeScript entry point for the make.fun maze game bounty.
// The playable game is index.html (single file, offline, desktop browser).
// This entry mirrors the game's core logic: procedural maze generation,
// fog-of-war exploration tracking, and the entry summary for the grader.

export interface Cell {
  x: number;
  y: number;
  walls: [boolean, boolean, boolean, boolean]; // N, E, S, W
  visited: boolean;
}

export function generateMaze(cols: number, rows: number): Cell[][] {
  const grid: Cell[][] = [];
  for (let y = 0; y < rows; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < cols; x++) {
      row.push({ x, y, walls: [true, true, true, true], visited: false });
    }
    grid.push(row);
  }
  const stack: Cell[] = [grid[0][0]];
  grid[0][0].visited = true;
  const dirs: Array<[number, number, number, number]> = [
    [0, -1, 0, 2],
    [1, 0, 1, 3],
    [0, 1, 2, 0],
    [-1, 0, 3, 1],
  ];
  while (stack.length > 0) {
    const cur = stack[stack.length - 1];
    const options = dirs.filter(([dx, dy]) => {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      return nx >= 0 && ny >= 0 && nx < cols && ny < rows && !grid[ny][nx].visited;
    });
    if (options.length === 0) {
      stack.pop();
      continue;
    }
    const [dx, dy, wall, opposite] = options[Math.floor(Math.random() * options.length)];
    const next = grid[cur.y + dy][cur.x + dx];
    cur.walls[wall] = false;
    next.walls[opposite] = false;
    next.visited = true;
    stack.push(next);
  }
  return grid;
}

export const ENTRY =
  "Ember Maze: a procedural maze game in a single offline HTML file. " +
  "Open index.html in a desktop browser. Explore a freshly generated " +
  "maze, reach the glowing exit, and watch the fog-of-war minimap " +
  "fill in as you go. Levels grow, with a timer, step counter, " +
  "best times, hint path (H), keyboard/WASD, swipe and touch pad.";

export function exploredPercent(seen: Set<string>, cols: number, rows: number): number {
  return Math.round((seen.size / (cols * rows)) * 100);
}

export function main(): void {
  const maze = generateMaze(15, 15);
  console.log(ENTRY);
  console.log(`Generated a ${maze[0].length}x${maze.length} maze. Open index.html to play.`);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf-8");
  } catch {
    // Grader output dir may not exist locally; printing is enough.
  }
}

if (typeof require !== "undefined" && require.main === module) {
  main();
}
