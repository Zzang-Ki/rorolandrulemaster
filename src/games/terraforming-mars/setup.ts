import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n, options) => {
  const solo = n === 1;
  const corporate = solo || options.includes("corporate");
  return [
    shared("board", 7, "중앙 게임판에 해양 타일을 쌓고 마커를 첫 칸에 놓아요", { "해양 타일": "9장", "기온": "-30도", "산소": "0%", "세대": "1" }),
    shared("supply", 7, "자원 큐브와 나머지 타일을 옆에 모아 둬요"),
    shared("projects", corporate ? 13 : 7, corporate ? "빨간 삼각형이 있는 대기업시대 카드까지 모두 넣고 프로젝트 카드를 섞어요" : "왼쪽 아래에 빨간 삼각형이 있는 대기업시대 카드를 빼고 프로젝트 카드를 섞어요"),
    solo && shared("neutral", 13, "초기 카드를 받기 전에 중립 도시를 놓고, 그 옆마다 중립 녹지를 붙여요. 산소는 올리지 않아요", { "중립 도시": "2장", "중립 녹지": "2장" }, { note: "프로젝트 카드 네 장을 펼쳐 비용 숫자로 자리를 정해요. 첫 도시는 왼쪽 위부터, 둘째 도시는 오른쪽 아래부터 거꾸로 세요. 녹지는 도시의 왼쪽 위 칸부터 시계 방향으로 세요. 못 놓는 칸은 건너뛰어요." }),
    solo && shared("goal", 13, "업적과 기업상은 쓰지 않아요. 정해진 세대 안에 기온, 산소, 바다를 모두 채워야 이겨요", { "세대": "14번까지" }),
    personal("board-mine", 7, "색을 고르고 개인 게임판과 같은 색 마커를 받아요"),
    personal("production", corporate ? 13 : 7, "자원 여섯 가지의 생산력을 모두 맞춰요", { "생산력": corporate ? "0" : "1" }),
    personal("rating", solo ? 13 : 7, "테라포밍 등급 트랙에 마커를 놓아요", { "등급": solo ? "14" : "20" }),
    personal("cards", 7, "기업 카드와 프로젝트 카드를 받아요", { "기업 카드": "2장", "프로젝트 카드": "10장" }, solo ? undefined : { note: "처음 하는 사람은 이 대신 초보자용 기업 카드를 받아요. 돈과 첫 카드를 비용 없이 받아요." }),
    personal("choose", 7, "기업은 하나만 고르고, 프로젝트 카드는 원하는 만큼 사요. 나머지는 뒷면으로 버려요", { "기업": "1장", "카드 1장마다": "3M€" }),
    !solo && first("first", 7, "이 게임을 가장 최근에 이긴 사람이 선이에요. 선부터 기업을 공개하고 시작 자원을 받아요. 1세대는 바로 행동부터 해요"),
    solo && first("first", 7, "고른 기업의 시작 자원을 받아요. 1세대는 바로 행동부터 해요"),
  ];
});
