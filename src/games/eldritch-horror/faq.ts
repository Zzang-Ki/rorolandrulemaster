import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "order", group: "특수 상황", watchOut: true, page: 5,
    question: "여러 효과가 동시에 일어나면 누가 순서를 정해요?",
    answer: "지금 행동하거나 조우하는 조사자가 정해요. 신화 단계에서는 대표 조사자예요.",
    detail: "여럿이 함께 정할 일인데 의견이 갈려도 대표 조사자가 마지막에 정해요.",
  },
  {
    id: "reckoning", group: "진행", watchOut: true, page: 8,
    question: "응보 효과는 어떤 순서로 해요?",
    answer: "괴물, 고대의 존재, 펼쳐진 신화 카드, 조사자의 카드 순서예요.",
    detail: "조사자의 카드는 대표 조사자부터 시계 방향으로 하고, 여러 장이면 가진 사람이 순서를 정해요. 도중에 새로 나온 괴물이나 카드의 응보는 이번에 안 해요.",
  },
  {
    id: "same-action", group: "진행", watchOut: true, page: 12,
    question: "같은 행동을 한 라운드에 두 번 해도 돼요?",
    answer: "아니요, 한 종류는 한 번만 돼요. 행동은 두 번까지고, 안 해도 괜찮아요.",
    detail: "카드의 행동도 라운드마다 한 번이에요. 다른 조사자에게 카드를 넘겨도 또 쓸 수 없어요(3쪽).",
  },
  {
    id: "monster-first", group: "진행", watchOut: true, page: 9,
    question: "괴물이 있는 칸에서 단서나 도시 조우를 해도 돼요?",
    answer: "괴물마다 한 번씩 싸우는 게 먼저예요. 순서는 내가 정해요.",
    detail: "다 쓰러뜨려서 그 칸에 괴물이 없으면 이어서 다른 조우를 하나 할 수 있어요.",
  },
  {
    id: "bonus", group: "진행", watchOut: true, page: 11,
    question: "무기가 여러 개면 보너스를 다 더해요?",
    answer: "아니요, 가장 높은 보너스 하나만 더해요.",
    detail: "주사위를 \"추가로\" 더하는 효과와 향상 토큰은 함께 쌓여요. 무기에 적힌 다시 굴리기 같은 다른 효과도 쓸 수 있어요(12쪽).",
  },

  // ── 진행 ──
  {
    id: "monster-action", group: "진행", page: 8,
    question: "괴물과 같은 칸에서도 행동할 수 있어요?",
    answer: "네, 하지만 휴식과 자산 획득은 못 해요.",
  },
  {
    id: "reroll", group: "진행", page: 9,
    question: "주사위를 여러 번 다시 굴려도 돼요?",
    answer: "네, 횟수 제한은 없어요. 대신 더 나빠져도 새 결과를 써야 해요.",
    detail: "테스트가 아닌 굴림, 예를 들어 저주의 응보 주사위는 다시 굴릴 수 없어요.",
  },
  {
    id: "zero-dice", group: "진행", page: 11,
    question: "주사위가 0개가 되면 자동으로 실패예요?",
    answer: "아니요, 적어도 하나는 굴려요. 5나 6이 하나라도 나오면 성공이에요.",
  },
  {
    id: "add-dice", group: "진행", page: 12,
    question: "굴린 다음에 주사위를 더하는 능력을 써도 돼요?",
    answer: "아니요, 굴리기 전에 쓴다고 말해야 해요.",
  },
  {
    id: "delayed", group: "진행", page: 9,
    question: "지체되면 언제 풀려요?",
    answer: "다음 행동 단계에 행동 대신 말을 일으켜 세우면 풀려요.",
    detail: "내 행동 도중에 지체되면 눕히지 않고, 남은 행동만 잃어요.",
  },
  {
    id: "card-back", group: "진행", page: 4,
    question: "마법이나 상태 카드 뒷면을 미리 봐도 돼요?",
    answer: "아니요, 뒤집으라는 효과가 있을 때만 봐요.",
  },
  {
    id: "trade", group: "진행", page: 3,
    question: "조사자끼리 뭘 주고받을 수 있어요?",
    answer: "단서, 티켓, 자산, 유물, 마법이에요. 같은 칸에서 교환 행동을 하고 둘 다 동의하면 돼요.",
    detail: "상태 카드, 체력과 정신력, 향상 토큰은 못 바꿔요.",
  },
  {
    id: "last-health", group: "진행", page: 5,
    question: "마지막 체력이나 정신력도 비용으로 낼 수 있어요?",
    answer: "아니요, 마지막 하나는 스스로 낼 수 없어요.",
  },

  // ── 종료 ──
  {
    id: "mythos-out", group: "종료", page: 6,
    question: "신화 카드를 못 뽑으면 바로 져요?",
    answer: "그 신화 단계가 끝나요. 그때까지 못 이겼으면 져요.",
  },

  // ── 특수 상황 ──
  {
    id: "same-card", group: "특수 상황", page: 5,
    question: "이미 가진 상태 카드를 또 받으면요?",
    answer: "받지 않아요. 같은 이름의 상태 카드는 두 장 가질 수 없어요.",
    detail: "마법도 마찬가지로, 같은 게 생기면 새로 얻은 쪽을 버려요(4쪽).",
  },
  {
    id: "defeated", group: "특수 상황", page: 7,
    question: "조사자가 쓰러지면 그 사람은 빠져요?",
    answer: "아니요, 신화 단계가 끝날 때 새 조사자를 골라 이어서 해요. 파멸은 한 칸 나아가요.",
    detail: "하지만 고대의 존재가 깨어난 뒤에 쓰러지면 탈락이에요. 그래도 팀이 이기면 함께 이겨요(11쪽).",
  },
  {
    id: "both-zero", group: "특수 상황", page: 7,
    question: "체력과 정신력이 한꺼번에 0이 되면요?",
    answer: "어느 쪽으로 쓰러졌는지 그 플레이어가 골라요.",
  },
  {
    id: "out-of-gates", group: "특수 상황", page: 2,
    question: "차원문이나 괴물이 다 떨어지면요?",
    answer: "차원문이 없으면 대신 파멸이 한 칸 나아가고, 괴물이 없으면 안 나와요.",
    detail: "카드 더미는 버린 카드를 섞어 다시 만들어요. 신화 카드만 다시 만들지 않아요.",
  },
  {
    id: "no-surge-gate", group: "특수 상황", page: 3,
    question: "괴물 급증인데 지금 징조와 맞는 차원문이 없으면요?",
    answer: "괴물 대신 차원문이 하나 열려요.",
  },
];
