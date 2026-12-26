# 로로랜드 룰마
로로랜드 보드게임 룰 마스터. 패드 하나로 보드게임 고르기, 세팅, 룰 확인, 점수 기록까지 하는 설치형 웹앱이에요.

- 로그인과 서버가 없고, 기록은 기기에만 저장돼요.
- 한 번 열면 인터넷 없이도 돌아가요.
- 만드는 방법과 규칙은 [CLAUDE.md](CLAUDE.md), 기획은 [specs/기획.md](specs/기획.md)에 있어요.

룰 설명은 공식 룰북을 읽고 새로 쓴 것이고, 룰북 파일이나 게임 그림은 들어 있지 않아요. 게임 이름과 룰의 권리는 각 회사에 있어요. 회사와 관계없는 개인 모임용 앱이에요.

## 만든 재료
- 게임 그림(`src/games/*/thumb.webp`)은 [game-icons.net](https://game-icons.net)의 아이콘(Lorc, Delapouite 외, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/))에 색과 입체감을 입혀 만들었어요.
- 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard)와 [Jua](https://fonts.google.com/specimen/Jua)(둘 다 SIL OFL 1.1, 전문은 `public/licenses/`)이에요.
- 규칙서 PDF는 [pdf.js](https://github.com/mozilla/pdf.js)(Apache 2.0)로 보여 줘요.
- 로고, 앱 아이콘, 배경 그림은 이 앱을 위해 만든 것이에요.

같은 내용이 사이트의 `credits.txt`(`public/credits.txt`)에도 있어요. 재료가 바뀌면 둘 다 고쳐요.
