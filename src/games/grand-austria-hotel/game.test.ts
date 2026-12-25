import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("객실은 층수만큼, 카페 손님은 5점씩 뺀다. 점수판은 0 아래일 수 있다", () => {
  const { totals } = play(game, 2, { main: { 가영: { board: "80", staff: "12", rooms: { f1: 4, f2: 3, f3: 2, f4: 1 }, krones: "6", food: "2", guests: 1 }, 나영: { board: "-3" } } });
  expect(totals).toEqual({ 가영: 80 + 12 + 20 + 6 + 2 - 5, 나영: -3 });
});

it("동점이면 남은 크로네와 음식이 많은 쪽", () => {
  expect(play(game, 2, { main: { 가영: { board: "50" }, 나영: { board: "45", krones: "3", food: "2" } } }).winners).toEqual(["나영"]);
});
