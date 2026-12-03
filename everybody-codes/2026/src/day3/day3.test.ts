import "@puzzles/utils";
import { readTestData } from "@puzzles/utils";
import { describe, expect, test } from "vitest";
import { calcVote, calcVote2 } from "./day3";

const dayNumber = "3";
describe(`day ${dayNumber}`, () => {
  test("sample", () => {
    expect(calcVote("ISO-3210 7654")).toBe(222);
    expect(calcVote("ISO-8742 2468")).toBe(1252);
    expect(calcVote("ISO-1111 1111")).toBe(4);
  });

  test("part - 1", () => {
    const data = readTestData(`./src/day${dayNumber}/notes1.txt`);
    var sum = data.sumOf((it) => calcVote(it));
    expect(sum).toBe(15984);
  });

  test("sample 2 ", () => {
    var data = [
      "ISO-3210 7654",
      "ISO-8742 2468",
      "ISO-1 1111",
      "ISO-13 777",
      "ISO-34 140856",
      "ISO-789 2465112",
      "ISO-2341 945",
    ];
    var sum = data.sumOf((it) => calcVote(it));
    expect(sum).toBe(1161463);
  });

  test("part - 2", () => {
    const data = readTestData(`./src/day${dayNumber}/notes2.txt`);
    var sum = data.sumOf((it) => calcVote(it));
    expect(sum).toBe(18436235057);
  });

  test("sample 3 ", () => {
    var sum = calcVote2("ISO2-435657 929977");
    expect(sum).toBe(10869);
  });

  test("part - 3", () => {
    const data = readTestData(`./src/day${dayNumber}/notes3.txt`);
    var sum = data.sumOf((it) => calcVote2(it));
    expect(sum).toBe(522714);
  });
});
