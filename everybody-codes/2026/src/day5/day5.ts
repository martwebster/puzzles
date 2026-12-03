import { Position } from "@puzzles/utils";

export const exampleFunction = (line: string): number | undefined => {
  return Number(line);
};

export type Cell = {
  value: "0" | "1" | "#";
};

export type Grid = Cell[][];

export type LandType = "Land" | "Sea" | "NewLand" | "NewSea" | "Out";

export const isInGrid = (grid: Grid, pos: Pos): boolean => {
  if (pos.y < 0) return false;
  if (pos.y > grid.length - 1) return false;
  var row = grid[pos.y];
  if (pos.x < 0) return false;
  if (pos.x > row.length - 1) return false;
  return true;
};

export const isNewLand = (grid: Grid, pos: Pos): boolean => {
  var cells = Position.adjacent(pos, true).filter((it) => isInGrid(grid, it));

  var cellsWithLand = cells.filter(
    (it) => grid[it.y][it.x].value == "#" || grid[it.y][it.x].value == "1",
  );
  return cellsWithLand.length >= 5;
};

export const isOnGrid = (grid: Grid, pos: Pos): boolean => {
  if (pos.x < 0 || pos.y < 0) return false;
  if (pos.y >= grid.length) return false;
  if (pos.x >= grid[pos.y].length) return false;
  return true;
};

export const markLand = (grid: Grid, pos: Pos): Pos[] => {
  if (isNewLand(grid, pos)) {
    grid[pos.y][pos.x].value = "#";
    return Position.adjacent(pos, true)
      .filter((it) => isInGrid(grid, it))
      .filter((it) => grid[it.y][it.x].value != "#");
  }
  return [];
};

export const flushMap = (map: string[]) => {
  var grid: Cell[][] = [];

  for (const line of map) {
    var rowCells = line.split("").map((it): Cell => {
      return {
        value: it as Cell["value"],
      };
    });
    grid.push(rowCells);
  }

  var centreY = Math.floor(grid.length / 2);
  var centreX = Math.floor(grid[0].length / 2);
  grid[centreY][centreX].value = "#";

  displayGrid(grid);

  var pos: Pos = {
    x: centreX,
    y: centreY,
  };
  explore(grid, pos);

  var next = findNextPos(grid);
  while (next) {
    explore(grid, next);
    var next = findNextPos(grid);
  }

  return grid.sumOf((it) => it.filter((bit) => bit.value == "#").length);
};

export const findNextPos = (grid: Grid): Pos | undefined => {
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      var pos: Pos = {
        x,
        y,
      };
      if (isNewLand(grid, pos) && grid[pos.y][pos.x].value !== "#") {
        return pos;
      }
    }
  }
  return undefined;
};

export const explore = (grid: Grid, pos: Pos) => {
  var positions: Pos[] = [];
  positions = markLand(grid, pos);

  while (positions.length > 0) {
    positions = positions.flatMap((it) => markLand(grid, it));
    positions = positions.removeDuplicateItems((item) => item.y + ":" + item.x);
    displayGrid(grid);
  }
};

export const displayGrid = (grid: Grid) => {
  for (const row of grid) {
    console.log(row.map((it) => it.value).join(""));
  }
  console.log("");
};
