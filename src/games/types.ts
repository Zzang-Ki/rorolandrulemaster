import type { ComponentType } from "react";
import type { Log } from "../core/log";

// ───────────── 기본 정보 (게임 목록에 쓰는 것) ─────────────

export const GENRES = [
  "전략",
  "카드",
  "타일 놓기",
  "경매·경제",
  "협력",
  "추리·심리",
  "단어·연상",
  "파티",
  "주사위",
  "테마·모험",
] as const;
export type Genre = (typeof GENRES)[number];
/** 난이도는 주사위 눈 1(가장 쉬움)~6(가장 어려움). 부르는 이름은 ko.ts의 difficultyNames */
export const DIFFICULTIES = [1, 2, 3, 4, 5, 6] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/** max가 null이면 "3명 이상"처럼 위로 제한이 없다는 뜻 */
export interface PlayerRange {
  min: number;
  max: number | null;
}

/** 분 단위. perPlayer면 한 사람당 걸리는 시간 */
export interface PlayTime {
  min: number;
  max: number;
  perPlayer?: boolean;
}

/**
 * 인원·시간을 어디서 확인했는지.
 * - rulebook: 공식 룰북 / official: 만든 회사나 유통사의 공식 페이지 / korean: 한국어판 판매 페이지
 * - box: 앱에서 직접 고친 값
 * - unchecked: 아직 표기를 못 봤다. 화면에 "박스 확인 필요"로 보여 준다.
 */
export type Source =
  | { from: "rulebook"; page?: string }
  | { from: "official" }
  | { from: "korean" }
  | { from: "box" }
  | { from: "unchecked" };

/**
 * 한 판 결과를 적는 방식.
 * - high / low: 사람별 점수, 높은 쪽 / 낮은 쪽이 승리
 * - winner: 점수도 순위도 없이 이긴 사람만 고른다. 몇 명까지 고르는지는 winners
 * - loser: 한 명이 지면 끝나는 게임. 진 사람만 고른다
 * - rank: 점수 없이 1등부터 순서대로
 * - team: 편 대 편. 편 인원이 다르거나 모두 질 수 있다 / coop: 다 같이 이기거나 진다
 */
export type ResultKind = "high" | "low" | "winner" | "loser" | "rank" | "team" | "coop";

/**
 * 점수를 언제 어떻게 적는지. 게임 화면의 주황 버튼 이름과 아이콘이 이것으로 정해진다.
 * - live: 게임하면서 라운드나 상황을 그때그때 적는다 → "게임 시작"
 * - tally: 끝난 뒤 항목별로 적으면 점수가 계산된다 → "점수 계산"
 * - result: 끝난 뒤 마지막 점수나 이긴 사람만 적는다 → "결과 기록". game.ts가 없으면 늘 이것
 */
export type Scoring = "live" | "tally" | "result";

/** 공식 룰북이 있는 곳. 파일은 앱에 넣지 않고 주소만 연다. */
export interface Rulebook {
  url: string;
  lang: "ko" | "en";
  kind: "pdf" | "folder" | "page";
  edition?: string;
}

export interface GameInfo {
  id: string;
  name: string;
  players: PlayerRange | null;
  playersSource: Source;
  time: PlayTime | null;
  timeSource: Source;
  /** 출처 없는 제안값. 확인된 값처럼 보여 주지 않는다. */
  bestPlayers: number[];
  difficulty: Difficulty | null;
  /** 난이도의 원래 숫자(1~5 소수)와 난이도·장르를 본 곳 */
  weight?: number;
  /** 숫자를 못 찾아 후기를 보고 어림한 난이도. 화면에 "어림"이라고 함께 보여 준다 */
  difficultyEstimated?: boolean;
  infoSource?: string;
  genres: Genre[];
  /** 확장판이면 기본판의 id */
  expansionOf?: string;
  note?: string;
  /** 직접 쓴 한두 문장 소개 */
  description?: string;
  scoring: Scoring;
  result?: ResultKind;
  /** result가 winner일 때. one: 딱 한 명 / any: 여러 명이 이기거나 아무도 못 이길 수 있다 */
  winners?: "one" | "any";
  /** 결과를 편으로 묻지 않아도 이 인원부터는 편을 지어 하는 게임. 랭킹에서 팀전으로 센다 */
  teamsFrom?: number;
  /** 무엇을 적으면 되는지, 동점이면 어떻게 하는지 */
  resultNote?: string;
  tieBreak?: string;
  /** 없으면 "규칙서" 버튼을 숨긴다 */
  rulebook?: Rulebook;
}

// ───────────── 전용 화면이 있는 게임 (game.ts) ─────────────

export interface Player {
  id: string;
  name: string;
  /** 0.2 버전까지 쓰던 색. 새로 적지 않고 화면에도 쓰지 않는다. */
  color?: string;
}

/** 확장판·하우스룰처럼 켜고 끄는 것 */
export interface GameOption {
  id: string;
  name: string;
  /** expansion: 확장판 / variant: 룰북에 있는 다른 방식 / house: 우리 집 규칙 */
  kind: "expansion" | "variant" | "house";
  description?: string;
}

export interface PlayContext {
  players: Player[];
  /** 켜 둔 확장판·하우스룰 id */
  options: string[];
}

export interface SetupStep {
  id: string;
  /** shared: 공용 구역 / personal: 개인 구역 / first: 선 플레이어 정하기(항상 마지막) */
  area: "shared" | "personal" | "first";
  text: string;
  /** 고른 인원에 맞게 계산한 개수. 예: { label: "카드", count: "8장" } */
  counts?: { label: string; count: number | string }[];
  /** 앉은 차례마다 다르게 받는 것. 첫 번째 칸이 선 플레이어 */
  seats?: string[];
  /** 놓치기 쉬운 것, 처음 하는 판에 좋은 방법 */
  note?: string;
  page: number;
}

export type FaqGroup = "세팅" | "진행" | "점수" | "종료" | "특수 상황";
export const FAQ_GROUPS: FaqGroup[] = ["세팅", "진행", "점수", "종료", "특수 상황"];

export interface FaqItem {
  id: string;
  group: FaqGroup;
  /** 자주 틀리는 룰(에러플 주의). 게임마다 3~5개 */
  watchOut?: boolean;
  question: string;
  answer: string;
  detail?: string;
  example?: string;
  /** 룰북 쪽수. 룰북 밖의 내용이면 source에 출처를 적는다. */
  page?: number;
  source?: string;
}

export interface Standing {
  playerId: string;
  rank: number;
  total: number;
}

export interface Summary {
  standings: Standing[];
  /** 결과 화면에 보여 줄 항목별 점수. values는 playerId → 점수 */
  breakdown: { label: string; values: Record<string, number> }[];
  /** 동점을 어떻게 갈랐는지 */
  tieNote?: string;
}

/** 점수가 없는 게임의 결과에 덧붙이는 것. 예: { label: "끝난 까닭", text: "보안관이 쓰러졌어요" } */
export interface ResultDetail {
  label: string;
  text: string;
}

export interface GameScreenProps<S> {
  state: S;
  context: PlayContext;
  summary: Summary;
  /** 새 상태를 저장한다. 부를 때마다 자동 저장되고 되돌리기에 한 칸 쌓인다. typing이면 앞의 것에 이어 붙인다(숫자를 이어서 누를 때). */
  onChange: (next: S, typing?: boolean) => void;
  onFinish: () => void;
}

/** 게임 하나 = 이 모양 하나. 화면(Screen)은 게임마다 새로 만든다. */
export interface GameModule<S = unknown> {
  /** 저장 모양이 바뀌면 1씩 올리고 migrate를 채운다. 예전 기록이 깨지지 않게. */
  version: number;
  /** 쪽수의 기준이 되는 룰북. 예: "공식 영어 룰북(2021년)" */
  rulebook: string;
  options?: GameOption[];
  /** 세팅과 FAQ는 아직 없을 수 있다. 없으면 "준비 중"이 나오고 점수판의 버튼도 숨는다. */
  setup?: (playerCount: number, options: string[]) => SetupStep[];
  /** 세팅 화면에서만 묻는 것. 점수판에는 나오지 않는다. */
  setupOptions?: GameOption[];
  /** 세팅의 쪽수가 rulebook과 다른 책 기준일 때 */
  setupRulebook?: string;
  faq?: FaqItem[];
  start: (context: PlayContext) => S;
  migrate?: (old: unknown, fromVersion: number) => S;
  summarize: (state: S, context: PlayContext) => Summary;
  /** 점수가 아니라 승패로 끝나는 게임이면 누가 이겼는지. 아직 모르면 null */
  outcome?: (state: S, context: PlayContext) => { log: Log; details?: ResultDetail[] } | null;
  /** 게임 이름 아래에 적는 지금 상황. 예: "3라운드, 카드 3장씩" */
  status?: (state: S) => string;
  Screen: ComponentType<GameScreenProps<S>>;
}
