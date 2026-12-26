/**
 * 버튼 소리. 옛날 오락실 기계의 소리칩처럼 전부 여기서 계산해 만든다(녹음 파일이 없어 오프라인에서도 난다).
 * 높이와 크기가 1초에 60번씩만 바뀌고, 크기는 16단계뿐이고, 짧은 울림을 얹는다.
 * 가락은 모두 새로 지었다. 알려진 게임의 소리를 따라 만들지 않는다.
 */
export const SOUND_RATE = 48_000;

/** 네모파와 잡음이 지저분해지지 않게 네 배로 촘촘히 만들어 줄인다 */
const OVER = 4;
const RATE = SOUND_RATE * OVER;
const FRAME = RATE / 60;
/** 기계 전체의 음 높이(반음) */
const SHIFT = -5;
const LOUDEST = 0.36;
const ECHO = { after: 0.085, level: 0.28 };

/** bell: 쇠 느낌의 앞소리, reed: 얇은 네모파 뒷소리, bass: 계단진 세모파, noise: 북과 폭발 */
type Wave = "bell" | "reed" | "bass" | "noise";
/** [음 높이(미디 번호, 0은 쉼), 길이(프레임), 크기 0~15, 프레임마다 줄어드는 크기] */
type Note = [pitch: number, frames: number, loud: number, fall?: number];

class Machine {
  readonly data: Float32Array;
  constructor(frames: number) {
    this.data = new Float32Array(Math.round((frames / 60 + 0.18) * RATE));
  }

  /** bend는 프레임마다 미끄러지는 반음, vibrato는 길게 끌 때 떨리는 폭 */
  voice(from: number, wave: Wave, notes: Note[], { gain = 1, bend = 0, vibrato = 0 } = {}) {
    const { data } = this;
    let i = Math.round(from * FRAME);
    let [phase, bits, hold, level] = [0, 1, 0, 0];
    for (const [pitch, frames, loud, fall = 0] of notes) {
      const length = Math.round(frames * FRAME);
      for (let frame = 0; frame * FRAME < length; frame++) {
        // 높이와 크기는 프레임이 바뀔 때만 달라진다
        const target = pitch ? Math.max(0, Math.round(loud - fall * frame)) / 15 : 0;
        const shake = vibrato && frame > 8 ? vibrato * Math.sin(frame * 0.75) : 0;
        const midi = pitch + (wave === "noise" ? 0 : SHIFT) + bend * frame + shake;
        const step = (440 * 2 ** ((midi - 69) / 12)) / RATE;
        const end = Math.min(length, (frame + 1) * FRAME);
        for (let j = frame * FRAME; j < end && i < data.length; j++, i++) {
          level += (target - level) * 0.02;
          phase = (phase + step) % 1;
          let y: number;
          if (wave === "noise") {
            for (hold += step * 8; hold >= 1; hold--) bits = (bits >> 1) | (((bits ^ (bits >> 1)) & 1) << 14);
            y = bits & 1 ? 0.8 : -0.8;
          } else if (wave === "bell") {
            const metal = 0.5 + 2.2 * Math.exp((-14 * j) / RATE);
            y = 1.25 * Math.sin(2 * Math.PI * phase + metal * Math.sin(4 * Math.PI * phase));
          } else if (wave === "bass") y = (Math.round((phase < 0.5 ? phase * 4 - 1 : 3 - phase * 4) * 7.5) / 7.5) * 1.5;
          else y = phase < 0.125 ? 1.75 : -0.25;
          data[i] += y * level * gain;
        }
      }
    }
  }

  /** 날카로운 끝을 깎고, 원래 속도로 줄이고, 울림을 얹고, 크기를 맞춘다 */
  finish(peak: number): Float32Array {
    const x = this.data;
    const soften = (cut: number) => 1 - Math.exp((-2 * Math.PI * cut) / RATE);
    const [low, high] = [soften(9000), soften(16_000)];
    let [a, b, c, d] = [0, 0, 0, 0];
    for (let i = 0; i < x.length; i++) {
      a += low * (x[i] - a);
      b += low * (a - b);
      c += high * (b - c);
      x[i] = d += high * (c - d);
    }
    const out = new Float32Array(Math.floor(x.length / OVER));
    let [y, before] = [0, 0];
    for (let i = 0; i < out.length; i++) {
      const now = x[i * OVER];
      out[i] = y = now - before + 0.996 * y;
      before = now;
    }
    const delay = Math.round(ECHO.after * SOUND_RATE);
    for (let i = delay; i < out.length; i++) out[i] += out[i - delay] * ECHO.level;
    const top = out.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
    for (let i = 0; i < out.length; i++) out[i] *= (peak / top) * Math.min(1, (out.length - 1 - i) / 480);
    return out;
  }
}

/** 음을 차례로 짧게 밟고 마지막 음만 줄어들며 끝난다 */
const run = (pitches: number[], frames: number, loud: number, last: number): Note[] =>
  pitches.map((pitch, i) => (i === pitches.length - 1 ? [pitch, last, loud, loud / last] : [pitch, frames, loud]));

type Score = [frames: number, loud: number, play: (m: Machine) => void];

/** 소리마다 [길이(프레임), 크기(이긴 소리가 1), 악보] */
const SCORES = {
  /** 보통 버튼: 톡 */
  tap: [5, 0.7, (m) => m.voice(0, "bell", [[79, 1, 12], [84, 3, 11, 3.5]])],
  /** 열기: 네 음이 또르르 올라간다 */
  card: [15, 0.8, (m) => m.voice(0, "bell", run([67, 72, 76, 79], 2, 11, 8))],
  /** 고르기와 풀기: 올라가면 켜짐, 내려가면 꺼짐 */
  on: [10, 0.8, (m) => m.voice(0, "bell", run([76, 84], 3, 12, 6))],
  off: [10, 0.7, (m) => m.voice(0, "bell", run([79, 71], 3, 11, 6))],
  back: [13, 0.75, (m) => m.voice(0, "bell", run([79, 74, 67], 3, 11, 6))],
  /** 점수: 동전을 먹고, 떨어뜨린다 */
  up: [15, 0.85, (m) => m.voice(0, "bell", [[79, 3, 12], [88, 11, 13, 1.2]])],
  down: [12, 0.75, (m) => m.voice(0, "bell", [[76, 11, 12, 1.1]], { bend: -1.3 })],
  key: [4, 0.6, (m) => m.voice(0, "bell", [[84, 3, 11, 3.6]])],
  save: [30, 0.9, (m) => {
    m.voice(0, "bell", run([72, 79, 76, 84], 4, 12, 17));
    m.voice(12, "reed", [[76, 16, 8, 0.5]], { gain: 0.6 });
  }],
  /** 게임 시작: 한 판 시작을 알리는 짧은 팡파르 */
  start: [66, 1, (m) => {
    m.voice(0, "bell", [[72, 4, 13], [0, 2, 0], [72, 4, 13], [76, 6, 13], [79, 6, 13], [77, 6, 13], [81, 6, 13], [84, 30, 14, 0.5]], { vibrato: 0.25 });
    m.voice(22, "reed", [[72, 6, 8], [77, 6, 8], [76, 30, 9, 0.32]], { gain: 0.6 });
    m.voice(0, "bass", [[48, 10, 14], [48, 12, 14], [53, 12, 14], [48, 26, 14, 0.5]], { gain: 0.8 });
    m.voice(0, "noise", [[90, 3, 5, 2], [0, 7, 0], [90, 3, 5, 2], [0, 9, 0], [90, 3, 5, 2], [0, 9, 0], [96, 10, 7, 0.7]], { gain: 0.5 });
  }],
  /** 지우기: 펑 하고 꺼진다 */
  erase: [26, 0.9, (m) => {
    m.voice(0, "noise", [[84, 7, 11, 0.8], [76, 8, 8, 0.6], [69, 9, 5, 0.5]], { gain: 0.8 });
    m.voice(0, "bell", [[67, 24, 10, 0.42]], { gain: 0.8, bend: -1.1 });
  }],
  /** 이긴 화면 */
  win: [150, 1, (m) => {
    m.voice(0, "bell", [[79, 6, 13], [76, 6, 12], [79, 6, 13], [84, 14, 13, 0.3], [81, 6, 13], [84, 6, 13], [86, 6, 13], [88, 14, 13, 0.3], [86, 7, 13], [91, 7, 13], [96, 60, 14, 0.24]], { vibrato: 0.3 });
    m.voice(18, "reed", [[76, 14, 8, 0.2], [77, 18, 8], [79, 14, 8, 0.2], [79, 14, 8], [84, 60, 9, 0.16]], { gain: 0.6 });
    m.voice(0, "bass", [[60, 9, 14], [55, 9, 14], [60, 14, 14], [53, 9, 14], [57, 9, 14], [55, 14, 14], [55, 7, 14], [59, 7, 14], [48, 50, 14, 0.27]], { gain: 0.85 });
    m.voice(0, "noise", Array.from({ length: 11 }, (_, i): Note[] => [i % 2 ? [98, 3, 6, 2] : [88, 3, 8, 2], [0, 4.2, 0]]).flat(), { gain: 0.45 });
    m.voice(78, "noise", [[96, 24, 8, 0.34]], { gain: 0.5 });
  }],
  /** 아무도 못 이긴 화면 */
  end: [60, 0.9, (m) => {
    m.voice(0, "bell", [[79, 7, 12], [76, 7, 12], [77, 7, 12], [74, 7, 12], [72, 28, 13, 0.42]], { vibrato: 0.25 });
    m.voice(28, "reed", [[64, 28, 8, 0.28]], { gain: 0.6 });
    m.voice(0, "bass", [[48, 14, 13], [55, 14, 13], [48, 28, 13, 0.45]], { gain: 0.8 });
  }],
} satisfies Record<string, Score>;

export type Sound = keyof typeof SCORES;
export const SOUNDS = Object.keys(SCORES) as Sound[];

export function makeSound(name: Sound): Float32Array {
  const [frames, loud, score] = SCORES[name];
  const machine = new Machine(frames);
  score(machine);
  return machine.finish(LOUDEST * loud);
}
