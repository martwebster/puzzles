// Initial attempt
export const findCommon = (input: string[]): number => {
  const numbers = input.map((it) => Number(it));
  const group = numbers.groupByCount();

  const sorted = group.sort((a: [number, number], b: [number, number]) => {
    return b[1] - a[1];
  });

  const ids = Array.from(sorted.keys());
  return ids[0] * ids[1] * ids[2];
};

export const leastCommon = (input: string[]): number => {
  const numbers = input.map((it) => Number(it));
  const group = numbers.groupByCount();
  const sorted = group.sort((a: [number, number], b: [number, number]) => {
    return a[1] - b[1];
  });

  const ids = Array.from(sorted.keys());
  return ids[0] * ids[1] * ids[2];
};
