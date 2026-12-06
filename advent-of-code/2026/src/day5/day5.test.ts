import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { getAllNumbers, numberCount, process } from "./day5";

const dayNumber = "5";
describe(`aoc day ${dayNumber}`, () => {
  test("sample", () => {
    expect(process("[oct]", 123)).toBe(173);
    expect(process("[oct]", 173)).toBe(255);
    expect(process("[bksp]", 9)).toBe(0);
    expect(process("[bksp]", 0)).toBe(0);
    expect(process("[bksp]", 981)).toBe(98);
    expect(process("[1->8]", 101)).toBe(808);
    expect(process("[0->8]", 0)).toBe(8);
    expect(process("[/7]", 118)).toBe(16);
    expect(process("[/7]", 16)).toBe(2);
    expect(process("[7]", 122)).toBe(1227);
    expect(process("[7]", 0)).toBe(7);

    expect(numberCount("[9] [*9] [/2] [1->9] [oct] [bksp]")).toBe(4268);

    //[9] [*9] [/2] [1->9] [oct] [bksp]
    // 3 presses

    // Set of numbers
    // 3 loops
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);

    expect(numberCount(data[0])).toBe(18827);
  });

  test("Sample 2 ", () => {
    expect(getAllNumbers("[9] [*9] [/2] [1->9] [oct] [bksp]")).toBe(35332647);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);

    expect(getAllNumbers(data[0])).toBe(40752998);
  });
});
