import { editFromFiveLevels, type CustomGame, type GameEdit } from "./library";
import type { Db, Photo } from "./db";
import type { Roster } from "./roster";
import type { PlayRecord, Session } from "./session";

export interface Backup {
  app: "rulma";
  format: 4;
  exportedAt: string;
  records: PlayRecord[];
  sessions: Session[];
  edits: GameEdit[];
  customGames: CustomGame[];
  rosters: Roster[];
  photos: Photo[];
}

const STORES = ["records", "sessions", "edits", "customGames", "rosters", "photos"] as const;
type StoreName = (typeof STORES)[number];
const KEY: Record<StoreName, string> = { records: "id", sessions: "id", edits: "gameId", customGames: "id", rosters: "gameId", photos: "gameId" };

export class BackupError extends Error {}

export async function exportBackup(db: Db, now: string): Promise<Backup> {
  const tx = db.transaction(STORES, "readonly");
  const [records, sessions, edits, customGames, rosters, photos] = await Promise.all([
    tx.objectStore("records").getAll(),
    tx.objectStore("sessions").getAll(),
    tx.objectStore("edits").getAll(),
    tx.objectStore("customGames").getAll(),
    tx.objectStore("rosters").getAll(),
    tx.objectStore("photos").getAll(),
  ]);
  return { app: "rulma", format: 4, exportedAt: now, records, sessions, edits, customGames, rosters, photos };
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isDate = (value: unknown) => typeof value === "string" && !Number.isNaN(Date.parse(value));

function validRow(store: StoreName, row: unknown): boolean {
  if (!isObject(row) || typeof row[KEY[store]] !== "string" || !row[KEY[store]] || !isDate(row.updatedAt)) return false;
  const hasPlayers = (players = row.players) =>
    Array.isArray(players) &&
    players.every((p) => isObject(p) && typeof p.id === "string" && typeof p.name === "string");
  const text = (...keys: string[]) => keys.every((key) => typeof row[key] === "string");
  switch (store) {
    case "records":
      return text("gameId", "gameName", "kind") && isDate(row.playedAt) && hasPlayers() && Array.isArray(row.options) &&
        (row.summary === undefined || (isObject(row.summary) && Array.isArray(row.summary.standings) && Array.isArray(row.summary.breakdown))) &&
        (row.log === undefined || (isObject(row.log) && typeof row.log.type === "string"));
    case "sessions":
      return text("gameId", "gameName") && isDate(row.startedAt) && hasPlayers() && Array.isArray(row.past) &&
        Array.isArray(row.options) && typeof row.moduleVersion === "number";
    case "customGames":
      return text("name");
    case "rosters":
      return hasPlayers(row.people);
    case "photos":
      return text("data") && (row.data as string).startsWith("data:image/");
    case "edits":
      return true;
  }
}

/** 파일이 룰마 기록이 맞는지, 망가진 줄이 없는지 먼저 본다. 하나라도 이상하면 아무것도 바꾸지 않는다. */
export function parseBackup(text: string): Backup {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new BackupError("룰마 기록 파일이 아니에요.");
  }
  if (!isObject(data) || data.app !== "rulma") throw new BackupError("룰마 기록 파일이 아니에요.");
  if (typeof data.format !== "number" || data.format > 4) {
    throw new BackupError("더 새로운 룰마에서 만든 파일이에요. 앱을 새 버전으로 바꾼 뒤 다시 불러와 주세요.");
  }
  if (data.format < 3) data.photos = []; // 사진은 format 3부터 있다
  if (data.format < 4) data.rosters = []; // 그 전에는 모든 게임이 이름을 함께 썼다. 게임별 이름은 기록에서 찾는다
  for (const store of STORES) {
    const rows = data[store];
    if (!Array.isArray(rows) || !rows.every((row) => validRow(store, row))) {
      throw new BackupError("파일이 망가져 있어서 불러오지 않았어요. 지금 기록은 그대로예요.");
    }
  }
  const backup = data as unknown as Backup;
  // format 1은 난이도가 다섯 단계였다
  if (data.format === 1) backup.edits = backup.edits.map(editFromFiveLevels);
  const { records, sessions, edits, customGames, rosters, photos, exportedAt } = backup;
  return { app: "rulma", format: 4, exportedAt, records, sessions, edits, customGames, rosters, photos };
}

export interface ImportResult {
  added: number;
  updated: number;
  kept: number;
}

/**
 * 합치기만 한다. 이 기기에만 있는 기록은 지우지 않고, 같은 기록이 양쪽에 있으면 더 나중에 고친 쪽을 남긴다.
 * 이미 끝난 기록이 있는 게임은 "진행 중"으로 되살리지 않는다.
 */
export async function importBackup(db: Db, backup: Backup): Promise<ImportResult> {
  const result: ImportResult = { added: 0, updated: 0, kept: 0 };
  const tx = db.transaction(STORES, "readwrite");
  const recordIds = new Set([...(await tx.objectStore("records").getAllKeys()), ...backup.records.map((r) => r.id)]);
  for (const name of STORES) {
    const store = tx.objectStore(name);
    for (const row of backup[name] as unknown as (Record<string, unknown> & { updatedAt: string })[]) {
      const key = row[KEY[name]] as string;
      if (name === "sessions" && recordIds.has(key)) {
        result.kept++;
        continue;
      }
      const mine = (await store.get(key)) as { updatedAt: string } | undefined;
      if (mine && mine.updatedAt >= row.updatedAt) {
        result.kept++;
        continue;
      }
      await store.put(row as never);
      if (mine) result.updated++;
      else result.added++;
    }
  }
  for (const record of backup.records) await tx.objectStore("sessions").delete(record.id);
  await tx.done;
  return result;
}
