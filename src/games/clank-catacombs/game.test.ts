import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("던전에서 나오면 20점을 더 받고, 깊은 곳에서 쓰러지면 0점이다", () => {
  const haul = { artifact: "15", gold: "7", tokens: "10", cards: "12" };
  const { totals } = play(game, 3, { main: { 가영: { end: "out", ...haul }, 나영: { end: "safe", ...haul }, 다영: { end: "none", ...haul } } });
  expect(totals).toEqual({ 가영: 64, 나영: 44, 다영: 0 });
});

it("동점이면 더 값진 유물", () => {
  expect(play(game, 2, { main: { 가영: { end: "safe", artifact: "10", gold: "10" }, 나영: { end: "safe", artifact: "15", gold: "5" } } }).winners).toEqual(["나영"]);
});
