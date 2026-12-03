import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { countPos, reArrangeProg, sortProgram } from "./day2";

const dayNumber = "2";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    expect(countPos("r")).toBe(6);
    expect(countPos("obbvb")).toBe(16);
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    expect(countPos(data[0])).toBe(3368);
  });

  test("sample2", () => {
    expect(sortProgram("rybryb")).toBe("rrbbyy");

    expect(sortProgram("vrvbvg")).toBe("rvvvbg");

    expect(reArrangeProg("vrvbvg")).toBe(33);
    expect(reArrangeProg("groovyyoyo")).toBe(55);
    expect(reArrangeProg("roygbvroygbvroygbv")).toBe(103);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    expect(reArrangeProg(data[0])).toBe(5629);
  });
});
