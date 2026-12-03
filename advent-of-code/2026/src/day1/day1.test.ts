import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { findCommon, leastCommon } from "./day1";

const dayNumber = "1";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    const data = readTestData(`./src/day${dayNumber}/sample.txt`);

    expect(findCommon(data)).toBe(186276);
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    expect(findCommon(data)).toBe(84238448);
  });

  test("sample 2", () => {
    const data = readTestData(`./src/day${dayNumber}/sample.txt`);

    expect(leastCommon(data)).toBe(193050);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    expect(leastCommon(data)).toBe(388672872);
  });
});
