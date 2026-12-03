const sequene = "roygbv";

export const countPos = (instructions: string): number => {
  var currentChar = "r";
  var pos = 0;
  for (const instruction of instructions) {
    if (instruction == currentChar) {
      pos = pos + 6;
    } else {
      var curentIndex = sequene.indexOf(currentChar);
      var nextIndex = sequene.indexOf(instruction);
      if (curentIndex < nextIndex) {
        pos = pos + (nextIndex - curentIndex);
      } else {
        pos = pos + 6 + (nextIndex - curentIndex);
      }
    }
    currentChar = instruction;
  }
  return pos;
};

// part 2
export const sortProgram = (program: string): string => {
  const newSequene = "oygbvr";
  return program
    .split("")
    .sort((a, b) => {
      var curentIndex = newSequene.indexOf(a);
      var nextIndex = newSequene.indexOf(b);
      return nextIndex - curentIndex;
    })
    .join("");
};

export const reArrangeProg = (program: string): number => {
  var newProg = sortProgram(program);
  return countPos(newProg);
};
