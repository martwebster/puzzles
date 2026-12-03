import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { exampleFunction, exampleFunction2, exampleFunction3 } from "./day4";

const dayNumber = "4";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    const data = readTestData(`./src/day${dayNumber}/sample.txt`);
    const sum = exampleFunction(data);
    expect(sum).toBe(27598);
  });

  test("part - 1", () => {
    const data = readTestData(`./src/day${dayNumber}/notes1.txt`);
    const sum = exampleFunction(data);
    expect(sum).toBe(165215);
  });

  test("sample 2 c", () => {
    const data = readTestData(`./src/day${dayNumber}/sample2.txt`);
    const sum = exampleFunction2(data);
    expect(sum).toBe(6470);
  });

  test("part - 2", () => {
    const data = readTestData(`./src/day${dayNumber}/notes2.txt`);
    const sum = exampleFunction2(data);
    expect(sum).toBe(602386855);
  });

  test("sample 3", () => {
    const data = readTestData(`./src/day${dayNumber}/sample3.txt`);
    const sum = exampleFunction3(data);
    expect(sum).toBe(2998);
  });

  test("sample 4", () => {
    const data = readTestData(`./src/day${dayNumber}/sample4.txt`);
    const sum = exampleFunction3(data);
    expect(sum).toBe(3004);
  });

  test("part - 3", () => {
    const data = readTestData(`./src/day${dayNumber}/notes3.txt`);
    const sum = exampleFunction3(data);
    //6710208
    expect(sum).toBe(6697503);
  });
});
