/**
 * 버튼 소리. 녹음 파일 없이 전부 여기서 계산해 만든다(남의 소리를 쓰지 않아 저작권 걱정이 없고 오프라인에서도 난다).
 * 콘셉트는 펠트 깐 테이블 위의 물건: 나무 말, 칩, 카드, 주사위. 짧고 낮고 눌린 소리로.
 *
 * 삑삑거리는 오락실 소리가 되지 않게 지키는 것:
 * - 음 하나를 길게 울리지 않는다. 짧은 잡음으로 여러 울림을 한꺼번에 때리고 바로 멎게 한다.
 * - 올라가고 내려가는 가락으로 뜻을 전하지 않는다. 무게와 단단함으로 구분한다.
 * - 날카로운 높은 소리는 깎고, 작은 방의 울림을 아주 조금 섞는다.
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

/** 물건마다 다른 울림: [높이 배수, 세기, 멎는 빠르기 배수] */
type Body = [number, number, number][];
const WOOD: Body = [[1, 1, 1], [1.62, 0.7, 0.8], [2.31, 0.55, 0.62], [3.17, 0.4, 0.48], [4.28, 0.3, 0.36], [5.6, 0.2, 0.28], [7.3, 0.12, 0.2]];
const CLAY: Body = [[1, 0.8, 1], [1.37, 1, 0.9], [1.83, 0.75, 0.8], [2.46, 0.6, 0.62], [3.12, 0.35, 0.5]];

class Tape {
  readonly data: Float32Array;
  readonly rng: Rng;
  constructor(seconds: number, seed: number) {
    this.data = new Float32Array(Math.round(seconds * SOUND_RATE));
    this.rng = seeded(seed);
  }

  /**
   * 물건이 한 번 닿는 소리. pitch는 물건의 크기, damp는 멎는 데 걸리는 시간(초), soft는 닿는 면의 부드러움(초, 길수록 뭉툭).
   */
  knock(at: number, body: Body, pitch: number, gain: number, damp: number, soft: number) {
    const from = Math.round(at * SOUND_RATE);
    const hit = Math.max(8, Math.round(soft * SOUND_RATE));
    const push = Array.from({ length: hit }, (_, i) => Math.sin((Math.PI * i) / hit) ** 2 * (0.55 + 0.9 * (this.rng() - 0.5)));
    const total = push.reduce((sum, value) => sum + value, 0);
    for (const [ratio, level, speed] of body) {
      const angle = (2 * Math.PI * pitch * ratio * (0.97 + this.rng() * 0.06)) / SOUND_RATE;
      if (angle > 2) continue;
      const keep = Math.exp(-1 / (damp * speed * SOUND_RATE));
      const [a, b, scale] = [2 * keep * Math.cos(angle), keep * keep, (Math.sin(angle) * level * gain * 3) / total];
      const end = Math.min(this.data.length, from + hit + Math.round(damp * speed * 8 * SOUND_RATE));
      let [y1, y2] = [0, 0];
      for (let i = from; i < end; i++) {
        const y = a * y1 - b * y2 + (i - from < hit ? push[i - from] * scale : 0);
        y2 = y1;
        y1 = y;
        this.data[i] += y;
      }
    }
  }

  /** 종이나 펠트가 스치는 소리. from에서 to 높이로 옮겨 가고, 결이 고르지 않다 */
  brush(at: number, seconds: number, gain: number, from: number, to: number, peak = 0.5) {
    const start = Math.round(at * SOUND_RATE);
    const length = Math.min(this.data.length - start, Math.round(seconds * SOUND_RATE));
    let [low, band, low2, band2, grain, aim] = [0, 0, 0, 0, 1, 1];
    for (let i = 0; i < length; i++) {
      const x = i / length;
      if (i % 90 === 0) aim = 0.45 + this.rng() * 0.75;
      grain += (aim - grain) * 0.02;
      const f = 2 * Math.sin((Math.PI * (from + (to - from) * x)) / SOUND_RATE);
      low += f * band;
      band += f * (this.rng() * 2 - 1 - low - 1.3 * band);
      low2 += f * 0.55 * band2;
      band2 += f * 0.55 * (this.rng() * 2 - 1 - low2 - 1.3 * band2);
      const shape = x < peak ? Math.sin((Math.PI / 2) * (x / peak)) ** 2 : Math.cos((Math.PI / 2) * ((x - peak) / (1 - peak))) ** 2;
      this.data[start + i] += gain * grain * shape * (band * 0.6 + band2 * 0.7);
    }
  }

  /** 펠트를 댄 피아노처럼 둥근 음. 이긴 화면에서만 쓴다 */
  felt(at: number, pitch: number, gain: number, long: number) {
    const from = Math.round(at * SOUND_RATE);
    for (const [n, level] of [[1, 1], [2, 0.32], [3, 0.12], [4, 0.05]]) {
      for (const bend of [-0.0011, 0.0009]) {
        const step = (2 * Math.PI * pitch * n * (1 + bend + 0.0002 * n * n)) / SOUND_RATE;
        const phase = this.rng() * Math.PI;
        const fall = Math.exp(-(n ** 0.8) / (long * SOUND_RATE));
        const rise = Math.exp(-1 / (0.007 * SOUND_RATE));
        const turn = 2 * Math.cos(step);
        let [now, before, loud, quiet] = [Math.sin(phase), Math.sin(phase - step), 0.5 * gain * level, 1];
        for (let i = from; i < this.data.length; i++) {
          this.data[i] += loud * (1 - quiet) * now;
          [now, before] = [turn * now - before, now];
          loud *= fall;
          quiet *= rise;
        }
      }
    }
    this.brush(at, 0.03, gain * 0.12, 900, 500, 0.2);
  }

  /** 작은 방의 울림을 wet만큼 섞고, cut보다 높은 소리를 부드럽게 깎는다 */
  finish(wet: number, cut: number) {
    const dry = this.data.slice();
    for (const [delay, keep] of [[0.0113, 0.58], [0.0171, 0.55], [0.0237, 0.52], [0.0297, 0.48]]) {
      const size = Math.round(delay * SOUND_RATE);
      const loop = new Float32Array(size);
      let dull = 0;
      for (let i = 0; i < dry.length; i++) {
        const out = loop[i % size];
        dull += 0.22 * (out - dull);
        loop[i % size] = dry[i] + dull * keep;
        this.data[i] += out * wet * 0.5;
      }
    }
    const pull = 1 - Math.exp((-2 * Math.PI * cut) / SOUND_RATE);
    const hold = Math.exp((-2 * Math.PI * 110) / SOUND_RATE);
    let [one, two, before, high] = [0, 0, 0, 0];
    for (let i = 0; i < this.data.length; i++) {
      one += pull * (this.data[i] - one);
      two += pull * (one - two);
      high = hold * (high + two - before);
      before = two;
      this.data[i] = high;
    }
  }

  /** 나무 말을 펠트 위에 톡. weight가 클수록 묵직하다 */
  piece(at: number, weight: number, gain: number) {
    this.knock(at, WOOD, 520 / weight, gain, 0.0085 * weight, 0.0016 * weight);
    this.knock(at + 0.011 * weight, WOOD, 610 / weight, gain * 0.16, 0.006, 0.0012);
  }
  /** 도톰한 칩을 내려놓는 소리. 딱 소리 밑에 테이블의 낮은 울림이 있다 */
  chip(at: number, gain: number, bright = 1) {
    this.knock(at, CLAY, 1650 * bright, gain, 0.0048, 0.0007);
    this.knock(at + 0.001, WOOD, 420, gain * 0.42, 0.008, 0.002);
    this.knock(at + 0.019, CLAY, 1750 * bright, gain * 0.2, 0.0034, 0.0007);
  }
  /** 카드 한 장 */
  card(at: number, gain: number, out = false) {
    if (out) this.brush(at, 0.085, gain, 3000, 1500, 0.18);
    else this.brush(at, 0.075, gain, 2000, 3300, 0.4);
    this.knock(at + (out ? 0.07 : 0.066), WOOD, 460, gain * 0.13, 0.006, 0.003);
  }
}

/** [길이(초), 크기, 방 울림, 만드는 법]. 크기는 가장 큰 순간의 세기(1이 한계)다. 자주 나는 소리일수록 작다. */
type Recipe = [number, number, number, (s: Tape) => void];
const RECIPES = {
  /** 보통 누르기 */
  tap: [0.16, 0.26, 0.1, (s) => s.piece(0, 1, 1)],
  /** 게임이나 메뉴 열기: 카드를 밀어 놓음 */
  card: [0.22, 0.24, 0.12, (s) => s.card(0, 1)],
  /** 고르기: 칩을 단단하게 놓음 */
  on: [0.17, 0.3, 0.1, (s) => s.chip(0, 1)],
  /** 고른 것 풀기: 칩을 살짝 듦 */
  off: [0.15, 0.17, 0.1, (s) => s.chip(0, 1, 0.8)],
  /** 뒤로, 닫기, 되돌리기: 카드를 도로 당김 */
  back: [0.22, 0.2, 0.12, (s) => s.card(0, 1, true)],
  /** 점수 올리기, 내리기: 말을 한 칸 옮김. 내릴 때가 조금 더 뭉툭하다 */
  up: [0.13, 0.25, 0.07, (s) => s.piece(0, 0.86, 1)],
  down: [0.14, 0.23, 0.07, (s) => s.piece(0, 1.16, 1)],
  /** 숫자판 */
  key: [0.1, 0.18, 0.06, (s) => s.piece(0, 0.92, 1)],
  /** 저장, 다음으로: 칩 더미를 탁 내려놓음 */
  save: [0.28, 0.36, 0.16, (s) => { s.chip(0, 0.55); s.chip(0.034, 1, 0.94); s.piece(0.035, 1.5, 0.6); }],
  /** 게임 시작: 펠트 위로 주사위를 짧게 굴림 */
  start: [0.62, 0.32, 0.14, (s) => {
    for (const [at, gain] of [[0, 0.9], [0.052, 0.55], [0.098, 0.75], [0.171, 0.5], [0.232, 0.38], [0.318, 0.3], [0.372, 0.16]]) {
      s.knock(at, CLAY, 1250 + s.rng() * 350, gain * 0.9, 0.0045, 0.0008);
      s.knock(at + 0.001, WOOD, 330 + s.rng() * 70, gain * 0.5, 0.01, 0.0026);
    }
    s.brush(0, 0.4, 0.1, 1100, 700, 0.15);
  }],
  /** 지우기, 빼기, 그만두기: 판을 손으로 쓸어 냄 */
  erase: [0.32, 0.26, 0.12, (s) => { s.brush(0, 0.2, 1, 2300, 900, 0.16); s.piece(0.165, 1.6, 0.35); }],
  /** 이긴 사람이 나올 때: 펠트 피아노 화음 하나가 은은하게 */
  win: [2.4, 0.4, 0.3, (s) => [[0, 293.66, 0.7], [0.028, 440, 0.8], [0.056, 554.37, 0.62], [0.09, 659.25, 0.6], [0.13, 880, 0.34]].forEach(([at, pitch, gain]) => s.felt(at, pitch, gain, 0.75))],
  /** 아무도 못 이겼을 때: 낮은 두 음 */
  end: [1.6, 0.3, 0.28, (s) => { s.felt(0, 293.66, 0.8, 0.5); s.felt(0.03, 349.23, 0.55, 0.45); }],
} satisfies Record<string, Recipe>;

export type Sound = keyof typeof RECIPES;
export const SOUNDS = Object.keys(RECIPES) as Sound[];

/** 소리 하나를 만든다. -1~1 사이 값의 줄 */
export function makeSound(name: Sound): Float32Array {
  const [seconds, loudest, room, build]: Recipe = RECIPES[name];
  return render(seconds, loudest, room, build, SOUNDS.indexOf(name) + 11);
}

function render(seconds: number, loudest: number, room: number, build: (s: Tape) => void, seed: number): Float32Array {
  const tape = new Tape(seconds, seed);
  build(tape);
  tape.finish(room, 5200);
  const { data } = tape;
  const top = data.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
  // 끝이 뚝 끊기며 튀지 않게 마지막을 부드럽게 줄인다
  const tail = Math.round(Math.min(seconds * 0.25, 0.4) * SOUND_RATE);
  return data.map((value, i) => (value / top) * loudest * Math.min(1, (data.length - 1 - i) / tail));
}
