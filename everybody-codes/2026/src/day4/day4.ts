export type Race = {
  id: number;
  quest: number;
  part: number;
  time: number;
};

export type Participant = {
  id: number;
  time: number;
  parts: number;
};

function createRace(it: string): Race {
  return {
    id: Number(it.substringBetween("id=", " ")),
    quest: Number(it.substringBetween("quest=", " part")),
    part: Number(it.substringBetween("part=", " time")),
    time: Number(it.substringAfter("time=")),
  };
}
export const exampleFunction = (lines: string[]): number => {
  //id=1 quest=1 part=1 time=187
  var races = lines.map((it) => createRace(it));
  var maxId = races.maxOf((it) => it.id)!;
  var results: Participant[] = [];
  for (let id = 1; id <= maxId; id++) {
    var parts = races.filter((it) => it.id == id).length;
    var resultForId = races.filter((it) => it.id == id).sumOf((it) => it.time);
    results.push({
      id,
      time: resultForId,
      parts,
    });
  }
  results.sort((a, b) => a.time - b.time);

  var checksum = results.map((it: Participant, index: number) => it.time * (index + 1)).sum();

  return checksum;
};

export const exampleFunction2 = (lines: string[]): number => {
  var races = lines.map((it) => createRace(it));
  var maxId = races.maxOf((it) => it.id)!;
  var results: Participant[] = [];
  for (let id = 1; id <= maxId; id++) {
    var parts = races.filter((it) => it.id == id).length;
    var resultForId = races.filter((it) => it.id == id).sumOf((it) => it.time);
    results.push({
      id,
      time: resultForId,
      parts,
    });
  }
  results.sort((a, b) => {
    if (a.parts == b.parts) {
      return a.time - b.time;
    }
    return b.parts - a.parts;
  });

  var checksum = results.map((it: Participant, index: number) => it.time * (index + 1)).sum();

  return checksum;
};

export type ParticipantPoints = {
  id: number;
  time: number;
  points: number[];
  score: number;
};

export const exampleFunction3 = (lines: string[]): number => {
  var races = lines.map((it) => createRace(it));
  var maxId = races.maxOf((it) => it.id)!;

  var party: ParticipantPoints[] = [];
  for (let id = 1; id <= maxId; id++) {
    party.push({
      id,
      time: 0,
      points: [],
      score: -1,
    });
  }

  var maxQuests = races.maxOf((it) => it.quest)!;
  for (let quest = 1; quest <= maxQuests; quest++) {
    var racesPerQuest = races.filter((it) => it.quest == quest);
    var maxParts = racesPerQuest.maxOf((it) => it.part)!;
    party.forEach((it) => (it.time = 0));

    for (let part = 1; part <= maxParts; part++) {
      var racesPerPart = racesPerQuest.filter((it) => it.part == part);
      var finishedPeople = party.filter(
        (it) => racesPerPart.filter((it2) => it2.id == it.id).length > 0,
      );
      finishedPeople.forEach((person) => {
        person.time += racesPerPart.find((it2) => it2.id == person.id)!.time;
      });
      finishedPeople.sort((a, b) => a.time - b.time);

      var lastTime = 0;
      var points = part * 50;
      for (let index = 0; index < finishedPeople.length; index++) {
        const person = finishedPeople[index];
        if (person.time == lastTime) {
          var lastPoints = finishedPeople[index - 1].points.last()!;
          person.points.push(lastPoints);
        } else {
          person.points.push(points);
        }
        points--;
        points = Math.max(0, points);
        lastTime = person.time;
      }
      party.sort((a, b) => {
        return b.points.sum() - a.points.sum();
      });
      console.log(party);
    }
  }

  var lastPoints = 0;
  for (let pos = 0; pos < party.length; pos++) {
    const person = party[pos];
    if (lastPoints == person.points.sum()) {
      person.score = party[pos - 1].score;
    } else {
      person.score = pos + 1;
    }
    lastPoints = person.points.sum();
  }
  var checksum = party.map((it: ParticipantPoints) => it.points.sum() * it.score).sum();

  return checksum;
};
