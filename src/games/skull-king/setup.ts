import type { SetupStep } from "../types";
import { cardsInRound, deckSize, expansionCards, ROUNDS } from "./rules";

export function setup(playerCount: number, options: string[]): SetupStep[] {
  const { used, removed } = expansionCards(options);
  const most = cardsInRound(ROUNDS, playerCount, options);
  const steps: SetupStep[] = [
    {
      id: "remove",
      area: "shared",
      text: "안 쓰는 카드를 빼요",
      counts: [{ label: "빈 카드", count: "4장" }, ...removed.map((card) => ({ label: card.name, count: `${card.count}장` }))],
      page: 4,
    },
  ];
  if (used.length) {
    steps.push({
      id: "add",
      area: "shared",
      text: "확장 카드는 묶음에 남겨요",
      counts: used.map((card) => ({ label: card.name, count: `${card.count}장` })),
      page: 3,
    });
  }
  steps.push(
    { id: "shuffle", area: "shared", text: "남은 카드를 모두 섞어요", counts: [{ label: "카드", count: `${deckSize(options)}장` }], page: 4 },
    { id: "aid", area: "personal", text: "요약 카드와 예측 표시 카드를 받아요", counts: [{ label: "예측 표시 카드", count: "2장" }], page: 4 },
    {
      id: "deal",
      area: "personal",
      text: "1라운드 카드를 받아요. 라운드마다 한 장씩 늘어요",
      counts: [{ label: "카드", count: `${cardsInRound(1, playerCount, options)}장` }],
      page: 6,
    },
  );
  if (most < ROUNDS) {
    steps.push({
      id: "cap",
      area: "personal",
      text: `카드가 모자라니 ${most}라운드부터 끝까지는 같은 장수로 나눠요`,
      counts: [{ label: "카드", count: `${most}장` }],
      page: 6,
    });
  }
  if (playerCount === 2) {
    steps.push(
      { id: "ghost", area: "shared", text: "유령 그레이비어드 몫도 한 벌 나눠서 뒤집어 놓아요", counts: [{ label: "나눌 묶음", count: "3개" }], page: 21 },
      { id: "first", area: "first", text: "라운드마다 번갈아 먼저 내요. 누가 먼저 내든 유령은 두 번째예요", page: 21 },
    );
  } else {
    steps.push({
      id: "first",
      area: "first",
      text: "딜러 왼쪽 사람이 첫 카드를 내요. 첫 딜러를 정하는 방법은 룰북에 없어서 편한 대로 정하면 돼요",
      page: 13,
    });
  }
  return steps;
}
