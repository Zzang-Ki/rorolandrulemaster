import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("승점이 같으면 리라, 와인, 포도 차례로 물어본다", () => {
  const { ask, totals } = play(game, 3, { main: { 가영: { points: "21" }, 나영: { points: "21" }, 다영: { points: "-1" } } });
  expect(totals["다영"]).toBe(-1);
  expect(ask).toBe("리라가 많은 쪽, 같으면 저장고 와인의 값이 큰 쪽, 같으면 크러쉬 패드 포도의 값이 큰 쪽");
});
