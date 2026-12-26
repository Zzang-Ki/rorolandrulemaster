import type { Db } from "./db";
import { gameOfFile, idOfFile, titleOfFile, type StoredRulebook } from "./rulebooks";

/**
 * 규칙서 보관함: 비밀번호가 걸린 다른 주소에 있는 한글 규칙서. 어느 기기에서든 같은 것이 열린다.
 * 보관함에서 비밀번호를 넣으면 이 앱 주소 뒤에 #store=<보관함>&key=<열쇠>를 붙여 돌려보낸다.
 * 이 저장소는 공개라서 비밀번호, 열쇠, 규칙서를 여기에 적지 않는다.
 */

/** 보관함 주소. 주인이 설정에 넣어 달라고 했다. 계정 이름이 들어 있어서 글자 그대로는 적지 않는다(검색에 걸리지 않게 할 뿐, 비밀은 아니다) */
export const SHELF_URL = atob("aHR0cHM6Ly9ydWxtYS1ib29rcy5pYW1ybGducy53b3JrZXJzLmRldi8=");

export interface Shelf {
  host: string;
  key: string;
}

const SAVED = "rulma.shelf";
const HOST = /^[a-z0-9-]+(\.[a-z0-9-]+)*\.workers\.dev$/;
const KEY = /^[0-9a-f]{64}$/;
const valid = (host: unknown, key: unknown): host is string => typeof host === "string" && HOST.test(host) && typeof key === "string" && KEY.test(key);

/** 보관함이 돌려보낸 주소에서 연결을 꺼낸다 */
export function shelfInHash(hash: string): Shelf | null {
  if (!hash.startsWith("#store=")) return null;
  const params = new URLSearchParams(hash.slice(1));
  const [host, key] = [params.get("store"), params.get("key")];
  return valid(host, key) ? { host, key: key! } : null;
}

export function savedShelf(): Shelf | null {
  try {
    const { host, key } = JSON.parse(localStorage.getItem(SAVED) ?? "{}") as Partial<Shelf>;
    return valid(host, key) ? { host, key: key! } : null;
  } catch {
    return null;
  }
}
export const saveShelf = (shelf: Shelf) => localStorage.setItem(SAVED, JSON.stringify(shelf));

/** 비밀번호가 바뀌어서 열쇠를 다시 받아야 한다 */
export class ShelfLocked extends Error {}

async function ask(shelf: Shelf, path: string): Promise<Response> {
  const answer = await fetch(`https://${shelf.host}/${path}`, { headers: { authorization: `Bearer ${shelf.key}` }, cache: "no-store" });
  if (answer.status === 401) throw new ShelfLocked("열쇠가 맞지 않는다");
  if (!answer.ok) throw new Error(`보관함 응답 ${answer.status}`);
  return answer;
}

interface ShelfBook {
  name: string;
  size: number;
  hash: string;
  parts: string[];
}

/**
 * 보관함의 목록을 이 기기의 규칙서 목록에 맞춘다. PDF는 받지 않고, 처음 펼칠 때 받는다.
 * 예전에 이 기기에 직접 넣은 것도 이름이 같으면 보관함 것으로 바꾼다. 크기가 같으면 넣어 둔 파일을 그대로 쓴다.
 */
export async function syncShelf(db: Db, shelf: Shelf, games: { id: string; name: string }[], now: string): Promise<void> {
  const { books } = (await (await ask(shelf, "list.json")).json()) as { books: ShelfBook[] };
  const tx = db.transaction(["rulebooks", "rulebookFiles"], "readwrite");
  const [list, files] = [tx.objectStore("rulebooks"), tx.objectStore("rulebookFiles")];
  const gone = new Set((await list.getAll()).filter((book) => book.shelf).map((book) => book.id));
  for (const { name, size, hash, parts } of books) {
    const id = idOfFile(name);
    gone.delete(id);
    const before = await list.get(id);
    const game = gameOfFile(name, games);
    // 내용이 바뀐 규칙서는 다음에 펼칠 때 새로 받는다
    if (before && (before.shelf ? before.shelf.hash !== hash : before.size !== size)) await files.delete(id);
    await list.put({ id, gameId: game?.id ?? "", fileName: name, ...titleOfFile(name, game), size, addedAt: before?.addedAt ?? now, shelf: { hash, parts } });
  }
  for (const id of gone) {
    await list.delete(id);
    await files.delete(id);
  }
  await tx.done;
}

/** 규칙서 하나를 받아 기기에 남긴다. 다음부터는 인터넷 없이도 열린다. */
export async function fetchBook(db: Db, shelf: Shelf, book: StoredRulebook, onProgress: (percent: number) => void = () => {}): Promise<ArrayBuffer> {
  const bytes = new Uint8Array(book.size);
  let at = 0;
  for (const part of book.shelf!.parts) {
    const reader = (await ask(shelf, part)).body!.getReader();
    for (let next = await reader.read(); !next.done; next = await reader.read()) {
      bytes.set(next.value, at); // 적힌 크기보다 길면 여기서 멈춘다
      at += next.value.length;
      onProgress(Math.floor((at / book.size) * 100));
    }
  }
  if (at !== book.size) throw new Error("규칙서를 끝까지 받지 못했다");
  try {
    await db.put("rulebookFiles", { id: book.id, bytes: bytes.buffer });
  } catch (error) {
    console.error(error); // 자리가 없으면 남기지 못해도 지금 보여 주기는 한다
  }
  return bytes.buffer;
}
