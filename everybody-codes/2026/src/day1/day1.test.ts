import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { collect, collectCones, createBlocks, createBlocksPart3 } from "./day1";

const dayNumber = "1";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    expect(collect(3)).toBe(1);
    expect(collect(11)).toBe(5);
  });

  test("part - 1", () => {
    const data = readTestData(`./src/day${dayNumber}/notes1.txt`);
    const numbers = data[0].split(",").map((bit) => Number(bit));
    var total = numbers.map((bit) => collect(bit)).sum();
    expect(total).toBe(1331);
  });

  test("sample 2", () => {
    var blocks = createBlocks();
    const numbers = "3,11,12,16,24,25".split(",").map((bit) => Number(bit));
    var total = numbers.map((bit) => collectCones(blocks, bit));
    expect(total.sum()).toBe(9);
  });

  test("part - 2", () => {
    const data = readTestData(`./src/day${dayNumber}/notes2.txt`);
    var blocks = createBlocks();
    const numbers = data[0].split(",").map((bit) => Number(bit));
    var total = numbers.map((bit) => collectCones(blocks, bit));
    expect(total.sum()).toBe(315);
  });

  test("sample 3", () => {
    var blocks = createBlocksPart3();
    expect(collectCones(blocks, 11)).toBe(13);
    const numbers = "3,11,12,16,24,25".split(",").map((bit) => Number(bit));
    var total = numbers.map((bit) => collectCones(blocks, bit));
    expect(total.sum()).toBe(61);
  });

  test("part - 3", () => {
    const data = readTestData(`./src/day${dayNumber}/notes3.txt`);
    var blocks = createBlocksPart3();
    const numbers = data[0].split(",").map((bit) => Number(bit));
    var total = numbers.map((bit) => collectCones(blocks, bit));
    expect(total.sum()).toBe(708625);
  });
});
