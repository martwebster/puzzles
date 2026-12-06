export const minIntructionSize = (line: string): number => {
  for (let chunkSize = 1; chunkSize <= line.length; chunkSize++) {
    var chunks = line.chunk(chunkSize);

    var instruction = chunks[0];
    var match = true;
    for (const chunk of chunks) {
      for (let index = 0; index < chunkSize; index++) {
        if (index >= chunk.length) {
          continue;
        }
        const chunkLetter = chunk[index];
        // if chunkLetter is ? continue
        if (chunkLetter == "?") {
          continue;
        }
        if (instruction[index] == "?") {
          instruction = instruction.setCharAt(index, chunkLetter);
          continue;
        }
        if (instruction[index] !== chunkLetter) {
          match = false;
        }
      }
    }
    if (match) {
      return chunkSize;
    }
  }

  return 0;
};
