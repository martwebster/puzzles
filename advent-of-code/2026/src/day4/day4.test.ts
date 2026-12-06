import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { minIntructionSize } from "./day4";

const dayNumber = "4";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    // expect(minIntructionSize("rgbrgbrgbr")).toBe(3);
    expect(minIntructionSize("?rv")).toBe(2);
    expect(minIntructionSize("o??v???y")).toBe(5);
    expect(minIntructionSize("??bg?v??")).toBe(4);
    expect(minIntructionSize("??b?????")).toBe(1);
    expect(minIntructionSize("???")).toBe(1);
    expect(
      minIntructionSize("rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"),
    ).toBe(16);
  });

  test("part1", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    const sum = data.map((line) => minIntructionSize(line)).sum();
    expect(sum).toBe(8027);
  });

  test("part2", () => {
    const data = readTestData(`./src/day${dayNumber}/input.txt`);
    const sum = minIntructionSize(data.join(""));
    expect(sum).toBe(1696);
  });
});
