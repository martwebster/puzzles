export const isCorner = (map: string[], pos: Pos): boolean => {
  if (pos.y >= map.length) {
    return false;
  }
  if (pos.x >= map[pos.y].length) {
    return false;
  }
  return map[pos.y][pos.x] == "#";
};

export const countBoxes = (map: string[]): number => {
  var boxes = 0;
  for (let y = 0; y < map.length; y++) {
    const row = map[y];
    for (let x = 0; x < row.length; x++) {
      //top left
      if (isCorner(map, { x, y })) {
        for (let nextX = x + 1; nextX < row.length; nextX++) {
          if (isCorner(map, { x: nextX, y })) {
            var size = nextX - x;
            if (isCorner(map, { x, y: y + size }) && isCorner(map, { x: nextX, y: y + size })) {
              boxes++;
            }
          }
        }
      }
    }
  }
  return boxes;
};

export const countBoxesWithRotation = (map: string[]): number => {
  var boxes = 0;
  for (let y = 0; y < map.length; y++) {
    const row = map[y];
    for (let x = 0; x < row.length; x++) {
      //top left
      if (isCorner(map, { x, y })) {
        for (let nextY = y; nextY < map.length; nextY++) {
          for (let nextX = x + 1; nextX < row.length; nextX++) {
            if (isCorner(map, { x: nextX, y: nextY })) {
              // nextX, nextY represent topright
              var xdiff = nextX - x;
              var ydiff = nextY - y;

              var bottomRight = {
                x: nextX - ydiff,
                y: nextY + xdiff,
              };

              var bottomLeft = {
                x: x - ydiff,
                y: y + xdiff,
              };

              if (isCorner(map, bottomLeft) && isCorner(map, bottomRight)) {
                boxes++;
              }
            }
          }
        }
      }
    }
  }
  return boxes;
};
