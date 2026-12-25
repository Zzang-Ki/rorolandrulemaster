import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("업그레이드는 2점씩, 벌점은 빼고, 동점이면 완료한 주문이 많은 쪽", () => {
  const { totals, winners, note } = play(game, 3, { main: { 가영: { orders: "9", upgrades: 2, penalties: "1" }, 나영: { orders: "12" }, 다영: { orders: "4" } } });
  expect(totals).toEqual({ 가영: 12, 나영: 12, 다영: 4 });
  expect(winners).toEqual(["나영"]);
  expect(note).toBe("동점이라 완료한 주문이 많은 쪽이 이겼어요");
});

it("주문도 같으면 러시 토큰을 물어본다", () => {
  expect(play(game, 2, { main: { 가영: { orders: "9" }, 나영: { orders: "9" } } }).ask).toBe("남은 러시 토큰이 많은 쪽");
});
