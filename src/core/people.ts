import type { Player } from "../games/types";
import type { Db } from "./db";
import type { PlayRecord, Session } from "./session";

/**
 * 모든 게임이 함께 쓰는 이름표의 한 사람. 같은 이름이면 같은 사람이다.
 * 기록 속의 id는 게임마다 다를 수 있어서(0.14까지 이름이 게임마다 따로 있었다) 사람은 늘 이름으로 잇는다.
 */
export interface Person extends Player {
  updatedAt: string;
}

/** 0.14까지 게임마다 따로 있던 이름표 */
export interface Roster {
  gameId: string;
  people: Player[];
  updatedAt: string;
}

/** 게임마다 따로 있던 이름표를 하나로 모은다. 이름표가 없는 게임은 그 게임의 기록과 하던 판에서 찾고, 이름표에서 뺀 사람은 되살리지 않는다. */
export function gatherPeople(rosters: Roster[], records: PlayRecord[], sessions: Session[]): Person[] {
  const listed = new Set(rosters.map((one) => one.gameId));
  // 앱이 열릴 때 돌아가므로, 빠진 칸이 있는 기록이 하나 있어도 멈추지 않게 한다
  const list = (people: Player[] = [], updatedAt = new Date(0).toISOString()) => ({ people, updatedAt });
  const lists = [
    ...rosters.map((one) => list(one.people, one.updatedAt)),
    ...[...records, ...sessions].filter((one) => !listed.has(one.gameId)).map((one) => list(one.players, one.updatedAt)),
  ].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const found = new Map<string, Person>();
  for (const { people, updatedAt } of lists) {
    for (const { id, name } of people) if (name && !found.has(name)) found.set(name, { id, name, updatedAt });
  }
  return [...found.values()];
}

/** 이번에 한 사람이 이름표에 없으면 넣는다 */
export async function keepPeople(db: Db, players: Player[], now: string) {
  const tx = db.transaction("people", "readwrite");
  for (const { id, name } of players) if (!(await tx.store.get(name))) await tx.store.put({ id, name, updatedAt: now });
  await tx.done;
}

/** 이 게임을 최근에 한 사람, 다른 게임을 최근에 한 사람, 아직 한 판도 안 한 사람 순서. records는 최근 것이 앞. */
export function inOrder(people: Person[], records: PlayRecord[], gameId: string): Person[] {
  const order = new Map<string, number>();
  for (const record of [...records.filter((one) => one.gameId === gameId), ...records]) {
    for (const { name } of record.players) if (!order.has(name)) order.set(name, order.size);
  }
  const at = (one: Person) => order.get(one.name) ?? Infinity;
  return [...people].sort((a, b) => (at(a) === at(b) ? a.updatedAt.localeCompare(b.updatedAt) : at(a) - at(b)));
}

interface Seated {
  players: Player[];
}
const seated = (one: Seated, name: string) => one.players.some((player) => player.name === name);

/** 이미 쓰는 이름인지. 이름표에서 뺐어도 기록에 있으면 쓰는 이름이다. together면 한 판에 같이 있었으니 다른 사람이다. */
export function nameInUse(name: string, other: string, people: Player[], games: Seated[]): "free" | "same" | "together" {
  if (games.some((one) => seated(one, name) && seated(one, other))) return "together";
  return people.some((one) => one.name === name) || games.some((one) => seated(one, name)) ? "same" : "free";
}

/** 역할처럼 글로 남긴 결과("보안관 가영 / 무법자 나영") 속의 이름도 바꾼다 */
const inText = (text: string, before: string, after: string) => text.split(/(, | )/).map((part) => (part === before ? after : part)).join("");

export const renamed = (players: Player[], before: string, after: string) => players.map((one) => (one.name === before ? { ...one, name: after } : one));

/**
 * 이름을 고치면 모든 게임의 기록과 하던 판에서도 함께 바뀐다. 이미 있는 이름으로 고치면 두 사람이 한 사람으로 합쳐진다.
 * 고치기 전으로 돌리는 함수를 돌려준다.
 */
export async function renamePerson(db: Db, before: string, after: string, now: string): Promise<(db: Db) => Promise<void>> {
  const tx = db.transaction(["people", "records", "sessions"], "readwrite");
  const [people, records, sessions] = [tx.objectStore("people"), tx.objectStore("records"), tx.objectStore("sessions")];
  const [mine, already] = [await people.get(before), await people.get(after)];
  const oldRecords = (await records.getAll()).filter((one) => seated(one, before));
  const oldSessions = (await sessions.getAll()).filter((one) => seated(one, before));
  if (mine) {
    await people.delete(before);
    if (!already) await people.put({ ...mine, name: after });
  }
  for (const record of oldRecords) {
    const details = record.details?.map((one) => ({ ...one, text: inText(one.text, before, after) }));
    await records.put({ ...record, players: renamed(record.players, before, after), ...(details && { details }), updatedAt: now });
  }
  for (const session of oldSessions) await sessions.put({ ...session, players: renamed(session.players, before, after), updatedAt: now });
  await tx.done;

  return async (database) => {
    const back = database.transaction(["people", "records", "sessions"], "readwrite");
    if (!already) await back.objectStore("people").delete(after);
    if (mine) await back.objectStore("people").put(mine);
    // 그 사이에 지웠거나 끝낸 판은 되살리지 않는다
    for (const one of oldRecords) if (await back.objectStore("records").get(one.id)) await back.objectStore("records").put(one);
    for (const one of oldSessions) if (await back.objectStore("sessions").get(one.id)) await back.objectStore("sessions").put(one);
    await back.done;
  };
}
