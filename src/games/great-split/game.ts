import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2022년)",
  setup,
  faq,
  fields: [
    { id: "track", label: "명성 트랙", kind: "number", page: 9, hint: "마지막 계산을 하기 전의 점수예요." },
    { id: "tomes", label: "고서", kind: "number", page: 9 },
    { id: "art", label: "예술품", kind: "number", page: 9, hint: "예술품 시장의 값으로 계산한 점수예요." },
    { id: "gems", label: "보석", kind: "number", points: 2, page: 9, hint: "보석 트랙 가운데 가장 낮은 칸의 수를 적어요. 그 두 배가 점수예요." },
    { id: "contracts", label: "계약", kind: "number", times: true, page: 10, hint: "자원마다 계약 수 × 인장 값을 적고 이어서 더해요." },
  ],
});
