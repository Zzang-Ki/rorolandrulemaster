// @vitest-environment jsdom
import { expect, it } from "vitest";
import { soundOf } from "./sound";

const pressed = (html: string) => {
  document.body.innerHTML = html;
  return soundOf(document.querySelector("i") ?? document.body.firstElementChild);
};

it.each([
  ["보통 버튼", "<button><i></i></button>", "tap"],
  ["게임 카드", "<button class='card'><i></i></button>", "card"],
  ["주황 버튼", "<button class='button primary'><i></i></button>", "save"],
  ["빨간 버튼", "<button class='button danger'><i></i></button>", "erase"],
  ["안 고른 칩", "<button class='chip' aria-pressed='false'><i></i></button>", "on"],
  ["고른 칩", "<button class='chip on' aria-pressed='true'><i></i></button>", "off"],
  ["세팅 체크", "<button role='checkbox' aria-checked='false'><i></i></button>", "on"],
  ["접힌 목록", "<button aria-expanded='false'><i></i></button>", "card"],
  ["숫자판", "<div class='keypad'><button><i></i></button></div>", "key"],
  ["정해 둔 소리가 먼저", "<button class='button primary' data-sound='start'><i></i></button>", "start"],
  ["못 누르는 버튼", "<button disabled><i></i></button>", null],
  ["버튼이 아닌 곳", "<p><i></i></p>", null],
])("%s", (_, html, sound) => expect(pressed(html)).toBe(sound));
