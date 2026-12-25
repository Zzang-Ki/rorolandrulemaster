import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("승점 카드를 세고, 저주는 뺀다", () => {
  expect(play(game, 2, { main: { 가영: { estate: "3", duchy: "2", province: "4", curse: "2", other: "5" } } }).totals["가영"]).toBe(36);
});

it("룰북 예시: 덱이 37장이면 정원 한 장이 3점", () => {
  expect(play(game, 2, { main: { 가영: { gardens: "2", deck: "37" } } }).totals["가영"]).toBe(6);
});

it("동점이면 차례를 적게 한 쪽", () => {
  expect(play(game, 2, { main: { 가영: { province: "1" }, 나영: { duchy: "2" } }, tie: "나영" }).note).toBe("동점이라 차례를 적게 한 쪽이 이겼어요");
});
