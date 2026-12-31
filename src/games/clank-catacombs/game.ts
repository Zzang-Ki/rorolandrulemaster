import { sheetGame, type Look } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const counted = (id: string) => (me: Look) => (me.pick("end") === "none" ? 0 : me.n(id));

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    {
      id: "end", label: "어떻게 끝났는지", kind: "choice", page: 14, hint: "나온 사람은 임무 완수 토큰 20점을 받아요.",
      choices: [{ id: "out", label: "던전에서 나옴", points: 20 }, { id: "safe", label: "안전한 곳에서 쓰러짐" }, { id: "none", label: "점수 없음 (깊은 곳, 또는 유물 없음)" }],
    },
    { id: "artifact", label: "유물", kind: "number", page: 14, points: counted("artifact") },
    { id: "gold", label: "금화", kind: "number", page: 14, hint: "1개에 1점이에요.", points: counted("gold") },
    { id: "tokens", label: "토큰", kind: "number", page: 14, hint: "임무 완수 토큰 20점은 위에서 넣었으니 빼고 더해요.", points: counted("tokens") },
    { id: "cards", label: "카드", kind: "number", page: 14, hint: "내 더미, 손, 버린 카드의 오른쪽 위 점수를 더해요.", points: counted("cards") },
  ],
  tie: [{ text: "더 값진 유물을 가진 쪽", by: (me) => me.n("artifact") }],
});
