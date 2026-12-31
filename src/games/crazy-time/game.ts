import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  pairsFrom: 8,
  fields: [
    ...[1, 2, 3].map((n) => ({
      id: `g${n}`, label: `${n}경기`, kind: "toggle" as const, points: n, hint: `벌점이 가장 적어서 자리를 뜬 사람은 모두 ${n}시간을 받아요. 여러 명일 수 있어요.`,
    })),
    { id: "penalty", label: "4경기 벌점", kind: "count", max: 12, points: -1, hint: "4경기에서 받은 벌점만큼 빼요." },
  ],
  tie: [{ text: "4경기 벌점이 적은 쪽", by: (me) => -me.n("penalty") }],
});
