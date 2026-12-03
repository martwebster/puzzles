import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { countBoxes, countBoxesWithRotation, isCorner } from "./day3";

const dayNumber = "3";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    const map = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];

    expect(isCorner(map, { x: 0, y: 0 }));
    expect(countBoxes(map)).toBe(5);
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);

    expect(countBoxes(data)).toBe(398);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);

    expect(countBoxesWithRotation(data)).toBe(2076);
  });
});
