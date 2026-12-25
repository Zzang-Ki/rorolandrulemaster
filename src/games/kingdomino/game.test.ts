import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("영토마다 칸 × 왕관을 더하고, 선택 규칙은 켰을 때만 센다", () => {
  const main = { 가영: { lands: "5*2+7*1+3*0", middle: true, harmony: true } };
  expect(play(game, 2, { main }).totals["가영"]).toBe(17);
  expect(play(game, 2, { main, options: ["middle", "harmony"] }).totals["가영"]).toBe(32);
});

it("동점이면 가장 넓은 영토, 그다음 왕관 수", () => {
  const size = play(game, 2, { main: { 가영: { lands: "4*3" }, 나영: { lands: "6*2" } } });
  expect(size.winners).toEqual(["나영"]);
  expect(size.note).toBe("동점이라 가장 넓은 영토를 가진 쪽이 이겼어요");
  const crowns = play(game, 2, { main: { 가영: { lands: "6*2+4*1" }, 나영: { lands: "6*2+2*2" } } });
  expect(crowns.winners).toEqual(["나영"]);
  expect(crowns.note).toBe("동점이라 왕관이 많은 쪽이 이겼어요");
});
