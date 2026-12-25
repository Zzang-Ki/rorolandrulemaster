/** 다 적지 못하고 나간 한 판을 기기에 잠시 남겨, 다시 열면 이어서 적게 한다. 저장하면 지운다. */
const KEY = "rulma-draft:";
const KEEP = 24 * 60 * 60 * 1000;

export function readDraft<T>(id: string): T | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY + id) ?? "null") as { at: number; value: T } | null;
    if (saved && Date.now() - saved.at < KEEP) return saved.value;
  } catch {
    // 못 읽으면 없는 것으로 본다
  }
  return null;
}

export function keepDraft(id: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(KEY + id);
    else localStorage.setItem(KEY + id, JSON.stringify({ at: Date.now(), value }));
  } catch {
    // 저장이 막혀 있으면 이어 적기만 안 될 뿐이다
  }
}
