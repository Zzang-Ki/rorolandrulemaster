import { useSyncExternalStore } from "react";
import { makeSound, SOUND_RATE, SOUNDS, type Sound } from "../core/sounds";

const KEY = "rulma-sound";
/** 이만큼 아무것도 안 누르면 소리 장치를 쉬게 해서 배터리를 아낀다 */
const REST_AFTER = 20_000;
/** 같은 소리가 이보다 빨리 이어지면 조금씩 작게 낸다 */
const QUICK = 160;
/** 한꺼번에 겹쳐 나는 소리의 최대 개수 */
const MOST = 6;

// ───────── 켜고 끄기 ─────────

const read = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
let on = read();
const listeners = new Set<() => void>();

export function setSoundOn(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    // 저장이 막혀 있으면 이번에만 바뀐다
  }
  if (next) play("on");
  else void context?.suspend().catch(() => {});
  listeners.forEach((listener) => listener());
}

export const useSoundOn = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, () => on);

// ───────── 어떤 버튼에 어떤 소리 ─────────

const HAS_SOUND = "button, a[href], [data-sound], input[type=date]";

/** 누른 곳에 맞는 소리. 버튼에 data-sound가 있으면 그것이 먼저고, 없으면 버튼의 모양과 상태로 고른다. */
export function soundOf(target: EventTarget | null): Sound | null {
  const button = target instanceof Element ? target.closest(HAS_SOUND) : null;
  if (!button || (button as HTMLButtonElement).disabled) return null;
  const chosen = (button as HTMLElement).dataset.sound;
  if (chosen) return SOUNDS.includes(chosen as Sound) ? (chosen as Sound) : null;
  // 누르기 직전의 상태라서, 켜져 있었으면 이제 꺼진다
  const state = button.getAttribute("aria-pressed") ?? button.getAttribute("aria-checked");
  if (state) return state === "true" ? "off" : "on";
  const open = button.getAttribute("aria-expanded");
  if (open) return open === "true" ? "off" : "card";
  if (button.matches(".danger")) return "erase";
  if (button.matches(".card, .action, .play-row, .finder-panel button, a")) return "card";
  if (button.closest(".keypad, .kit-keys")) return "key";
  if (button.matches(".primary")) return "save";
  return "tap";
}

// ───────── 내기 ─────────

let context: AudioContext | null = null;
let output: AudioNode | null = null;
let rest: ReturnType<typeof setTimeout> | undefined;
let playing = 0;
let last: { name: Sound; at: number; level: number } | null = null;
const made = new Map<Sound, Float32Array>();
const buffers = new Map<Sound, AudioBuffer>();

const waves = (name: Sound) => {
  const data = made.get(name) ?? makeSound(name);
  made.set(name, data);
  return data;
};

/** 처음 누를 때 늦지 않게, 화면이 한가할 때 소리를 하나씩 미리 만들어 둔다 */
function prepare() {
  const next = SOUNDS.find((name) => !made.has(name));
  if (!next) return;
  waves(next);
  setTimeout(prepare, 30);
}

function wake(): AudioContext | null {
  if (typeof AudioContext === "undefined") return null;
  if (!context) {
    // 듣던 음악을 멈추지 않고 섞이게 한다(지원하는 브라우저에서만)
    const session = (navigator as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "ambient";
    context = new AudioContext({ latencyHint: "interactive" });
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -9;
    limiter.ratio.value = 8;
    limiter.attack.value = 0.002;
    limiter.connect(context.destination);
    output = limiter;
  }
  clearTimeout(rest);
  rest = setTimeout(() => void context?.suspend().catch(() => {}), REST_AFTER);
  if (context.state !== "running") void context.resume().catch(() => {});
  return context;
}

export function play(name: Sound, wait = 0) {
  if (!on || document.hidden) return;
  try {
    const audio = wake();
    if (!audio || playing >= MOST) return;
    const now = performance.now();
    const quick = last?.name === name && now - last.at < QUICK;
    if (quick && now - last!.at < 25) return;
    // 빠르게 이어 누르면 앞 소리를 끊지 않고 겹치되, 갈수록 작게(반까지만)
    const level = quick ? Math.max(0.5, last!.level * 0.88) : 1;
    last = { name, at: now, level };

    let buffer = buffers.get(name);
    if (!buffer) {
      const data = waves(name);
      buffer = audio.createBuffer(1, data.length, SOUND_RATE);
      buffer.getChannelData(0).set(data);
      buffers.set(name, buffer);
    }
    const ready = buffer;
    const start = () => {
      const source = audio.createBufferSource();
      source.buffer = ready;
      // 똑같은 소리만 되풀이되면 기계 같아서 높이를 아주 조금씩 흔든다
      if (name !== "win" && name !== "end") source.playbackRate.value = 0.975 + Math.random() * 0.05;
      const gain = audio.createGain();
      gain.gain.value = level;
      source.connect(gain).connect(output!);
      playing++;
      source.onended = () => { playing--; };
      source.start(audio.currentTime + wait);
    };
    if (audio.state === "running") start();
    // 막 깨어나는 중이면 깨어난 뒤에 내고, 너무 늦었으면 내지 않는다
    else void audio.resume().then(() => { if (on && performance.now() - now < 400) start(); }, () => {});
  } catch (error) {
    console.warn("소리를 내지 못했다", error); // 소리 때문에 버튼이 안 눌리면 안 된다
  }
}

export function startSound() {
  setTimeout(prepare, 800);
  // 손이 닿는 순간 장치를 깨우고, 소리는 눌림이 확정될 때 낸다. 목록을 밀 때는 소리가 나지 않는다.
  document.addEventListener("pointerdown", (event) => {
    if (on && navigator.userActivation?.hasBeenActive !== false && soundOf(event.target)) wake();
  }, { capture: true, passive: true });
  document.addEventListener("click", (event) => {
    if (!event.isTrusted) return; // 코드가 대신 누른 것(파일 고르기, 내려받기)
    const sound = soundOf(event.target);
    if (sound) play(sound);
  }, true);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void context?.suspend().catch(() => {});
  });
}
