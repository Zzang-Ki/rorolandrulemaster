import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("세 번의 항해를 더한다", () => {
  const { totals, ask } = play(game, 3, { main: { 가영: { v1: "20", v2: "31", v3: "28" }, 나영: { v1: "79" } } });
  expect(totals).toEqual({ 가영: 79, 나영: 79, 다영: 0 });
  expect(ask).toBe("명성이 높은 쪽");
});
