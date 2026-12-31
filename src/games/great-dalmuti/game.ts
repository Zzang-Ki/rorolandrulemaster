import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 손을 턴 순간에 아직 남아 있던 사람 수가 점수다 */
export function outScore(view: View, id: string): number {
  const at = view.shared.list("out").indexOf(id);
  return at < 0 ? 0 : view.units.length - at - 1;
}

export default sheetGame({
  rulebook: "영어 룰북(1995년)",
  setup,
  faq,
  options: [{ id: "kind", name: "자선 점수", kind: "variant" }],
  rounds: {
    name: "판",
    layout: "rows",
    short: true,
    fields: [
      { id: "out", label: "먼저 나간 차례", kind: "order", shared: true, page: 10, hint: "마지막 한 명은 안 눌러도 돼요.", max: (view) => view.units.length },
      { id: "kind", label: "자선 점수를 받은 사람", kind: "people", shared: true, max: 2, page: 11, hint: "대농노가 올라가면 대달무티가, 소농노가 올라가면 소달무티가 1점을 받아요.", when: (view) => view.has("kind") },
      { id: "score", label: "점수", kind: "auto", points: (_, view, id) => outScore(view, id) + (view.shared.list("kind").includes(id) ? 1 : 0) },
    ],
    check: (view) => (view.shared.list("out").length < view.units.length - 1 ? { text: "카드를 먼저 턴 사람부터 차례로 눌러요", stop: "todo" } : { text: "정한 판 수만큼 해요. 룰북은 20판쯤을 권해요" }),
  },
});
