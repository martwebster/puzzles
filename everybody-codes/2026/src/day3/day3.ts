export const calcVote = (line: string): number => {
  //ISO-3210 7654
  var standard = line.substringBetween("-", " ")!;
  var voteCount = line.substringAfter(" ")!;

  while (standard.length < voteCount.length) {
    standard = standard + standard;
  }
  if (standard.length > voteCount.length) {
    var truncBit = standard.length - voteCount.length;
    standard = standard.substring(truncBit);
  }

  var power = standard.length - 1;
  var total = 0;
  for (let index = 0; index < voteCount.length; index++) {
    total = total + Math.pow(Number(standard[index]), power) * Number(voteCount[index]);
    power = power - 1;
  }
  return total;
};

export const calcVote2 = (line: string): number => {
  var result = calcVote(line);

  var standard = line.substringBefore(" ");
  var startingVoteCount = Number(line.substringAfter(" ")) - 1;
  for (let voteCount = startingVoteCount; voteCount > 0; voteCount--) {
    var nextVote = standard + " " + voteCount;
    var nextVoteCount = calcVote(nextVote);
    if (nextVoteCount == result) {
      return 0;
    }
  }
  return result;
};
