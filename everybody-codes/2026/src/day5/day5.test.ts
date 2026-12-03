import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { exampleFunction, flushMap } from "./day5";

const dayNumber = "5";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    const data = readTestData(`./src/day${dayNumber}/sample.txt`);
    expect(flushMap(data)).toBe(137);
  });

  test("part - 1", () => {
    const data = readTestData(`./src/day${dayNumber}/notes1.txt`);
    expect(flushMap(data)).toBe(1405);
  });

  test("part - 2", () => {
    const data = readTestData(`./src/day${dayNumber}/notes2.txt`);
    const sum = data.map((line) => exampleFunction(line)).sum();
    expect(sum).toBe(6);
  });

  test("part - 3", () => {
    const data = readTestData(`./src/day${dayNumber}/notes3.txt`);
    const sum = data.map((line) => exampleFunction(line)).sum();
    expect(sum).toBe(6);
  });
});
