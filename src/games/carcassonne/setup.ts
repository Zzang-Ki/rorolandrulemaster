import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf(() => [
  shared("start", 2, "뒷면이 어두운 시작 타일을 가운데에 놓아요", { "시작 타일": "1장" }),
  shared("river", 2, "첫 판이면 강 타일과 수도원장은 상자에 넣어요", { "강 타일": "12장", "수도원장": "5개" }),
  shared("tiles", 2, "나머지 타일을 섞어 뒷면으로 여러 더미로 쌓아요. 누구나 손이 닿게 놓아요"),
  shared("score", 2, "점수판을 옆에 두고, 안 쓰는 색 미플은 상자에 넣어요"),
  personal("meeple", 2, "색을 고르고 미플을 받아요. 하나는 점수판 0칸에 놓아요", { "가질 미플": "7개", "점수판에": "1개" }),
  first("first", 3, "가장 어린 사람부터 시계 방향으로 해요"),
]);
