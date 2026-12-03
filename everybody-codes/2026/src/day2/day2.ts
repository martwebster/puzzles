type Condition = {
  first: number;
  second: number;
};

export const createCondition = (cond: string): Condition => {
  if (cond.includes(">")) {
    return {
      first: Number(cond.substringBefore(">")),
      second: Number(cond.substringAfter(">")),
    };
  }
  return {
    first: Number(cond.substringAfter("<")),
    second: Number(cond.substringBefore("<")),
  };
};

export const sort = (line: string): number | undefined => {
  //4<3 2<5 3>1 1>2 1<5 4<1 3>2 4<2 3>5 4<5
  var rules = line.split(" ").map((it) => createCondition(it));
  const nums = Array.from({ length: 10 }, (_, i) => i + 1);
  nums.sort((a: number, b: number) => {
    var foundRule = rules.find((cond) => cond.first == a && cond.second == b);
    if (!foundRule) {
      foundRule = rules.find((cond) => cond.first == b && cond.second == a);
      if (foundRule) {
        foundRule = {
          first: foundRule!.second,
          second: foundRule!.first,
        };
      }
    }

    return 0;
  });
  return Number(line);
};
