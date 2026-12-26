/**
 * 버튼 소리. 녹음 파일 없이 전부 여기서 계산해 만든다(남의 소리를 쓰지 않아 저작권 걱정이 없고 오프라인에서도 난다).
 * 콘셉트는 테이블 위의 물건: 나무 말, 칩, 카드, 주사위. 짧고 작게.
 */
export const SOUND_RATE = 48_000;

type Rng = () => number;
/** 같은 소리는 늘 똑같이 만들어지게 하는 난수 */
const seeded = (seed: number): Rng => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

class Tape {
  readonly data: Float32Array;
  readonly rng: Rng;
  constructor(seconds: number, seed: number) {
    this.data = new Float32Array(Math.round(seconds * SOUND_RATE));
    this.rng = seeded(seed);
  }
  add(at: number, seconds: number, wave: (t: number) => number) {
    const from = Math.round(at * SOUND_RATE);
    const to = Math.min(this.data.length, from + Math.round(seconds * SOUND_RATE));
    for (let i = from; i < to; i++) this.data[i] += wave((i - from) / SOUND_RATE);
  }
  /** 울림 여러 개를 겹친 짧은 타격음. modes는 [높이 배수, 세기, 사라지는 시간] */
  hit(at: number, pitch: number, gain: number, modes: [number, number, number][], attack = 0.0008) {
    const longest = Math.max(...modes.map(([, , decay]) => decay));
    const phases = modes.map(() => this.rng() * 0.6);
    this.add(at, longest * 7, (t) =>
      gain * Math.min(1, t / attack) * modes.reduce((sum, [ratio, level, decay], i) => sum + level * Math.sin(2 * Math.PI * pitch * ratio * t + phases[i]) * Math.exp(-t / decay), 0));
  }
  /** 스치는 소리: 잡음을 한 높이 둘레만 남긴다. shape는 0~1 사이 세기 */
  brush(at: number, seconds: number, gain: number, pitch: (x: number) => number, width: number, shape: (x: number) => number) {
    let low = 0;
    let band = 0;
    this.add(at, seconds, (t) => {
      const x = t / seconds;
      const f = 2 * Math.sin((Math.PI * pitch(x)) / SOUND_RATE);
      low += f * band;
      band += f * (this.rng() * 2 - 1 - low - width * band);
      return gain * band * shape(x);
    });
  }
  /** 나무 말을 톡 놓는 소리 */
  wood(at: number, pitch: number, gain: number) {
    this.hit(at, pitch, gain, [[1, 1, 0.026], [2.76, 0.42, 0.011], [5.4, 0.16, 0.005]]);
    this.brush(at, 0.012, gain * 0.5, () => pitch * 3, 0.9, (x) => (1 - x) ** 3);
  }
  /** 칩이 맞닿는 소리 */
  chip(at: number, pitch: number, gain: number) {
    this.hit(at, pitch, gain, [[1, 0.9, 0.018], [1.53, 0.55, 0.013], [2.41, 0.35, 0.008], [0.42, 0.5, 0.012]], 0.0005);
  }
  /** 마림바. 이겼을 때만 가락으로 쓴다 */
  marimba(at: number, pitch: number, gain: number) {
    this.hit(at, pitch, gain, [[1, 1, 0.19], [3.93, 0.26, 0.055], [9.2, 0.07, 0.016]], 0.0015);
  }
  /** 카드를 넘기는 소리 */
  card(at: number, gain: number, up = true) {
    this.brush(at, 0.075, gain * 0.8, (x) => (up ? 2300 + 2600 * x : 4600 - 2500 * x), 0.7, (x) => Math.sin(Math.PI * x) ** 1.4);
    this.brush(at + 0.062, 0.02, gain * 1.3, () => 3100, 0.8, (x) => (1 - x) ** 4);
    this.hit(at + 0.062, 820, gain * 0.4, [[1, 1, 0.012]]);
  }
}

/** [길이(초), 크기, 만드는 법]. 크기는 가장 큰 순간의 세기(1이 한계)다. 자주 나는 소리일수록 작다. */
const RECIPES = {
  /** 보통 누르기: 나무 말을 톡 */
  tap: [0.16, 0.3, (s) => s.wood(0, 760, 1)],
  /** 게임이나 메뉴 열기: 카드를 착 넘김 */
  card: [0.2, 0.36, (s) => s.card(0, 1)],
  /** 고르기: 칩을 딱 내려놓고 살짝 올라감 */
  on: [0.2, 0.32, (s) => { s.chip(0, 1950, 0.7); s.chip(0.042, 2500, 1); }],
  /** 고른 것 풀기: 같은 칩을 낮게 */
  off: [0.18, 0.24, (s) => { s.chip(0, 2050, 0.9); s.chip(0.04, 1500, 0.6); }],
  /** 뒤로, 닫기, 되돌리기: 카드를 거꾸로 스윽 */
  back: [0.2, 0.3, (s) => { s.card(0, 1, false); s.wood(0.066, 560, 0.35); }],
  /** 점수 올리기, 내리기: 짧은 나무 소리. 빠르게 이어 눌러도 되게 아주 짧다 */
  up: [0.13, 0.27, (s) => { s.wood(0, 1040, 1); s.chip(0.004, 2300, 0.22); }],
  down: [0.13, 0.25, (s) => { s.wood(0, 700, 1); s.chip(0.004, 1500, 0.18); }],
  /** 숫자판 */
  key: [0.1, 0.2, (s) => s.wood(0, 900, 1)],
  /** 저장, 다음으로: 칩 세 개를 차곡차곡 */
  save: [0.38, 0.4, (s) => { [1700, 2050, 2550].forEach((pitch, i) => { s.chip(i * 0.062, pitch, 0.6 + i * 0.2); s.wood(i * 0.062, 520 + i * 90, 0.35); }); }],
  /** 게임 시작: 주사위 두 개를 굴림 */
  start: [0.86, 0.42, (s) => {
    let at = 0;
    for (let gap = 0.032, i = 0; i < 10; i++) {
      const fade = 1 - i * 0.055;
      s.wood(at, 880 + s.rng() * 620, (0.45 + s.rng() * 0.45) * fade);
      s.chip(at, 2300 + s.rng() * 900, 0.16 * fade);
      at += gap * (0.7 + s.rng() * 0.6);
      gap *= 1.12;
    }
    s.wood(at, 640, 0.95);
    s.wood(at + 0.07, 760, 0.6);
  }],
  /** 지우기, 빼기, 그만두기: 판에서 쓸어 내고 낮게 툭 */
  erase: [0.36, 0.34, (s) => {
    s.brush(0, 0.15, 0.7, (x) => 2600 - 1700 * x, 0.8, (x) => Math.sin(Math.PI * x) ** 1.2);
    s.wood(0.13, 430, 1);
    s.wood(0.195, 340, 0.6);
  }],
  /** 이긴 사람이 나올 때: 마림바 네 음과 칩이 쏟아지는 소리 */
  win: [1.9, 0.52, (s) => {
    [[0, 523.25], [0.11, 659.25], [0.22, 783.99], [0.36, 1046.5]].forEach(([at, pitch]) => s.marimba(at, pitch, 0.75));
    [523.25, 659.25, 783.99].forEach((pitch) => s.marimba(0.36, pitch, 0.4));
    s.marimba(0.56, 1318.5, 0.45);
    for (let i = 0; i < 12; i++) s.chip(0.42 + i * 0.05 + s.rng() * 0.03, 2000 + s.rng() * 1500, 0.2 * (1 - i / 14));
  }],
  /** 아무도 못 이겼을 때: 두 음이 조용히 내려감 */
  end: [1.1, 0.36, (s) => { s.marimba(0, 587.33, 0.8); s.marimba(0.17, 440, 0.9); s.wood(0.17, 420, 0.25); }],
} satisfies Record<string, [number, number, (s: Tape) => void]>;

export type Sound = keyof typeof RECIPES;
export const SOUNDS = Object.keys(RECIPES) as Sound[];

/** 소리 하나를 만든다. -1~1 사이 값의 줄 */
export function makeSound(name: Sound): Float32Array {
  const [seconds, loudest, build] = RECIPES[name];
  const tape = new Tape(seconds, SOUNDS.indexOf(name) + 11);
  build(tape);
  const { data } = tape;
  const top = data.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
  // 끝이 뚝 끊기며 튀지 않게 마지막을 부드럽게 줄인다
  const tail = Math.min(data.length, Math.round(0.02 * SOUND_RATE));
  return data.map((value, i) => (value / top) * loudest * Math.min(1, (data.length - 1 - i) / tail));
}
