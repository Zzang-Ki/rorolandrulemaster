import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  setupOptions: [{ id: "corporate", name: "대기업시대 넣기", kind: "expansion" }],
  fields: [
    { id: "tr", label: "테라포밍 등급", kind: "number", page: 11 },
    {
      id: "awards", label: "기업상", kind: "parts", page: 11, hint: "1위 5점, 2위 2점이에요. 둘이 하면 2위가 없고, 1위가 둘이면 2위를 주지 않아요.",
      parts: [{ id: "first", label: "1위", max: 3 }, { id: "second", label: "2위", max: 3 }],
      points: (me) => me.part("awards", "first") * 5 + me.part("awards", "second") * 2,
    },
    { id: "milestones", label: "업적", kind: "count", max: 3, points: 5, page: 11, hint: "차지한 업적 하나에 5점이에요." },
    { id: "greenery", label: "녹지 타일", kind: "number", unit: "개", page: 11, hint: "1개에 1점이에요." },
    { id: "cities", label: "도시", kind: "number", page: 11, hint: "내 도시마다 맞닿은 녹지 수를 세요. 누구 녹지든 괜찮아요." },
    { id: "cards", label: "카드", kind: "number", minus: true, page: 11, hint: "카드에 적힌 점수와 카드 위 자원 점수를 더해요. 빼는 카드도 있어요." },
  ],
  tie: [{ text: "메가크레딧이 많은 쪽" }],
});
