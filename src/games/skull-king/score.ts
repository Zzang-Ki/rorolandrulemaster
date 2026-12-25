import type { PlayContext, Summary } from "../types";
import { cardsInRound, ROUNDS } from "./rules";

export const BONUSES = [
  { id: "std14", name: "색깔 14", points: 10, most: 3, hint: "노랑, 보라, 초록 14를 가졌어요" },
  { id: "black14", name: "검정 14", points: 20, most: 1, hint: "검정 14를 가졌어요" },
  { id: "mermaid", name: "인어 잡기", points: 20, most: 2, hint: "해적으로 인어를 잡았어요" },
  { id: "pirate", name: "해적 잡기", points: 30, most: 6, hint: "스컬킹으로 해적을 잡았어요" },
  { id: "king", name: "스컬킹 잡기", points: 40, most: 1, hint: "인어로 스컬킹을 잡았어요" },
] as const;
export type BonusId = (typeof BONUSES)[number]["id"];

export interface Entry {
  bid: number | null;
  won: number;
  bonus: Partial<Record<BonusId, number>>;
  /** 라스칼(해적 능력) 내기: 맞히면 얻고 틀리면 잃는다 (26쪽) */
  bet: 0 | 10 | 20;
  /** 대포알 선택 (20쪽) */
  cannonball: boolean;
}

export interface Round {
  cards: number;
  /** bid: 예측을 적는 중 / result: 딴 수를 적는 중 / done: 끝남 */
  step: "bid" | "result" | "done";
  entries: Record<string, Entry>;
  /** 약탈품 동맹: [낸 사람, 가져간 사람]. 약탈품이 두 장이라 최대 2개 */
  loots: [string, string][];
}

export interface State {
  rounds: Round[];
}

const emptyEntry = (): Entry => ({ bid: null, won: 0, bonus: {}, bet: 0, cannonball: false });

export function newRound(number: number, { players, options }: PlayContext): Round {
  return {
    cards: cardsInRound(number, players.length, options),
    step: "bid",
    entries: Object.fromEntries(players.map((player) => [player.id, emptyEntry()])),
    loots: [],
  };
}

export const start = (context: PlayContext): State => ({ rounds: [newRound(1, context)] });

export interface RoundScore {
  /** 예측으로 얻거나 잃은 점수 */
  bid: number;
  /** 14와 캐릭터 잡기 */
  bonus: number;
  /** 약탈품 동맹과 라스칼 내기 */
  extra: number;
  total: number;
}

const hit = (entry: Entry) => entry.bid === entry.won;

export function rawBonus(entry: Entry): number {
  return BONUSES.reduce((sum, bonus) => sum + bonus.points * (entry.bonus[bonus.id] ?? 0), 0);
}

export function scoreEntry(round: Round, playerId: string, options: string[]): RoundScore {
  const entry = round.entries[playerId];
  if (entry.bid === null) return { bid: 0, bonus: 0, extra: 0, total: 0 };
  const off = Math.abs(entry.bid - entry.won);
  const withCannon = options.includes("cannonball");
  let bid: number;
  let share: number; // 보너스를 얼마나 받는지: 전부 1, 절반 0.5, 없음 0

  if (withCannon && entry.cannonball) {
    share = off === 0 ? 1 : 0;
    bid = 15 * round.cards * share; // 20쪽
  } else if (withCannon || options.includes("rascal")) {
    share = off === 0 ? 1 : off === 1 ? 0.5 : 0;
    bid = 10 * round.cards * share; // 18쪽
  } else {
    share = off === 0 ? 1 : 0; // 16쪽
    if (entry.bid === 0) bid = (off === 0 ? 10 : -10) * round.cards; // 15쪽
    else bid = off === 0 ? 20 * entry.won : -10 * off; // 14, 15쪽
  }
  const bonus = rawBonus(entry) * share;

  // 동맹은 두 사람 모두 예측을 맞혀야 한다 (25쪽)
  const alliances = options.includes("loot")
    ? round.loots.filter((pair) => pair.includes(playerId) && pair.every((id) => hit(round.entries[id]))).length
    : 0;
  const bet = options.includes("abilities") ? (off === 0 ? entry.bet : -entry.bet) : 0;
  const extra = 20 * alliances + (bet || 0);
  return { bid, bonus, extra, total: bid + bonus + extra };
}

export const wonTotal = (round: Round) => Object.values(round.entries).reduce((sum, entry) => sum + entry.won, 0);

/** 딴 수를 다 더했을 때 나올 수 있는 값. 크라켄과 흰고래는 판을 없앨 수 있고(23, 24쪽), 둘이서 하면 유령도 딴다(21쪽). */
export function wonRange(round: Round, context: PlayContext): { min: number; max: number } {
  if (context.players.length === 2) return { min: 0, max: round.cards };
  const lost = ["kraken", "whale"].filter((id) => context.options.includes(id)).length;
  return { min: Math.max(0, round.cards - lost), max: round.cards };
}

/** 게임 이름 아래에 적는 말 */
export function status(state: State): string {
  const round = state.rounds.at(-1)!;
  return `${state.rounds.length}라운드, 카드 ${round.cards}장씩`;
}

export const finished = (state: State) => state.rounds.filter((round) => round.step === "done");

export function summarize(state: State, { players, options }: PlayContext): Summary {
  const rounds = finished(state);
  const sum = (pick: (score: RoundScore) => number, list = rounds) =>
    Object.fromEntries(players.map((p) => [p.id, list.reduce((all, round) => all + pick(scoreEntry(round, p.id, options)), 0)]));
  const totals = sum((score) => score.total);
  const standings = players
    .map((p) => ({ playerId: p.id, total: totals[p.id], rank: 1 + players.filter((other) => totals[other.id] > totals[p.id]).length }))
    .sort((a, b) => a.rank - b.rank);
  const extra = sum((score) => score.extra);
  return {
    standings,
    breakdown: [
      { label: "예측 점수", values: sum((score) => score.bid) },
      { label: "보너스", values: sum((score) => score.bonus) },
      ...(Object.values(extra).some(Boolean) ? [{ label: "동맹, 내기", values: extra }] : []),
      ...rounds.map((round, i) => ({ label: `${i + 1}라운드`, values: sum((score) => score.total, [round]) })),
    ],
    ...(rounds.length > 0 && standings.filter((s) => s.rank === 1).length > 1 && { tieNote: "1등이 같은 점수예요. 룰북에 동점 규칙이 없어서 공동 우승으로 적었어요." }),
  };
}

// ───────── 입력. 모두 새 상태를 돌려준다 ─────────

const editRound = (state: State, index: number, edit: (round: Round) => Round): State => ({
  rounds: state.rounds.map((round, i) => (i === index ? edit(round) : round)),
});

export function editEntry(state: State, index: number, playerId: string, change: Partial<Entry>): State {
  return editRound(state, index, (round) => ({
    ...round,
    entries: { ...round.entries, [playerId]: { ...round.entries[playerId], ...change } },
  }));
}

export const allBid = (round: Round) => Object.values(round.entries).every((entry) => entry.bid !== null);

/** 예측을 다 적으면 딴 수를 예측값으로 채워 둔다. 틀린 사람만 고치면 된다. */
export function openResult(state: State, index: number): State {
  return editRound(state, index, (round) => ({
    ...round,
    step: "result",
    entries: Object.fromEntries(Object.entries(round.entries).map(([id, entry]) => [id, { ...entry, won: entry.bid ?? 0 }])),
  }));
}

export function closeRound(state: State, index: number, context: PlayContext): State {
  const closed = editRound(state, index, (round) => ({ ...round, step: "done" }));
  return closed.rounds.length < ROUNDS && index === closed.rounds.length - 1
    ? { rounds: [...closed.rounds, newRound(closed.rounds.length + 1, context)] }
    : closed;
}

/** 이 사람이 이 보너스를 몇 개까지 적을 수 있는지. 카드 수가 정해져 있어 남이 가진 만큼 줄어든다. */
export function bonusLeft(round: Round, playerId: string, id: BonusId): number {
  const most = BONUSES.find((bonus) => bonus.id === id)!.most;
  const others = Object.entries(round.entries).reduce((sum, [who, entry]) => sum + (who === playerId ? 0 : (entry.bonus[id] ?? 0)), 0);
  return most - others;
}

const sameLoot = (pair: [string, string], a: string, b: string) => pair.includes(a) && pair.includes(b);
export const lootsWith = (round: Round, a: string, b: string) => round.loots.filter((pair) => sameLoot(pair, a, b)).length;

/** 누를 때마다 0 → 1 → 2 → 0. 이미 두 장이 다 쓰였으면 이 짝의 동맹을 지운다. */
export function cycleLoot(state: State, index: number, a: string, b: string): State {
  return editRound(state, index, (round) => ({
    ...round,
    loots: round.loots.length < 2 ? [...round.loots, [a, b]] : round.loots.filter((pair) => !sameLoot(pair, a, b)),
  }));
}
