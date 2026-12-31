import type { Log } from "../../core/log";
import type { GameModule, GameOption, PlayContext, ResultDetail } from "../types";

// 게임마다 "무엇을 적는지"와 "몇 점인지"만 여기 모양으로 적는다. 화면과 저장, 등수, 동점은 이 폴더가 맡는다.

export type Value = string | number | boolean | string[] | Record<string, number>;
export type Values = Record<string, Value>;
/** 점수표 한 장. 라운드가 있는 게임은 라운드마다 한 장씩 쌓인다. */
export interface Part {
  /** 모두에게 한 번만 묻는 것 */
  shared: Values;
  /** 사람(또는 팀)마다 적는 것 */
  cells: Record<string, Values>;
}
export interface State {
  main: Part;
  rounds: Part[];
  /** 팀 게임: 사람 id → 몇 번째 팀 */
  teams?: Record<string, number>;
  /** 1등 동점을 손으로 갈랐을 때. among은 그때 동점이던 사람들, pick이 null이면 함께 1등 */
  tie?: { among: string; pick: string | null };
}

/** 점수표의 한 줄(칸)을 차지하는 쪽. 보통 한 사람이고, 팀이나 다 같이일 수도 있다. */
export interface Unit {
  id: string;
  name: string;
  players: string[];
}

/** 한 쪽이 적은 값을 읽는 방법 */
export interface Look {
  /** 숫자로 읽기. 식이면 답, 여러 개면 합, 고른 것이면 개수, 켰으면 1 */
  n: (id: string) => number;
  on: (id: string) => boolean;
  /** choice에서 고른 것 */
  pick: (id: string) => string;
  /** people, order, picks에서 고른 것들 */
  list: (id: string) => string[];
  part: (id: string, key: string) => number;
  /** 식에 적은 수들. 곱하기는 [앞, 뒤] */
  pairs: (id: string) => [number, number][];
  filled: (id: string) => boolean;
}

export interface View {
  /** 사람 수 */
  count: number;
  has: (option: string) => boolean;
  units: Unit[];
  shared: Look;
  of: (unit: string) => Look;
  /** 라운드마다의 모습과 마지막 계산 장 */
  rounds: View[];
  main: View;
  /** 지금까지의 총점 */
  total: (unit: string) => number;
  /** 사람 id나 팀 id의 이름 */
  name: (id: string) => string;
}

export interface Choice {
  id: string;
  label: string;
  points?: number;
  /** 한 사람만 고를 수 있는 것 */
  only?: boolean;
  /** 이 조건일 때만 나온다 */
  when?: (view: View) => boolean;
}

/**
 * 적는 칸 하나.
 * - number: 숫자판으로 적는 수. 이어서 더할 수 있다 / count: 작은 개수(더하기 빼기 버튼)
 * - toggle: 켜고 끄기 / choice: 하나 고르기 / picks: 여러 개 고르기 / parts: 종류마다 개수
 * - people: 사람 고르기 / order: 사람을 순서대로 누르기 / auto: 적지 않고 계산만 해서 보여 주기
 */
export interface Field {
  id: string;
  label: string;
  kind: "number" | "count" | "toggle" | "choice" | "picks" | "parts" | "people" | "order" | "auto";
  /** 모두에게 한 번만 묻는다 */
  shared?: boolean;
  hint?: string;
  /** 점수표 기준이 되는 룰북 쪽수 */
  page?: number | string;
  /** 1개당 몇 점인지, 또는 계산하는 법. null이면 점수에 넣지 않고 보기만 한다. */
  points?: number | null | ((me: Look, view: View, id: string) => number);
  /** 수 뒤에 붙는 말: "개", "장" */
  unit?: string;
  min?: number;
  max?: number | ((view: View) => number);
  /** 빼기를 쓸 수 있는지, 곱하기를 쓸 수 있는지 */
  minus?: boolean;
  times?: boolean;
  /** toggle: 한 사람만 켤 수 있다 */
  only?: boolean;
  choices?: Choice[];
  parts?: { id: string; label: string; max?: number }[];
  /** people: 나를 빼고 고른다 / 이 가운데서만 고른다 */
  others?: boolean;
  among?: (view: View) => string[];
  when?: (view: View) => boolean;
}

export interface Notice {
  text: string;
  /** 고쳐야 다음으로 넘어갈 수 있다. "todo"는 틀린 게 아니라 아직 안 적은 것 */
  stop?: boolean | "todo";
}

/** 점수표 한 장에 무엇이 있는지 */
export interface Section {
  fields: Field[];
  /** rows: 사람 줄에서 바로 누른다. 안 적으면 표와 입력판 */
  layout?: "rows";
  /** rows에서 사람이 일곱 명부터 두 줄로 나란히 세울 수 있을 만큼 짧은 줄 */
  short?: boolean;
  /** 줄마다 하나씩 있는 공용 칸(예: 호텔 체인의 크기) */
  common?: { label: string; page?: number | string; hint?: string; max?: number };
  check?: (view: View) => Notice | null;
}

export interface TieStep {
  /** "남은 돈이 많은 쪽"처럼 끝나는 말 */
  text: string;
  /** 이미 적은 값으로 알 수 있으면. 큰 쪽이 이긴다. 없으면 동점일 때만 물어본다. */
  by?: (me: Look, view: View, id: string) => number;
}

export interface Outcome {
  log: Log;
  /** 화면 아래에 미리 보여 주는 말 */
  say: string;
  details?: ResultDetail[];
}

/** 다 같이 한 칸 / 두 팀이 한 칸씩 */
export type Units = "together" | { teams: [string, string] };

export interface SheetGame extends Partial<Section> {
  version?: number;
  rulebook: string;
  options?: GameOption[];
  /** 초기 세팅 (게임 폴더의 setup.ts) */
  setup?: GameModule["setup"];
  setupOptions?: GameOption[];
  setupRulebook?: string;
  /** 헷갈리는 룰 (게임 폴더의 faq.ts) */
  faq?: GameModule["faq"];
  /** 점수표의 한 칸이 한 사람이 아니라 다 같이 / 두 팀일 때 */
  units?: Units | ((count: number) => Units | undefined);
  /** 이 인원부터는 앉은 차례대로 둘씩 한 팀 */
  pairsFrom?: number;
  rounds?: Section & {
    /** 정해진 라운드 수. 없으면 원하는 만큼 */
    count?: number;
    name?: string;
    /** 끝나는 조건이 됐으면 그 까닭 */
    over?: (view: View) => string | null;
  };
  /** 라운드가 끝난 뒤 적는 장의 이름 */
  mainName?: string;
  tie?: TieStep[];
  /** 점수가 아니라 승패로 끝나는 게임. 아직 모르면 null */
  outcome?: (view: View) => Outcome | null;
  /** 결과를 아직 모를 때 아래에 적는 말 */
  waiting?: string;
  /** 처음부터 적혀 있는 값(시작할 때 받는 돈이나 주사위) */
  begin?: (context: PlayContext) => Part;
  /** 값이 바뀔 때마다 덧붙일 일 */
  after?: (state: State, context: PlayContext) => State;
  /** 인원에 따라 켤 수 없는 옵션을 저절로 켠다 */
  forced?: (count: number) => string[];
}
