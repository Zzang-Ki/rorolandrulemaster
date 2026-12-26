import type { Rulebook } from "../games/types";
import type { Db } from "./db";
import { readZip } from "./zip";

/** 이 기기에 넣어 둔 규칙서 하나. 파일 내용은 무거워서 다른 칸(rulebookFiles)에 따로 둔다. */
export interface StoredRulebook {
  /** 파일 이름에서 만든 열쇠. 같은 파일을 다시 넣으면 덮어쓴다 */
  id: string;
  /** 어느 게임인지 못 알아봤으면 빈 글자 */
  gameId: string;
  fileName: string;
  /** "규칙서", "용어 해설집"처럼 게임 이름을 뺀 나머지 */
  title: string;
  /** 게임의 기본 규칙서인지. 부록과 확장판은 뒤에 나온다 */
  main: boolean;
  size: number;
  addedAt: string;
  /** 보관함(shelf.ts)에 있는 규칙서. 내용은 처음 펼칠 때 받아서 rulebookFiles에 남긴다 */
  shelf?: { hash: string; parts: string[] };
}

interface Named {
  id: string;
  name: string;
}

const bare = (text: string) => text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const stemOf = (path: string) => path.normalize("NFC").split(/[\\/]/).pop()!.replace(/\.pdf$/i, "");
/** 파일 이름에서 만든 열쇠 */
export const idOfFile = (fileName: string) => bare(stemOf(fileName)) || fileName;
const RULE_WORD = /\s*(규칙서|룰북|설명서|rulebook|rules?)\s*$/i;
const LANGUAGE = /(한국어|한글|korean|kor|ko|kr)\s*[,판]?\s*/gi;

/** 폴더나 파일 이름에 외국어라고 적힌 규칙서. 영문은 지금처럼 주소로 열리니 기기에 넣지 않는다. */
export function isForeign(path: string): boolean {
  const text = path.normalize("NFC");
  if (/한국어|한글/.test(text.split(/[\\/]/).pop()!)) return false;
  return /영어|영문|다국어|english/i.test(text) || /(^|[_\-\s(.])(en|eng|uk|us)(?=[_\-\s).]|$)/i.test(text.replace(/\.pdf$/i, ""));
}

/** 파일 이름으로 어느 게임인지 찾는다. 확실하지 않으면 null */
export function gameOfFile(path: string, games: Named[]): Named | null {
  const file = bare(stemOf(path));
  const known = games.map((game) => ({ game, key: bare(game.name) })).filter(({ key }) => key);
  // "킹도미노 거인의 시대"는 "킹도미노"보다 긴 이름이 먼저다
  const starts = known.filter(({ key }) => file.startsWith(key)).sort((a, b) => b.key.length - a.key.length);
  if (starts[0]) return starts[0].game;
  const inside = known.filter(({ key }) => key.length >= 3 && file.includes(key)).sort((a, b) => b.key.length - a.key.length);
  if (inside[0]) return inside[0].game;
  // "카탄 규칙서"처럼 게임 이름을 줄여 적은 것. 딱 하나에만 들어맞을 때
  const short = bare(stemOf(path).replaceAll("_", " ").replace(/\([^)]*\)/g, "").trim().replace(RULE_WORD, ""));
  const longer = short.length >= 2 ? known.filter(({ key }) => key.includes(short)) : [];
  return longer.length === 1 ? longer[0].game : null;
}

/** 파일 이름에서 게임 이름을 떼어 낸 나머지. "아크_노바_용어_해설집" → "용어 해설집" */
export function titleOfFile(path: string, game: Named | null): { title: string; main: boolean } {
  const stem = stemOf(path).replaceAll("_", " ").trim();
  if (!game) return { title: stem, main: false };
  const notes = [...stem.matchAll(/\(([^)]*)\)/g)].map((match) => match[1].replace(LANGUAGE, "").trim()).filter(Boolean);
  let rest = stem.replace(/\([^)]*\)/g, "").trim();
  const key = bare(game.name);
  // 띄어쓰기와 부호가 달라도 글자만 맞춰 가며 이름만큼 건너뛴다
  if (bare(rest).startsWith(key)) {
    let seen = 0;
    let at = 0;
    while (seen < key.length) seen += bare(rest[at++]).length;
    rest = rest.slice(at);
  } else if (key.includes(bare(rest.replace(RULE_WORD, "")))) rest = "";
  rest = rest.replace(RULE_WORD, "").replace(/^[\s\-:!,.]+/, "").trim();
  const note = notes.length ? ` (${notes.join(", ")})` : "";
  return rest ? { title: `${rest}${note}`, main: false } : { title: `규칙서${note}`, main: true };
}

export const booksOf = (books: StoredRulebook[], gameId: string) =>
  books.filter((book) => book.gameId === gameId).sort((a, b) => Number(b.main) - Number(a.main) || a.title.localeCompare(b.title, "ko"));

export type RulebookChoice = { from: "device"; books: StoredRulebook[] } | { from: "link"; link: Rulebook } | null;

/**
 * "규칙서" 버튼이 여는 것. 한글이 있으면 언제나 한글이 먼저다.
 * 1. 이 기기에 넣었거나 보관함에 있는 한글 규칙서  2. 한글 규칙서 주소  3. 영문 규칙서 주소
 */
export function pickRulebook(gameId: string, books: StoredRulebook[], link: Rulebook | undefined): RulebookChoice {
  const mine = booksOf(books, gameId);
  if (mine.length) return { from: "device", books: mine };
  return link ? { from: "link", link } : null;
}

export interface AddResult {
  added: StoredRulebook[];
  /** 외국어라서 넣지 않은 파일 수 */
  foreign: number;
  /** PDF가 아니거나 망가져서 못 읽은 파일 */
  broken: string[];
  /** 기기에 자리가 없어서 멈췄는지 */
  full: boolean;
  stopped: boolean;
}

interface Source {
  path: string;
  read: () => Promise<ArrayBuffer>;
}

const isPdf = (bytes: ArrayBuffer) => new TextDecoder("latin1").decode(bytes.slice(0, 1024)).includes("%PDF-");
const hidden = (path: string) => path.split(/[\\/]/).some((part) => part.startsWith(".") || part === "__MACOSX");

/**
 * 고른 파일(PDF 여러 개나 ZIP)을 하나씩 넣는다. 한 개를 다 저장한 다음에 다음 것으로 넘어가므로 중간에 멈춰도 넣은 것은 남는다.
 * 규칙서 칸만 쓴다. 기록에는 손대지 않는다.
 */
export async function addRulebooks(
  db: Db,
  files: File[],
  games: Named[],
  now: string,
  onProgress: (done: number, all: number) => void = () => {},
  signal?: AbortSignal,
): Promise<AddResult> {
  const result: AddResult = { added: [], foreign: 0, broken: [], full: false, stopped: false };
  const sources: Source[] = [];
  for (const file of files) {
    if (/\.zip$/i.test(file.name)) {
      try {
        for (const entry of await readZip(file)) if (/\.pdf$/i.test(entry.path) && !hidden(entry.path)) sources.push(entry);
      } catch {
        result.broken.push(file.name);
      }
    } else if (/\.pdf$/i.test(file.name)) sources.push({ path: file.webkitRelativePath || file.name, read: () => file.arrayBuffer() });
    else if (!hidden(file.name)) result.broken.push(file.name);
  }
  const korean = sources.filter((source) => !isForeign(source.path));
  result.foreign = sources.length - korean.length;

  for (const [index, source] of korean.entries()) {
    if (signal?.aborted) {
      result.stopped = true;
      break;
    }
    onProgress(index, korean.length);
    const fileName = source.path.normalize("NFC").split(/[\\/]/).pop()!;
    let bytes: ArrayBuffer;
    try {
      bytes = await source.read();
      if (!isPdf(bytes)) throw new Error("PDF가 아니다");
    } catch {
      result.broken.push(fileName);
      continue;
    }
    const id = idOfFile(fileName);
    const before = await db.get("rulebooks", id);
    // 전에 직접 골라 준 게임은 다시 넣어도 그대로 둔다
    const game = gameOfFile(source.path, games) ?? games.find((one) => one.id === before?.gameId) ?? null;
    const book: StoredRulebook = { id, gameId: game?.id ?? "", fileName, ...titleOfFile(source.path, game), size: bytes.byteLength, addedAt: now };
    try {
      const tx = db.transaction(["rulebooks", "rulebookFiles"], "readwrite");
      await Promise.all([tx.objectStore("rulebooks").put(book), tx.objectStore("rulebookFiles").put({ id, bytes }), tx.done]);
    } catch (error) {
      console.error(error);
      result.full = true;
      break;
    }
    result.added.push(book);
  }
  return result;
}

/** 못 알아본 파일이 어느 게임인지 정해 준다 */
export async function assignRulebook(db: Db, id: string, game: Named): Promise<void> {
  const book = await db.get("rulebooks", id);
  if (book) await db.put("rulebooks", { ...book, gameId: game.id, ...titleOfFile(book.fileName, game) });
}

export async function removeRulebooks(db: Db, ids: string[]): Promise<void> {
  const tx = db.transaction(["rulebooks", "rulebookFiles"], "readwrite");
  await Promise.all([...ids.flatMap((id) => [tx.objectStore("rulebooks").delete(id), tx.objectStore("rulebookFiles").delete(id)]), tx.done]);
}
