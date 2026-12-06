export const process = (instruction: string, input: number): number => {
  //[9] [*9] [/2] [1->9] [oct] [bksp]
  if (instruction == "[oct]") {
    return parseInt(input.toString(8), 10);
  }
  if (instruction == "[bksp]") {
    if (input.toString().length == 1) {
      return 0;
    }
    return parseInt(input.toString().substring(0, input.toString().length - 1));
  }
  if (instruction.includes("->")) {
    const source = instruction.substringBetween("[", "->");
    const target = instruction.substringBetween("->", "]");

    const bits = input
      .toString()
      .split("")
      .map((letter) => (letter == source ? target : letter))
      .join("");

    return parseInt(bits, 10);
  }
  if (instruction.includes("/")) {
    var divid = parseInt(instruction.substringBetween("/", "]")!);
    return Math.floor(input / divid);
  }
  if (instruction.includes("*")) {
    var multi = parseInt(instruction.substringBetween("*", "]")!);
    return input * multi;
  }
  // else // it a number
  var dig = instruction.substringBetween("[", "]")!;
  return parseInt(input + "" + dig);
};

export const numberCount = (line: string): number | undefined => {
  var instructions = line.split(" ");
  // for each instruction
  var uniqueNumbers = new Set<number>();
  uniqueNumbers.add(0);
  var value = 0;
  // press 1
  for (const press1 of instructions) {
    var press1Value = process(press1, value);
    uniqueNumbers.add(press1Value);
    for (const press2 of instructions) {
      var press2Value = process(press2, press1Value);
      uniqueNumbers.add(press2Value);
      for (const press3 of instructions) {
        var press3Value = process(press3, press2Value);
        uniqueNumbers.add(press3Value);
      }
    }
  }

  return Array.from(uniqueNumbers).reduce((sum, number) => sum + number, 0);
};

// part 2... need to exhaust each number
// starting from 0

export const pressAny = (
  instructions: string[],
  uniqueNumbers: Set<number>,
  input: number,
): number[] => {
  var nextNumbers = [];
  for (const instruction of instructions) {
    var pressed = process(instruction, input);
    if (pressed.toString().length <= 4) {
      if (!uniqueNumbers.has(pressed)) {
        uniqueNumbers.add(pressed);
        nextNumbers.push(pressed);
      }
    }
  }
  return nextNumbers;
};

export const getAllNumbers = (line: string): number => {
  var instructions = line.split(" ");
  var uniqueNumbers = new Set<number>();
  uniqueNumbers.add(0);
  var numberToProcess: number[] = [0];
  while (numberToProcess.length > 0) {
    numberToProcess = numberToProcess.flatMap((it) => pressAny(instructions, uniqueNumbers, it));
    console.log(uniqueNumbers.size);
  }
  return Array.from(uniqueNumbers).reduce((sum, number) => sum + number, 0);
};
