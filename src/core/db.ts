import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import { editFromFiveLevels, type CustomGame, type GameEdit } from "./library";
import { gatherPeople, type Person, type Roster } from "./people";
import type { StoredRulebook } from "./rulebooks";
import type { PlayRecord, Session } from "./session";

export interface SavedPlayer {
  id: string;
  name: string;
  color?: string;
  updatedAt: string;
}

/** 직접 찍거나 고른 게임 사진. 이 기기와 내보낸 파일에만 있다. */
export interface Photo {
  gameId: string;
  /** data:image/... */
  data: string;
  updatedAt: string;
}

interface Schema extends DBSchema {
  records: { key: string; value: PlayRecord; indexes: { gameId: string; playedAt: string } };
  sessions: { key: string; value: Session };
  edits: { key: string; value: GameEdit };
  customGames: { key: string; value: CustomGame };
  /** 0.6까지 모든 게임이 함께 쓰던 이름표. 이제 읽지도 쓰지도 않는다 */
  players: { key: string; value: SavedPlayer };
  /** 0.14까지 게임마다 따로 있던 이름표. 이제 읽지도 쓰지도 않는다 */
  rosters: { key: string; value: Roster };
  /** 모든 게임이 함께 쓰는 이름표. 이름이 열쇠다 */
  people: { key: string; value: Person };
  photos: { key: string; value: Photo };
  /** 이 기기에 넣어 둔 규칙서의 목록과 PDF. 무거워서 "기록 옮기기" 파일에는 넣지 않는다 */
  rulebooks: { key: string; value: StoredRulebook };
  rulebookFiles: { key: string; value: { id: string; bytes: ArrayBuffer } };
}
export type Db = IDBPDatabase<Schema>;

// 저장 칸을 바꿀 때는 숫자를 올리고 아래에 if (oldVersion < N)을 덧붙인다. 이미 있는 줄은 고치지 않는다.
const VERSION = 6;

export function openDb(name = "rulma"): Promise<Db> {
  return openDB<Schema>(name, VERSION, {
    async upgrade(db, oldVersion, _newVersion, tx) {
      if (oldVersion < 1) {
        const records = db.createObjectStore("records", { keyPath: "id" });
        records.createIndex("gameId", "gameId");
        records.createIndex("playedAt", "playedAt");
        db.createObjectStore("sessions", { keyPath: "id" });
        db.createObjectStore("edits", { keyPath: "gameId" });
        db.createObjectStore("customGames", { keyPath: "id" });
        db.createObjectStore("players", { keyPath: "id" });
      }
      // 2: 난이도가 다섯 단계에서 여섯 단계로 바뀌었다
      if (oldVersion === 1) {
        const edits = tx.objectStore("edits");
        for (const edit of await edits.getAll()) await edits.put(editFromFiveLevels(edit));
      }
      // 3: 게임 사진
      if (oldVersion < 3) db.createObjectStore("photos", { keyPath: "gameId" });
      // 4: 규칙서
      if (oldVersion < 4) {
        db.createObjectStore("rulebooks", { keyPath: "id" });
        db.createObjectStore("rulebookFiles", { keyPath: "id" });
      }
      // 5: 게임마다 따로 있는 이름표
      if (oldVersion < 5) db.createObjectStore("rosters", { keyPath: "gameId" });
      // 6: 이름표를 다시 하나로 모은다. 기록과 옛 이름표는 건드리지 않는다
      if (oldVersion < 6) {
        const people = db.createObjectStore("people", { keyPath: "name" });
        const [rosters, records, sessions] = [await tx.objectStore("rosters").getAll(), await tx.objectStore("records").getAll(), await tx.objectStore("sessions").getAll()];
        for (const person of gatherPeople(rosters, records, sessions)) await people.put(person);
      }
    },
    // 다른 창에서 새 버전이 열리면 자리를 비켜 준다. 안 그러면 그 창이 끝없이 기다린다.
    blocking: (_now, _next, event) => (event.target as IDBDatabase).close(),
  });
}

let shared: Promise<Db> | undefined;
export function db(): Promise<Db> {
  shared ??= openDb().catch((error) => {
    shared = undefined;
    throw error;
  });
  return shared;
}

/** 기기 용량이 모자랄 때 크롬이 룰마 기록을 먼저 지우지 않도록 부탁한다. */
export async function keepStorage(): Promise<boolean> {
  try {
    return (await navigator.storage?.persisted?.()) || (await navigator.storage?.persist?.()) || false;
  } catch {
    return false;
  }
}

export const newId = () => crypto.randomUUID();
