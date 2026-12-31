import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


const FLOORS = ["f1", "f2", "f3", "f4"];

export default sheetGame({
  rulebook: "한국어 룰북(2022년)",
  setup,
  faq,
  fields: [
    { id: "board", label: "점수판", kind: "number", minus: true, page: 12, hint: "게임하는 동안 받은 점수예요." },
    { id: "staff", label: "직원 카드", kind: "number", page: 12, hint: "끝날 때 점수를 주는 직원만 더해요." },
    {
      id: "rooms", label: "쓰는 객실", kind: "parts", page: 12, hint: "손님이 묵은 객실만 세요. 1층 1점, 2층 2점, 3층 3점, 4층 4점이에요.",
      parts: FLOORS.map((id, i) => ({ id, label: `${i + 1}층`, max: 5 })), points: (me) => FLOORS.reduce((sum, id, i) => sum + me.part("rooms", id) * (i + 1), 0),
    },
    { id: "krones", label: "크로네", kind: "number", page: 12, hint: "1크로네에 1점이에요." },
    { id: "food", label: "주방 음식", kind: "number", unit: "개", page: 12, hint: "주방에 남은 음식과 음료 1개에 1점이에요." },
    { id: "guests", label: "카페 손님", kind: "count", max: 3, points: -5, page: 12, hint: "카페에 남은 손님 1명에 5점을 빼요." },
  ],
  tie: [{ text: "남은 크로네와 음식이 많은 쪽", by: (me) => me.n("krones") + me.n("food") }],
});
