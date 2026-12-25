import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("미완성 지형을 더하고, 들판은 켰을 때만 도시 하나에 3점", () => {
  const main = { 가영: { board: "42", roads: "3", cities: "5+3", monasteries: "7", fields: "4" } };
  expect(play(game, 2, { main }).totals["가영"]).toBe(60);
  expect(play(game, 2, { main, options: ["fields"] }).totals["가영"]).toBe(72);
});
