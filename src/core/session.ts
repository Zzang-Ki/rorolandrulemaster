import type { Log } from "./log";
import type { GameModule, PlayContext, Player, ResultDetail, Summary } from "../games/types";

/** 진행 중인 게임. 입력할 때마다 통째로 저장한다. */
export interface Session {
  id: string;
  gameId: string;
  gameName: string;
  moduleVersion: number;
  startedAt: string;
  updatedAt: string;
  players: Player[];
  options: string[];
  state: unknown;
  /** 되돌리기용. 뒤가 가장 최근 */
  past: unknown[];
}

/** 끝난 게임. 순위와 항목별 점수를 글자 그대로 담아 두어, 게임 화면이 나중에 바뀌어도 옛 기록이 그대로 보인다. */
export interface PlayRecord {
  id: string;
  gameId: string;
  gameName: string;
  /** score: 전용 점수판으로 끝낸 게임 / log: 한 판 적기로 직접 적은 것 / played: 날짜만(0.2 버전까지) */
  kind: "score" | "log" | "played";
  playedAt: string;
  updatedAt: string;
  players: Player[];
  options: string[];
  summary?: Summary;
  log?: Log;
  /** 점수 없이 끝나는 게임에서 결과와 함께 보여 줄 것 */
  details?: ResultDetail[];
  moduleVersion?: number;
  state?: unknown;
}

export const UNDO_LIMIT = 100;

export function startSession(
  module: GameModule,
  game: { id: string; name: string },
  context: PlayContext,
  now: string,
  id: string,
): Session {
  return {
    id,
    gameId: game.id,
    gameName: game.name,
    moduleVersion: module.version,
    startedAt: now,
    updatedAt: now,
    players: context.players,
    options: context.options,
    state: module.start(context),
    past: [],
  };
}

/** typing이면 되돌리기에 새 칸을 쌓지 않고 앞에 하던 것에 이어 붙인다 */
export function change(session: Session, state: unknown, now: string, typing = false): Session {
  if (typing) return { ...session, state, updatedAt: now };
  return { ...session, state, past: [...session.past, session.state].slice(-UNDO_LIMIT), updatedAt: now };
}

export function undo(session: Session, now: string): Session {
  if (!session.past.length) return session;
  return { ...session, state: session.past.at(-1), past: session.past.slice(0, -1), updatedAt: now };
}

/** 앱을 업데이트한 뒤에 예전 버전으로 시작한 게임을 이어 할 때 */
export function upgrade(session: Session, module: GameModule): Session {
  if (session.moduleVersion === module.version) return session;
  if (!module.migrate || session.moduleVersion > module.version) {
    throw new Error("이 게임은 지금 버전에서 이어 할 수 없어요.");
  }
  const { migrate } = module;
  return {
    ...session,
    moduleVersion: module.version,
    state: migrate(session.state, session.moduleVersion),
    past: session.past.map((state) => migrate(state, session.moduleVersion)),
  };
}

export function finish(session: Session, module: GameModule, now: string): PlayRecord {
  const context = { players: session.players, options: session.options };
  const outcome = module.outcome?.(session.state, context);
  return {
    id: session.id,
    gameId: session.gameId,
    gameName: session.gameName,
    kind: "score",
    playedAt: session.startedAt,
    updatedAt: now,
    players: session.players,
    options: session.options,
    ...(outcome ? outcome : { summary: module.summarize(session.state, context) }),
    moduleVersion: session.moduleVersion,
    state: session.state,
  };
}

export function lastPlayedMap(records: PlayRecord[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const record of records) {
    const before = map.get(record.gameId);
    if (!before || before < record.playedAt) map.set(record.gameId, record.playedAt);
  }
  return map;
}
