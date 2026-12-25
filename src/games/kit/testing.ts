import type { GameModule, PlayContext } from "../types";
import type { SheetGame, State, Values } from "./define";
import { ranking, viewOf } from "./score";

/** 테스트에서 적는 한 장. shared 말고는 모두 사람(팀) 이름 */
export type Page = { shared?: Values } & Record<string, Values | undefined>;

export const NAMES = ["가영", "나영", "다영", "라영", "마영", "바영", "사영", "아영", "자영", "차영", "카영", "타영"];

/** 사람 수만큼 앉혀 놓고 점수표를 채워 결과를 본다. 이름이 곧 id다. */
export function play(module: GameModule<State> & { sheet: SheetGame }, count: number, given: { options?: string[]; main?: Page; rounds?: Page[]; teams?: Record<string, number>; tie?: string | null } = {}) {
  const context: PlayContext = { players: NAMES.slice(0, count).map((name) => ({ id: name, name })), options: given.options ?? [] };
  const begun = module.start(context);
  const part = ({ shared = {}, ...cells }: Page) => ({ shared, cells: cells as Record<string, Values> });
  let state: State = {
    ...begun,
    ...(given.main && { main: part(given.main) }),
    ...(given.rounds && { rounds: given.rounds.map(part) }),
    ...(given.teams && { teams: { ...begun.teams, ...given.teams } }),
  };
  if (module.sheet.after) state = module.sheet.after(state, context);
  const ask = ranking(module.sheet, state, viewOf(module.sheet, state, context)).ask;
  if (given.tie !== undefined && ask) state = { ...state, tie: { among: ask.among, pick: given.tie } };
  const summary = module.summarize(state, context);
  return {
    totals: Object.fromEntries(summary.standings.map((one) => [one.playerId, one.total])),
    winners: summary.standings.filter((one) => one.rank === 1).map((one) => one.playerId),
    ranks: Object.fromEntries(summary.standings.map((one) => [one.playerId, one.rank])),
    ask: ask?.text,
    note: summary.tieNote,
    breakdown: summary.breakdown,
    outcome: module.outcome?.(state, context) ?? null,
    state, context,
    view: viewOf(module.sheet, state, context),
  };
}
