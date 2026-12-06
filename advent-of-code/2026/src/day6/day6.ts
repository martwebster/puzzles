export type Light = {
  id: string;
  connections: Light[];
  visited: boolean;
  pos?: Pos;
  fixedPos?: Pos;
};

// part 1 uses a flood fill from the corners, knowing that the center is the last to be filled.
export const move = (light: Light): Light[] => {
  var nextLights: Light[] = [];
  for (const connection of light.connections) {
    if (!connection.visited) {
      connection.visited = true;
      nextLights.push(connection);
    }
  }
  return nextLights;
};

export const travelLights = (lights: Light[]): string => {
  // set to corners
  var currentLights = lights.filter((it) => it.connections.length == 2);
  currentLights.forEach((it) => (it.visited = true));
  while (currentLights.length > 1) {
    currentLights = currentLights.flatMap((light) => move(light));
  }
  return currentLights[0].id;
};

// part 2
export type ExpectedPos = {
  one: Pos;
  two: Pos;
  three: Pos;
};

export const flipIt = (lights: Light[], toFind: string, expectedPos: ExpectedPos) => {
  var corners = lights.filter((it) => it.connections.length == 2);

  for (const corner of corners) {
    for (const connection of corner.connections) {
      lights.forEach((it) => {
        it.fixedPos = undefined;
        it.pos = undefined;
      });

      // populate x for the first row
      var x = 0;
      var y = 0;
      corner.pos = { x, y };
      var nextConnection = connection;
      nextConnection.pos = { x: ++x, y };
      while (nextConnection.connections.length != 2) {
        nextConnection = nextConnection.connections.find(
          (it) => !it.pos && it.connections.length < 4,
        )!;
        nextConnection.pos = { x: ++x, y };
      }

      // populate y for all rows
      var row = lights.filter((it) => it.pos && it.pos.y == y);
      while (row.length > 0) {
        for (const next of row) {
          var light = next.connections.find((it) => it.pos == undefined);

          if (light) {
            light.pos = {
              x: next.pos!.x,
              y: next.pos!.y + 1,
            };
          }
        }
        y++;
        row = lights.filter((it) => it.pos && it.pos.y == y);
      }

      // find the transformation for applied to one
      const one = lights.find((it) => it.id == "1")!;
      var transform = {
        x: expectedPos.one.x - one.pos!.x,
        y: expectedPos.one.y - one.pos!.y,
      };
      one.fixedPos = expectedPos.one;

      // then apply the same transformation to the others
      lights.forEach((it) => {
        if (it.fixedPos == undefined) {
          it.fixedPos = {
            x: it.pos!.x + transform.x,
            y: it.pos!.y + transform.y,
          };
        }
      });

      // finally check that 2 and 3 are the expected places
      const two = lights.find((it) => it.id == "2")!;
      if (two.fixedPos!.x == expectedPos.two.x && two.fixedPos?.y == expectedPos.two.y) {
        const three = lights.find((it) => it.id == "3")!;
        if (three.fixedPos!.x == expectedPos.three.x && three.fixedPos?.y == expectedPos.three.y) {
          return lights.find((it) => it.id == toFind)!;
        }
      }
    }
  }
};

export const createLights = (connections: string[]): Light[] => {
  var lights: Light[] = [];
  for (const connection of connections) {
    var sourceId = connection.substringBefore("-");
    var targetIds = connection.substringAfter("-")?.split(",");

    var source = lights.find((it) => it.id == sourceId);
    if (!source) {
      source = {
        id: sourceId!,
        connections: [],
        visited: false,
      };
      lights.push(source);
    }
    for (const targetid of targetIds!) {
      var target = lights.find((it) => it.id == targetid);
      if (!target) {
        target = {
          id: targetid!,
          connections: [],
          visited: false,
        };
        lights.push(target);
      }
      source.connections.push(target);
      target.connections.push(source);
    }
  }
  return lights;
};
