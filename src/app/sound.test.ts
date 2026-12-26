// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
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

// 진짜 소리는 못 들으니, 소리 장치 흉내를 내서 언제 몇 번 어떤 크기로 내라고 했는지 본다
describe("소리 내기", () => {
  const started: { level: number; at: number }[] = [];
  class FakeContext {
    state = "running";
    currentTime = 5;
    destination = {};
    createDynamicsCompressor = () => ({ threshold: {}, ratio: {}, attack: {}, connect: () => {} });
    createGain = () => ({ gain: { value: 1 }, connect: () => {} });
    createBuffer = (_: number, length: number) => ({ getChannelData: () => new Float32Array(length) });
    createBufferSource = () => {
      let level = { gain: { value: 1 } };
      return { playbackRate: {}, connect: (node: typeof level) => { level = node; return node; }, start: (at: number) => started.push({ level: level.gain.value, at }) };
    };
    resume = async () => {};
    suspend = async () => {};
  }

  it("빠르게 이어 누르면 작아지며 겹치고, 끄면 안 난다", async () => {
    vi.useFakeTimers({ toFake: ["performance", "setTimeout", "clearTimeout"] });
    vi.stubGlobal("AudioContext", FakeContext);
    const { play, setSoundOn } = await import("./sound");
    const wait = (ms: number) => vi.advanceTimersByTime(ms);
    play("up");
    expect(started).toEqual([{ level: 1, at: 5 }]);
    wait(10);
    play("up"); // 한 번 누른 것이 두 번 들어온 셈
    expect(started).toHaveLength(1);
    wait(90);
    play("up");
    expect(started[1].level).toBeLessThan(1);
    wait(500);
    play("up");
    expect(started[2].level).toBe(1);
    play("win", 0.2);
    expect(started[3].at).toBeCloseTo(5.2);
    setSoundOn(false);
    wait(500);
    play("tap");
    expect(started).toHaveLength(4);
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
});
