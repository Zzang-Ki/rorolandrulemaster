import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

const four = (a: object, b: object, shared = {}) => play(game, 4, { main: { shared, t0: { ...a }, t1: { ...b } } }).outcome;
it("해독 두 개면 이기고, 상대가 오답 두 개여도 이긴다", () => {
  expect(four({ decoded: 1, missed: 1 }, { decoded: 1 })).toBeNull();
  expect(four({ decoded: 2 }, { decoded: 1 })!.log).toEqual({ type: "winner", picked: ["가영", "다영"] });
  expect(four({ missed: 2 }, {})!.log.picked).toEqual(["나영", "라영"]);
});

it("한꺼번에 끝나거나 여덟 라운드를 다 하면 토큰 점수로 가른다", () => {
  expect(four({ decoded: 2, missed: 1 }, { decoded: 2 })!.log.picked).toEqual(["나영", "라영"]);
  expect(four({ decoded: 1 }, { missed: 1 }, { ended: true })!.log.picked).toEqual(["가영", "다영"]);
});

it("그것도 같으면 맞힌 단어, 또 같으면 함께 이긴다", () => {
  expect(four({ decoded: 2 }, { decoded: 2 })).toBeNull();
  expect(four({ decoded: 2, words: 3 }, { decoded: 2, words: 1 })!.log.picked).toEqual(["가영", "다영"]);
  expect(four({ decoded: 2, words: 2 }, { decoded: 2, words: 2 })!.log.picked).toHaveLength(4);
});

it("셋이면 혼자 하는 사람이 다섯 라운드 안에 해독 두 개를 모아야 이긴다", () => {
  expect(play(game, 3, { main: { shared: { solo: 2 } } }).outcome!.log.picked).toEqual(["나영"]);
  expect(play(game, 3, { main: { shared: { solo: 1, five: true } } }).outcome!.log.picked).toEqual(["가영", "다영"]);
});
