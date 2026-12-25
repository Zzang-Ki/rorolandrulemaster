import { describe, expect, it } from "vitest";
import type { PlayContext } from "../types";
import { faq } from "./faq";
import { cardsInRound, deckSize, OPTIONS, ROUNDS } from "./rules";
import {
  allBid, bonusLeft, closeRound, cycleLoot, editEntry, finished, lootsWith, newRound, openResult, scoreEntry, start, summarize, wonRange,
  type Entry, type State,
} from "./score";
import { setup } from "./setup";

const names = ["가", "나", "다", "라", "마", "바", "사", "아"];
const ctx = (count: number, options: string[] = []): PlayContext => ({
  players: names.slice(0, count).map((name) => ({ id: name, name, color: "red" })),
  options,
});
/** 라운드 하나를 채워 한 사람 점수를 본다 */
const score = (number: number, entry: Partial<Entry>, options: string[] = [], loots: [string, string][] = [], other: Partial<Entry> = {}) => {
  const round = newRound(number, ctx(4, options));
  round.entries["가"] = { ...round.entries["가"], ...entry };
  round.entries["나"] = { ...round.entries["나"], bid: 0, ...other };
  round.loots = loots;
  return scoreEntry(round, "가", options);
};

describe("룰북에 나온 점수 예시", () => {
  it("14쪽: 3승 예측, 3승 → +60", () => expect(score(5, { bid: 3, won: 3 }).total).toBe(60));
  it("15쪽: 2승 예측, 4승 → −20", () => expect(score(5, { bid: 2, won: 4 }).total).toBe(-20));
  it("15쪽: 7라운드 0승 성공 → +70", () => expect(score(7, { bid: 0, won: 0 }).total).toBe(70));
  it("15쪽: 9라운드 0승 예측, 2승 → −90", () => expect(score(9, { bid: 0, won: 2 }).total).toBe(-90));
  it("19쪽 라스칼: 3장에서 맞히면 예측이 몇이든 30", () => {
    for (const bid of [0, 1, 2]) expect(score(3, { bid, won: bid }, ["rascal"]).total).toBe(30);
  });
  it("19쪽 라스칼: 4장에서 맞히면 40, 1 차이 20, 2 차이 0", () => {
    expect(score(4, { bid: 1, won: 1 }, ["rascal"]).total).toBe(40);
    expect(score(4, { bid: 0, won: 1 }, ["rascal"]).total).toBe(20);
    expect(score(4, { bid: 4, won: 2 }, ["rascal"]).total).toBe(0);
  });
  it("20쪽 대포알: 6장에서 손바닥 60·30, 대포알 90·0", () => {
    const on = ["cannonball"];
    expect(score(6, { bid: 3, won: 3 }, on).total).toBe(60);
    expect(score(6, { bid: 3, won: 4 }, on).total).toBe(30);
    expect(score(6, { bid: 3, won: 3, cannonball: true }, on).total).toBe(90);
    expect(score(6, { bid: 3, won: 4, cannonball: true }, on).total).toBe(0);
  });
});

describe("보너스", () => {
  const all = { std14: 3, black14: 1, mermaid: 2, pirate: 1, king: 1 }; // 30+20+40+30+40
  it("맞혔을 때만 전부 받는다 (16쪽)", () => {
    expect(score(8, { bid: 2, won: 2, bonus: all })).toMatchObject({ bid: 40, bonus: 160, total: 200 });
    expect(score(8, { bid: 2, won: 3, bonus: all })).toMatchObject({ bid: -10, bonus: 0, total: -10 });
  });
  it("0승 예측에 실패하면 보너스가 있어도 잃기만 한다", () => expect(score(5, { bid: 0, won: 1, bonus: { black14: 1 } }).total).toBe(-50));
  it("라스칼 점수에서는 1 차이면 절반, 대포알은 맞혀야 받는다 (18, 20쪽)", () => {
    expect(score(8, { bid: 2, won: 3, bonus: { std14: 1 } }, ["rascal"])).toMatchObject({ bid: 40, bonus: 5 });
    expect(score(8, { bid: 2, won: 4, bonus: { std14: 1 } }, ["rascal"]).bonus).toBe(0);
    expect(score(8, { bid: 2, won: 3, bonus: { std14: 1 }, cannonball: true }, ["cannonball"]).total).toBe(0);
  });
  it("약탈품 동맹은 둘 다 맞혀야 각각 20점 (25쪽)", () => {
    const pair: [string, string][] = [["나", "가"]];
    expect(score(3, { bid: 1, won: 1 }, ["loot"], pair).extra).toBe(20);
    expect(score(3, { bid: 1, won: 1 }, ["loot"], [...pair, ...pair]).extra).toBe(40);
    expect(score(3, { bid: 1, won: 1 }, ["loot"], pair, { won: 1 }).extra).toBe(0);
    expect(score(3, { bid: 1, won: 2 }, ["loot"], pair).extra).toBe(0);
    expect(score(3, { bid: 1, won: 1 }, [], pair).extra).toBe(0);
  });
  it("라스칼 내기는 맞히면 얻고 틀리면 잃는다 (26쪽)", () => {
    expect(score(3, { bid: 1, won: 1, bet: 20 }, ["abilities"]).extra).toBe(20);
    expect(score(3, { bid: 1, won: 2, bet: 20 }, ["abilities"])).toMatchObject({ extra: -20, total: -30 });
    expect(score(3, { bid: 1, won: 1, bet: 20 }).extra).toBe(0);
  });
  it("카드 수보다 많이 적을 수 없다", () => {
    let state = editEntry(start(ctx(3)), 0, "가", { bonus: { std14: 2, king: 1 } });
    expect(bonusLeft(state.rounds[0], "나", "std14")).toBe(1);
    expect(bonusLeft(state.rounds[0], "가", "std14")).toBe(3);
    expect(bonusLeft(state.rounds[0], "나", "king")).toBe(0);
  });
  it("동맹은 약탈품 두 장까지만", () => {
    let state = start(ctx(3, ["loot"]));
    const count = () => lootsWith(state.rounds[0], "가", "나");
    state = cycleLoot(state, 0, "가", "나");
    state = cycleLoot(state, 0, "나", "가");
    expect(count()).toBe(2);
    state = cycleLoot(state, 0, "가", "다");
    expect(state.rounds[0].loots).toHaveLength(2);
    state = cycleLoot(state, 0, "가", "나");
    expect(count()).toBe(0);
  });
});

describe("모든 인원의 세팅", () => {
  const row = (count: number, options: string[] = []) => Array.from({ length: ROUNDS }, (_, i) => cardsInRound(i + 1, count, options));
  it("기본 70장, 확장을 켜면 그만큼 늘어난다", () => {
    expect(deckSize([])).toBe(70);
    expect(deckSize(["kraken"])).toBe(71);
    expect(deckSize(["kraken", "whale", "loot"])).toBe(74);
    expect(deckSize(["rascal", "abilities"])).toBe(70);
  });
  it.each([2, 3, 4, 5, 6, 7])("%i명은 10라운드에 10장", (count) => expect(row(count)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
  it("8명은 8장까지, 확장 두 장부터는 9장까지", () => {
    expect(row(8)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 8, 8]);
    expect(row(8, ["loot"])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 9]);
  });
  it("어떤 인원과 확장이든 묶음보다 많이 나누지 않는다", () => {
    for (const count of [2, 3, 4, 5, 6, 7, 8]) {
      for (const options of [[], ["loot"], ["kraken"], ["loot", "kraken", "whale"]]) {
        const hands = count === 2 ? 3 : count;
        for (const cards of row(count, options)) expect(cards * hands).toBeLessThanOrEqual(deckSize(options));
      }
    }
  });
  it("인원에 맞는 단계만 나온다", () => {
    const ids = (count: number, options: string[] = []) => setup(count, options).map((step) => step.id);
    expect(ids(4)).toEqual(["remove", "shuffle", "aid", "deal", "first"]);
    expect(ids(2)).toContain("ghost");
    expect(ids(8)).toContain("cap");
    expect(ids(7)).not.toContain("cap");
    expect(ids(4, ["loot"])).toContain("add");
    for (const count of [2, 3, 4, 5, 6, 7, 8]) expect(setup(count, []).filter((step) => step.area === "first")).toHaveLength(1);
  });
  it("빼는 카드와 남는 카드를 더하면 상자 전체 78장", () => {
    for (const options of [[], ["loot"], ["kraken", "whale"], ["loot", "kraken", "whale"]]) {
      const steps = setup(5, options);
      const removed = steps.find((step) => step.id === "remove")!.counts!.reduce((sum, one) => sum + parseInt(String(one.count)), 0);
      expect(removed + parseInt(String(steps.find((step) => step.id === "shuffle")!.counts![0].count))).toBe(78);
    }
  });
});

describe("판의 흐름", () => {
  const play = (context: PlayContext, rounds: number, won: (id: string, round: number) => [number, number]) => {
    let state: State = start(context);
    for (let i = 0; i < rounds; i++) {
      for (const { id } of context.players) state = editEntry(state, i, id, { bid: won(id, i)[0] });
      expect(allBid(state.rounds[i])).toBe(true);
      state = openResult(state, i);
      for (const { id } of context.players) state = editEntry(state, i, id, { won: won(id, i)[1] });
      state = closeRound(state, i, context);
    }
    return state;
  };
  it.each([2, 8])("%i명으로 10라운드를 끝까지", (count) => {
    const context = ctx(count);
    const state = play(context, ROUNDS, () => [0, 0]);
    expect(state.rounds).toHaveLength(10);
    expect(finished(state)).toHaveLength(10);
    const cards = Array.from({ length: 10 }, (_, i) => cardsInRound(i + 1, count, [])).reduce((a, b) => a + b);
    expect(summarize(state, context).standings.map((s) => s.total)).toEqual(Array(count).fill(cards * 10));
  });
  it("딴 수는 예측값으로 채워진다", () => {
    const state = openResult(editEntry(start(ctx(2)), 0, "가", { bid: 1 }), 0);
    expect(state.rounds[0].entries["가"].won).toBe(1);
  });
  it("아직 안 끝난 라운드는 총점에 넣지 않는다", () => {
    const context = ctx(3);
    const state = play(context, 2, (id) => (id === "가" ? [1, 1] : [0, 0]));
    const later = openResult(editEntry(state, 2, "나", { bid: 3 }), 2);
    expect(summarize(later, context).standings).toEqual(summarize(state, context).standings);
  });
  it("끝난 라운드를 고치면 다음 라운드는 그대로 두고 총점만 바뀐다", () => {
    const context = ctx(3);
    const state = play(context, 2, () => [0, 0]);
    const fixed = editEntry(state, 0, "가", { won: 1 });
    expect(fixed.rounds).toHaveLength(3);
    expect(summarize(fixed, context).standings.find((s) => s.playerId === "가")!.total).toBe(-10 + 20);
    expect(closeRound(fixed, 0, context).rounds).toHaveLength(3);
  });
  it("동점이면 공동 순위, 1등이 여럿이면 이유를 적는다", () => {
    const context = ctx(4);
    const state = play(context, 1, (id) => (id === "가" || id === "나" ? [1, 1] : id === "다" ? [0, 0] : [0, 1]));
    const summary = summarize(state, context);
    expect(summary.standings.map((s) => [s.playerId, s.rank, s.total])).toEqual([["가", 1, 20], ["나", 1, 20], ["다", 3, 10], ["라", 4, -10]]);
    expect(summary.tieNote).toContain("공동 우승");
    expect(summarize(editEntry(state, 0, "나", { won: 0 }), context).tieNote).toBeUndefined();
  });
  it("항목별 점수를 더하면 총점이 된다", () => {
    const context = ctx(4, ["loot", "abilities"]);
    let state = play(context, 5, (id, i) => (id === "가" ? [1, 1] : id === "나" ? [0, i % 2] : [2, 1]));
    state = cycleLoot(editEntry(state, 3, "가", { bonus: { black14: 1 }, bet: 10 }), 2, "가", "나");
    const { standings, breakdown } = summarize(state, context);
    for (const { playerId, total } of standings) {
      const parts = breakdown.filter((row) => !row.label.endsWith("라운드"));
      const rounds = breakdown.filter((row) => row.label.endsWith("라운드"));
      expect(parts.reduce((sum, row) => sum + row.values[playerId], 0)).toBe(total);
      expect(rounds.reduce((sum, row) => sum + row.values[playerId], 0)).toBe(total);
    }
  });
  it("딴 수 합계: 크라켄이나 흰고래가 있으면 모자랄 수 있고, 둘이면 유령이 딸 수 있다", () => {
    const range = (count: number, options: string[] = []) => wonRange(newRound(6, ctx(count, options)), ctx(count, options));
    expect(range(4)).toEqual({ min: 6, max: 6 });
    expect(range(4, ["kraken"])).toEqual({ min: 5, max: 6 });
    expect(range(4, ["kraken", "whale"])).toEqual({ min: 4, max: 6 });
    expect(range(2)).toEqual({ min: 0, max: 6 });
  });
});

describe("FAQ", () => {
  it("에러플 주의는 3~5개이고, 모두 쪽수나 출처가 있다", () => {
    const watchOut = faq.filter((item) => item.watchOut);
    expect(watchOut.length).toBeGreaterThanOrEqual(3);
    expect(watchOut.length).toBeLessThanOrEqual(5);
    expect(new Set(faq.map((item) => item.id)).size).toBe(faq.length);
    for (const item of faq) {
      expect(item.page !== undefined || item.source !== undefined).toBe(true);
      if (item.page) expect(item.page).toBeLessThanOrEqual(27);
    }
  });
  it("켜고 끄는 규칙마다 설명이 있다", () => {
    for (const option of OPTIONS) expect(faq.some((item) => item.id === option.id)).toBe(true);
  });
});
