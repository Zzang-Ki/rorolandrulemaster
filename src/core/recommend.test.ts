import { describe, expect, it } from "vitest";
import { EMPTY_FILTER } from "./filter";
import type { Game } from "./library";
import { daysSince, recommend } from "./recommend";

const now = new Date("2026-12-25T20:00:00+09:00");
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString();
const game = (id: string, bestPlayers: number[], min = 2, max = 6): Game => ({
  id, name: id, players: { min, max }, playersSource: { from: "official" }, time: { min: 30, max: 30 },
  timeSource: { from: "official" }, bestPlayers, difficulty: 2, genres: ["카드"], ready: false, custom: false,
});
const four = { ...EMPTY_FILTER, players: 4 };
const half = () => 0.5;

describe("추천받기", () => {
  it("추천 인원에 맞는 게임이 먼저, 최대 3개", () => {
    const games = [game("x", [2]), game("y", [4]), game("z", [4, 5]), game("w", [4]), game("v", [3])];
    const picks = recommend(games, four, new Map(), now, half);
    expect(picks.map((p) => p.game.id)).toEqual(["y", "z", "w"]);
    expect(picks[0].reasons[0]).toBe("4명이 하기 딱 좋은 게임이에요");
  });
  it("추천 인원이 같으면 최근에 안 한 게임이 먼저", () => {
    const games = [game("어제", [4]), game("한달전", [4]), game("보름전", [4])];
    const last = new Map([["어제", ago(1)], ["한달전", ago(40)], ["보름전", ago(15)]]);
    expect(recommend(games, four, last, now, half).map((p) => p.game.id)).toEqual(["한달전", "보름전", "어제"]);
  });
  it("오늘 한 게임은 추천 인원에 맞아도, 안 해 본 가능 인원 게임보다 뒤", () => {
    const picks = recommend([game("오늘", [4]), game("처음", [2])], four, new Map([["오늘", ago(0)]]), now, half);
    expect(picks.map((p) => p.game.id)).toEqual(["처음", "오늘"]);
    expect(picks[1].reasons).toContain("오늘 한 게임이에요");
  });
  it("인원이 안 맞는 게임은 절대 안 나온다", () => {
    expect(recommend([game("둘이서", [2], 2, 2)], four, new Map(), now, half)).toEqual([]);
  });
  it("조건이 같으면 난수로 섞인다", () => {
    const games = [game("a", [4]), game("b", [4])];
    const values = [0.9, 0.1];
    expect(recommend(games, four, new Map(), now, () => values.shift()!).map((p) => p.game.id)).toEqual(["b", "a"]);
  });
  it("자정을 넘기면 하루로 센다", () => {
    const late = new Date(2026, 11, 24, 23, 50);
    expect(daysSince(late.toISOString(), new Date(2026, 11, 25, 0, 10))).toBe(1);
  });
});
