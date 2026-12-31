import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const won = (view: View) => view.shared.pick("end") === "won";

/** 이겼을 때의 점수. 낮을수록 잘한 판이다. */
export function horrorScore({ shared }: View): number {
  return shared.n("gates") + Math.ceil(shared.n("monsters") / 3) + shared.n("curses") + shared.n("rumors") * 3
    - Math.ceil(shared.n("clues") / 3) - shared.n("blessings") - shared.n("doom");
}

const count = (id: string, label: string, hint: string, max = 15) => ({ id, label, hint, kind: "count" as const, max, shared: true, page: 14, when: won });

export default sheetGame({
  rulebook: "한국어 룰북(참조 가이드)",
  setup,
  faq,
  setupRulebook: "한국어 룰북",
  units: "together",
  fields: [
    { id: "end", label: "결과", kind: "choice", shared: true, choices: [{ id: "won", label: "승리" }, { id: "lost", label: "패배" }] },
    count("gates", "차원문", "판에 남은 차원문 1개에 1점이에요. 점수가 낮을수록 잘한 거예요."),
    { ...count("monsters", "괴물", "판에 남은 괴물 3개마다 1점, 남는 것도 1점이에요."), max: 40 },
    count("curses", "저주와 어둠의 계약", "조사자들이 가진 카드 1장에 1점이에요."),
    count("rumors", "소문 카드", "진행 중인 소문 1장에 3점이에요.", 5),
    { ...count("clues", "단서", "조사자들이 가진 단서 3개마다 1점을 빼요. 남는 것도 1점이에요."), max: 40 },
    count("blessings", "축복", "조사자들이 가진 카드 1장에 1점을 빼요."),
    { ...count("doom", "파멸 수치", "지금 파멸 수치만큼 빼요."), max: 20 },
  ],
  waiting: "승리인지 패배인지 눌러 주세요",
  outcome: (view) => {
    if (!view.shared.pick("end")) return null;
    if (!won(view)) return { log: { type: "coop", won: false }, say: "이번에는 졌어요. 점수는 이겼을 때만 매겨요" };
    const score = `${horrorScore(view)}점`.replace("-", "−");
    return { log: { type: "coop", won: true }, say: `이겼어요. 점수는 ${score}, 낮을수록 좋아요`, details: [{ label: "점수(낮을수록 좋음)", text: score }] };
  },
});
