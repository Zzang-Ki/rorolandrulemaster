import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const coins = (a: string, b: string) => play(game, 3, { main: { t0: { coins: a }, t1: { coins: b } } }).outcome;
it("30코인을 넘긴 팀 가운데 많은 쪽이 이긴다. 같으면 계속한다", () => {
  expect(coins("29", "12")).toBeNull();
  expect(coins("31", "31")).toBeNull();
  expect(coins("30", "33")!.log).toEqual({ type: "winner", picked: ["나영"] });
  expect(coins("30", "12")!.log.picked).toEqual(["가영", "다영"]);
});
