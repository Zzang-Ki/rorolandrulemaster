import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 왼쪽에 있는 화가가 먼저다. 같은 수가 나오면 왼쪽이 이긴다. */
export const ARTISTS = ["마네", "세잔", "반 고흐", "뭉크", "클림트"];
const PRIZE = [30, 20, 10];

/** 한 시즌에 많이 나온 세 화가의 순위 상금 */
export const prizes = (counts: number[]) => {
  const order = counts.map((n, i) => ({ n, i })).filter((one) => one.n > 0).sort((a, b) => b.n - a.n || a.i - b.i);
  return counts.map((_, i) => PRIZE[order.findIndex((one) => one.i === i)] ?? 0);
};

const countsOf = (view: View) => ARTISTS.map((_, i) => view.shared.n(`a${i}`));

/** 이번 시즌 그림값: 이번에 3위 안에 든 화가만, 지금까지 받은 상금을 모두 더한 값 */
export function values(seasons: number[][]): number[] {
  const all = seasons.map(prizes);
  return ARTISTS.map((_, i) => (all.at(-1)![i] ? all.reduce((sum, one) => sum + one[i], 0) : 0));
}

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  rounds: {
    count: 4,
    name: "시즌",
    layout: "rows",
    fields: ARTISTS.map((artist, i) => ({ id: `a${i}`, label: artist, kind: "count" as const, shared: true, max: 6, hint: "이번 시즌에 나온 그림 수", page: i ? undefined : 4 })),
    check: (view) => {
      const seasons = view.rounds.map(countsOf);
      const upTo = view.rounds.findIndex((round) => round.shared === view.shared) + 1 || seasons.length;
      const now = seasons.slice(0, upTo);
      if (!now.at(-1)!.some((n) => n)) return { text: "나온 그림 수를 누르면 그림값이 나와요" };
      const worth = values(now).map((value, i) => ({ value, artist: ARTISTS[i] })).filter((one) => one.value).sort((a, b) => b.value - a.value);
      return { text: `그림 한 장 값: ${worth.map((one) => `${one.artist} ${one.value}`).join(", ")}` };
    },
  },
  mainName: "돈 세기",
  fields: [{ id: "money", label: "가진 돈", kind: "number", page: 5, hint: "네 번째 시즌까지 그림을 모두 판 다음에 세요." }],
});
