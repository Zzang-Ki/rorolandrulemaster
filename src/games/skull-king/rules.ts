import type { GameOption } from "../types";

// 쪽수는 모두 Grandpa Beck's Games 공식 영어 룰북(2021년) 기준
export const RULEBOOK = "공식 영어 룰북(2021년)";
export const ROUNDS = 10;

/** 빈 카드 4장과 확장 카드 4장을 뺀 기본 묶음: 색 카드 56 + 특수 카드 14 (3, 4쪽) */
const BASE_DECK = 70;

export const OPTIONS: GameOption[] = [
  { id: "loot", name: "약탈품", kind: "expansion" },
  { id: "kraken", name: "크라켄", kind: "expansion" },
  { id: "whale", name: "흰고래", kind: "expansion" },
  { id: "abilities", name: "해적 능력", kind: "expansion" },
  { id: "rascal", name: "라스칼 점수", kind: "variant" },
  { id: "cannonball", name: "라스칼 점수 + 대포알", kind: "variant" },
];

const EXPANSION_CARDS = [
  { id: "loot", name: "약탈품", count: 2 },
  { id: "kraken", name: "크라켄", count: 1 },
  { id: "whale", name: "흰고래", count: 1 },
];

export function expansionCards(options: string[]) {
  return {
    used: EXPANSION_CARDS.filter((card) => options.includes(card.id)),
    removed: EXPANSION_CARDS.filter((card) => !options.includes(card.id)),
  };
}

export function deckSize(options: string[]): number {
  return BASE_DECK + expansionCards(options).used.reduce((sum, card) => sum + card.count, 0);
}

/** 둘이서 할 때는 유령 그레이비어드 몫까지 세 벌을 나눈다 (21쪽) */
export const handsFor = (playerCount: number) => (playerCount === 2 ? 3 : playerCount);

/**
 * 라운드마다 한 장씩 늘린다. 카드가 모자라는 마지막 라운드들은 같은 장수를 되풀이한다 (6쪽).
 * 몇 장까지인지는 룰북에 숫자로 없어서, 묶음을 사람 수로 나눠 계산한다.
 */
export function cardsInRound(round: number, playerCount: number, options: string[]): number {
  return Math.min(round, Math.floor(deckSize(options) / handsFor(playerCount)));
}
