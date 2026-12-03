// part 1
export const collect = (cones: number): number | undefined => {
  const root = Math.sqrt(cones);

  if (Math.trunc(root) === root) {
    return 0;
  }
  const next = Math.trunc(root + 1);
  const part1 = Math.pow(next, 2);
  return part1 - cones;
};

// part 2
export const createBlocks = (): number[] => {
  var numbers: number[] = [];
  var block = 0;
  for (let size = 3; block < 10000; size++) {
    block = size * 2 + (size - 2) * 2;
    numbers.push(block);
  }
  return numbers;
};

// part 3
export const createBlocksPart3 = (): number[] => {
  var numbers: number[] = [];
  var block = 0;
  for (let size = 3; block < 9637108; size = size + 2) {
    block = Math.pow(size, 2) - 1;
    numbers.push(block);
  }
  return numbers;
};

export const collectCones = (shapes: number[], cones: number): number => {
  return shapes.find((shape) => shape >= cones)!.valueOf() - cones;
};
