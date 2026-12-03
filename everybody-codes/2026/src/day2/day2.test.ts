import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { exampleFunction } from "./day2";

const dayNumber = "2";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    "4<3 2<5 3>1 1>2 1<5 4<1 3>2 4<2 3>5 4<5";
    "4>1 2>1 3>2 1<5 4>5 2<5 3>1 4>3 2<4 5<3";
    "5>1 5>2 4>1 2<4 3>2 3<4 1>2 3>5 1<3 4>5";
    expect(exampleFunction("1")).toBe(1);
  });

  test("part - 1", () => {
    const data = readTestData(`./src/day${dayNumber}/notes1.txt`);
    const sum = data.map((line) => exampleFunction(line)).sum();
    expect(sum).toBe(6);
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
