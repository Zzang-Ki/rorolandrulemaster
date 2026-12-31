import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 내가 맞힌 사진 한 장에 1점, 내 사진을 맞힌 사람 한 명에 1점 */
export const pictureScore = (view: View, id: string) =>
  view.of(id).list("by").length + view.units.filter((unit) => view.of(unit.id).list("by").includes(id)).length;

export default sheetGame({
  rulebook: "영어 룰북",
  setup,
  faq,
  rounds: {
    count: 5,
    layout: "rows",
    fields: [{ id: "by", label: "내 사진을 맞힌 사람", kind: "people", others: true, page: 1, points: (_, view, id) => pictureScore(view, id) }],
    check: () => ({ text: "맞힌 사람과 사진 주인이 1점씩 받아요" }),
  },
});
