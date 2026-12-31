import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 룰북의 점수 계산. 다한과 오염은 사람 수로 나눈 만큼만 센다. */
export function islandScore(view: View): number {
  const { shared, count } = view;
  const won = shared.pick("end") === "won";
  const level = shared.n("level") + (shared.on("thematic") ? 3 : 0);
  const base = won ? level * 5 + 10 + shared.n("left") * 2 : level * 2 + shared.n("gone");
  return base + Math.floor(shared.n("dahan") / count) - Math.floor(shared.n("blight") / count);
}

export default sheetGame({
  rulebook: "한국어 룰북(2025년 4쇄)",
  setup,
  faq,
  units: "together",
  fields: [
    { id: "end", label: "결과", kind: "choice", shared: true, choices: [{ id: "won", label: "승리" }, { id: "lost", label: "패배" }] },
    { id: "level", label: "난이도", kind: "count", max: 15, shared: true, page: 28, hint: "적대국과 시나리오의 난이도를 더해요. 둘 다 없으면 0이에요." },
    { id: "thematic", label: "테마 보드", kind: "toggle", shared: true, page: 28, hint: "테마 보드로 했으면 난이도가 3 올라가요." },
    { id: "left", label: "덱에 남은 침략자 카드", kind: "count", max: 15, shared: true, page: 23, hint: "이겼을 때 1장에 2점이에요.", when: (view) => view.shared.pick("end") !== "lost" },
    { id: "gone", label: "덱에서 나온 침략자 카드", kind: "count", max: 15, shared: true, page: 23, hint: "졌을 때 덱에 남지 않은 카드 1장에 1점이에요. 버린 카드도 세요.", when: (view) => view.shared.pick("end") === "lost" },
    { id: "dahan", label: "살아 있는 다한", kind: "number", unit: "개", shared: true, page: 23, hint: "사람 수만큼마다 1점이에요." },
    { id: "blight", label: "섬의 오염", kind: "number", unit: "개", shared: true, page: 23, hint: "사람 수만큼마다 1점을 빼요." },
  ],
  waiting: "승리인지 패배인지 눌러 주세요",
  outcome: (view) => {
    const end = view.shared.pick("end");
    if (!end) return null;
    const won = end === "won";
    const score = `${islandScore(view)}점`.replace("-", "−");
    return { log: { type: "coop", won }, say: `${won ? "이겼어요" : "졌어요"}. 점수는 ${score}이에요`, details: [{ label: "점수", text: score }] };
  },
});
