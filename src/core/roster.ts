import type { Player } from "../games/types";
import type { Db } from "./db";
import type { PlayRecord } from "./session";

/** 한 게임에서 고를 수 있는 이름들. 게임마다 따로 있고, 다른 게임에는 나오지 않는다. */
export interface Roster {
  gameId: string;
  people: Player[];
  updatedAt: string;
}

/** 아직 이름표가 없는 게임(0.6까지 하던 게임)은 그 게임의 전적에 있는 사람들로 시작한다. records는 최근 것이 앞. */
export function peopleOf(gameId: string, rosters: Roster[], records: PlayRecord[]): Player[] {
  const saved = rosters.find((one) => one.gameId === gameId);
  if (saved) return saved.people;
  const people: Player[] = [];
  for (const { id, name } of records.filter((record) => record.gameId === gameId).flatMap((record) => record.players)) {
    if (!people.some((one) => one.id === id || one.name === name)) people.push({ id, name });
  }
  return people;
}

/** first는 저장된 이름표가 없을 때 바탕이 되는 목록 */
export async function changeRoster(db: Db, gameId: string, first: Player[], change: (people: Player[]) => Player[], now: string) {
  const tx = db.transaction("rosters", "readwrite");
  const people = change((await tx.store.get(gameId))?.people ?? first);
  await tx.store.put({ gameId, people: people.map(({ id, name }) => ({ id, name })), updatedAt: now });
  await tx.done;
}

/** 이번에 한 사람들을 앞으로 옮긴다. 자주 하는 사람을 찾기 쉽다. */
export const playedNow = (seats: Player[]) => (people: Player[]) => [...seats, ...people.filter((one) => !seats.some((seat) => seat.id === one.id))];

/** 역할처럼 글로 남긴 결과("보안관 가영 / 무법자 나영") 속의 이름도 바꾼다 */
const inText = (text: string, before: string, after: string) => text.split(/(, | )/).map((part) => (part === before ? after : part)).join("");

/** 이름을 고치면 그 게임의 지난 전적에서도 함께 바뀐다 */
export async function renamePerson(db: Db, gameId: string, first: Player[], id: string, name: string, now: string) {
  const tx = db.transaction(["rosters", "records"], "readwrite");
  const renamed = (people: Player[]) => people.map((one) => (one.id === id ? { ...one, name } : one));
  const rosters = tx.objectStore("rosters");
  await rosters.put({ gameId, people: renamed((await rosters.get(gameId))?.people ?? first), updatedAt: now });
  const records = tx.objectStore("records");
  for (const record of await records.index("gameId").getAll(gameId)) {
    const before = record.players.find((one) => one.id === id)?.name;
    if (before === undefined || before === name) continue;
    const details = record.details?.map((one) => ({ ...one, text: inText(one.text, before, name) }));
    await records.put({ ...record, players: renamed(record.players), ...(details && { details }), updatedAt: now });
  }
  await tx.done;
}
