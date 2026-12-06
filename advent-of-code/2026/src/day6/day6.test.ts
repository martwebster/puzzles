import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { createLights, flipIt, travelLights } from "./day6";

const dayNumber = "6";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    var connections = ["7-8", "6-9,8", "1-4,6", "5-7,6,2", "9-2,4", "3-1", "8-3"];
    var lights = createLights(connections);
    var center = travelLights(lights);
    expect(center).toBe("6");

    // Light which 7 connects to 8, and vice versa.
    // pick one, with 2 connections a corner

    // join all.
    // pick one with just 2 connections
    // walk through setting the position
    // Then get the max x and y, and find the one
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    var lights = createLights(data);
    var center = travelLights(lights);
    expect(center).toBe("1009");
  });

  test("sample 2", () => {
    var connections = ["7-8", "6-9,8", "1-4,6", "5-7,6,2", "9-2,4", "3-1", "8-3"];
    var lights = createLights(connections);
    var result = flipIt(lights, "7", {
      one: { x: 11, y: 20 },
      two: { x: 10, y: 22 },
      three: { x: 12, y: 20 },
    });
    expect(result!.fixedPos!.x).toBe(12);
    expect(result!.fixedPos!.y).toBe(22);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    var lights = createLights(data);
    var result = flipIt(lights, "2026", {
      one: { x: 47, y: 30 },
      two: { x: 29, y: 59 },
      three: { x: 56, y: 35 },
    });
    expect(result!.fixedPos!.x).toBe(32);
    expect(result!.fixedPos!.y).toBe(40);
  });
});
