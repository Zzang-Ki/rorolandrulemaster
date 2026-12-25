/**
 * ZIP을 통째로 메모리에 올리지 않고 필요한 파일만 꺼낸다. 규칙서 묶음은 400MB가 넘어서 한 번에 읽으면 패드가 버티지 못한다.
 */
export interface ZipEntry {
  path: string;
  read: () => Promise<ArrayBuffer>;
}

const END = 0x06054b50;
const END64 = 0x06064b50;
const LOCATOR64 = 0x07064b50;
const CENTRAL = 0x02014b50;

const HANGUL = /[가-힣ᄀ-ᇿ]/;

const view = async (file: Blob, from: number, to: number) => new DataView(await file.slice(from, to).arrayBuffer());

function decodeName(bytes: Uint8Array, utf8: boolean): string {
  if (utf8) return new TextDecoder().decode(bytes);
  const windows = new TextDecoder("euc-kr").decode(bytes);
  try {
    // 맥에서 만든 ZIP은 UTF-8이면서 표시를 안 해 두기도 한다.
    const plain = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    // "카탄"처럼 윈도우 한글이 우연히 UTF-8로도 읽힐 때는 한글이 나오는 쪽을 고른다
    return !HANGUL.test(plain) && HANGUL.test(windows) ? windows : plain;
  } catch {
    return windows;
  }
}

async function directory(file: Blob): Promise<{ at: number; size: number; count: number }> {
  const from = Math.max(0, file.size - 65_557);
  const tail = await view(file, from, file.size);
  for (let i = tail.byteLength - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) !== END) continue;
    const found = { count: tail.getUint16(i + 10, true), size: tail.getUint32(i + 12, true), at: tail.getUint32(i + 16, true) };
    if (found.count !== 0xffff && found.size !== 0xffffffff && found.at !== 0xffffffff) return found;
    if (i < 20 || tail.getUint32(i - 20, true) !== LOCATOR64) return found;
    const at = Number(tail.getBigUint64(i - 12, true));
    const big = await view(file, at, at + 56);
    if (big.getUint32(0, true) !== END64) break;
    return { count: Number(big.getBigUint64(32, true)), size: Number(big.getBigUint64(40, true)), at: Number(big.getBigUint64(48, true)) };
  }
  throw new Error("ZIP이 아니다");
}

export async function readZip(file: Blob): Promise<ZipEntry[]> {
  const { at, size, count } = await directory(file);
  const list = await view(file, at, at + size);
  const entries: ZipEntry[] = [];
  let p = 0;
  for (let i = 0; i < count; i++) {
    if (list.getUint32(p, true) !== CENTRAL) throw new Error("ZIP 목록이 망가졌다");
    const flags = list.getUint16(p + 8, true);
    const method = list.getUint16(p + 10, true);
    let packed = list.getUint32(p + 20, true);
    let full = list.getUint32(p + 24, true);
    const nameLength = list.getUint16(p + 28, true);
    const extraLength = list.getUint16(p + 30, true);
    const commentLength = list.getUint16(p + 32, true);
    let start = list.getUint32(p + 42, true);
    const bytes = new Uint8Array(list.buffer, p + 46, nameLength);
    let path = decodeName(bytes, (flags & 0x800) !== 0);
    // 덧붙은 정보: 4GB가 넘는 값, 유니코드 이름
    for (let x = p + 46 + nameLength, end = x + extraLength; x + 4 <= end; ) {
      const id = list.getUint16(x, true);
      const length = list.getUint16(x + 2, true);
      if (id === 1) {
        let q = x + 4;
        const next = () => Number(list.getBigUint64((q += 8) - 8, true));
        if (full === 0xffffffff) full = next();
        if (packed === 0xffffffff) packed = next();
        if (start === 0xffffffff) start = next();
      } else if (id === 0x7075 && length > 5) path = new TextDecoder().decode(new Uint8Array(list.buffer, x + 9, length - 5));
      x += 4 + length;
    }
    p += 46 + nameLength + extraLength + commentLength;
    if (path.endsWith("/")) continue;
    entries.push({
      path,
      async read() {
        if (flags & 1) throw new Error("암호가 걸린 ZIP이다");
        const head = await view(file, start, start + 30);
        const from = start + 30 + head.getUint16(26, true) + head.getUint16(28, true);
        const body = file.slice(from, from + packed);
        if (method === 0) return body.arrayBuffer();
        if (method !== 8) throw new Error("모르는 압축 방식이다");
        const out = await new Response(body.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
        if (out.byteLength !== full) throw new Error("ZIP 안의 파일이 망가졌다");
        return out;
      },
    });
  }
  return entries;
}
