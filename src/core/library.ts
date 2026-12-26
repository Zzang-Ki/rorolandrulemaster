import type { Difficulty, GameInfo, Genre, PlayerRange, PlayTime } from "../games/types";

/** 앱에서 고친 값. 원본(info.ts)은 그대로 두고 위에 덮어 쓴다. */
export interface GameEdit {
  gameId: string;
  players?: PlayerRange;
  time?: PlayTime;
  bestPlayers?: number[];
  difficulty?: Difficulty;
  genres?: Genre[];
  updatedAt: string;
}

/** 앱에서 직접 등록한 게임 */
export interface CustomGame {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

/** 화면에서 쓰는 게임 한 개 */
export interface Game extends GameInfo {
  ready: boolean;
  custom: boolean;
}

/** 난이도가 다섯 단계였을 때 직접 고쳐 둔 값을 여섯 단계로 옮긴다. 붙어 있던 말(쉬움, 어려움…)이 그대로 이어지는 쪽으로. */
const FROM_FIVE: Record<number, Difficulty> = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6 };
export function editFromFiveLevels(edit: GameEdit): GameEdit {
  const difficulty = edit.difficulty && FROM_FIVE[edit.difficulty];
  return difficulty ? { ...edit, difficulty } : edit;
}

export function applyEdit(info: GameInfo, edit?: GameEdit): GameInfo {
  if (!edit) return info;
  return {
    ...info,
    players: edit.players ?? info.players,
    playersSource: edit.players ? { from: "box" } : info.playersSource,
    time: edit.time ?? info.time,
    timeSource: edit.time ? { from: "box" } : info.timeSource,
    bestPlayers: edit.bestPlayers ?? info.bestPlayers,
    difficulty: edit.difficulty ?? info.difficulty,
    difficultyEstimated: edit.difficulty ? undefined : info.difficultyEstimated,
    genres: edit.genres ?? info.genres,
  };
}

export function buildLibrary(
  builtIn: GameInfo[],
  custom: CustomGame[],
  edits: GameEdit[],
  isReady: (id: string) => boolean,
): Game[] {
  const byId = new Map(edits.map((edit) => [edit.gameId, edit]));
  const added: GameInfo[] = custom.map((game) => ({
    id: game.id,
    name: game.name,
    players: null,
    playersSource: { from: "unchecked" },
    time: null,
    timeSource: { from: "unchecked" },
    bestPlayers: [],
    difficulty: null,
    genres: [],
    scoring: "result",
  }));
  return [
    ...builtIn.map((info) => ({ ...applyEdit(info, byId.get(info.id)), ready: isReady(info.id), custom: false })),
    ...added.map((info) => ({ ...applyEdit(info, byId.get(info.id)), ready: false, custom: true })),
  ].sort((a, b) => a.name.localeCompare(b.name, "ko"));
}

const squeeze = (text: string) => text.replaceAll(" ", "").toLowerCase();
/** 띄어쓰기와 대소문자를 가리지 않고 이름에서 찾는다. 빈 말이면 전부 */
export const findByName = <T extends { name: string }>(games: T[], words: string) => games.filter((game) => squeeze(game.name).includes(squeeze(words)));

export function canPlay(game: GameInfo, count: number): boolean {
  if (!game.players) return false;
  return count >= game.players.min && (game.players.max === null || count <= game.players.max);
}

/** 이 인원으로 할 때 가장 오래 걸리는 시간(분). 인원을 안 정했으면 최대 인원 기준 */
export function longestTime(game: GameInfo, count: number | null): number | null {
  if (!game.time) return null;
  if (!game.time.perPlayer) return game.time.max;
  return game.time.max * (count ?? game.players?.max ?? 1);
}

export function playersText(range: PlayerRange | null): string {
  if (!range) return "인원 모름";
  if (range.max === null) return `${range.min}명 이상`;
  return range.min === range.max ? `${range.min}명` : `${range.min}~${range.max}명`;
}

export function timeText(time: PlayTime | null): string {
  if (!time) return "시간 모름";
  const minutes = time.min === time.max ? `${time.max}분` : `${time.min}~${time.max}분`;
  return time.perPlayer ? `한 명당 ${minutes}` : minutes;
}

/** 목록 카드에 쓰는 짧은 표시: "4~8", "2+", "30'" */
export function shortPlayers(range: PlayerRange | null): string | null {
  if (!range) return null;
  if (range.max === null) return `${range.min}+`;
  return range.min === range.max ? `${range.min}` : `${range.min}~${range.max}`;
}
export function shortTime(time: PlayTime | null): string | null {
  if (!time) return null;
  return `${time.min === time.max ? time.max : `${time.min}~${time.max}`}'${time.perPlayer ? "/명" : ""}`;
}

export function needsCheck(game: GameInfo): boolean {
  return game.playersSource.from === "unchecked" || game.timeSource.from === "unchecked";
}
