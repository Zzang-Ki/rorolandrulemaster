import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


/** 보호 점수 칸 옆에 있는 목표 숫자. 10점까지는 한 칸에 2씩, 그 위로는 3씩 줄어든다. */
export const target = (conservation: number) => 114 - 2 * Math.min(conservation, 10) - 3 * Math.max(conservation - 10, 0);

export default sheetGame({
  rulebook: "한국어 룰북(1.2판)",
  setup,
  faq,
  fields: [
    { id: "appeal", label: "매력", kind: "number", page: 19, hint: "마지막 점수 카드까지 받은 다음의 칸이에요." },
    {
      id: "conservation", label: "보호 점수", kind: "number", page: 19, hint: "보호 점수가 가리키는 목표 숫자를 매력에서 빼요.",
      points: (me) => (me.filled("conservation") ? -target(me.n("conservation")) : 0),
    },
  ],
  tie: [{ text: "지원한 보호 프로젝트가 많은 쪽" }],
});
