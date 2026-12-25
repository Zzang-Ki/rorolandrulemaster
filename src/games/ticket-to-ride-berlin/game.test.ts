import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("이룬 티켓은 더하고 못 이룬 티켓은 뺀다", () => {
  const { totals, winners } = play(game, 2, { main: { 가영: { routes: "31", done: "8+5", failed: "6" }, 나영: { routes: "39" } } });
  expect(totals).toEqual({ 가영: 38, 나영: 39 });
  expect(winners).toEqual(["나영"]);
});
