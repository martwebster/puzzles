import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { exampleFunction } from "./day5";

const dayNumber = "5";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    expect(exampleFunction("1")).toBe(1);
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    const sum = data.map((line) => exampleFunction(line)).sum();
    expect(sum).toBe(6);
  });
});
