import { expect, it } from "vitest";
import { makeSound, SOUND_RATE, SOUNDS, type Sound } from "./sounds";

const loudest = (name: Sound) => makeSound(name).reduce((top, value) => Math.max(top, Math.abs(value)), 0);

it.each(SOUNDS)("%s: 늦지 않게 시작하고, 찢어지지 않고, 조용히 끝난다", (name) => {
  const loud = makeSound(name).map(Math.abs);
  const top = loudest(name);
  expect(top).toBeGreaterThan(0.1);
  expect(top).toBeLessThan(0.6);
  expect(loud.findIndex((value) => value > 0.005) / SOUND_RATE).toBeLessThan(0.012);
  expect(loud.at(-1)).toBeLessThan(0.001);
});

it("자주 누르는 소리는 울림까지 0.45초를 넘지 않고, 이긴 소리보다 작다", () => {
  for (const name of ["tap", "on", "off", "up", "down", "key"] as const) {
    expect(makeSound(name).length / SOUND_RATE, name).toBeLessThanOrEqual(0.45);
    expect(loudest(name), name).toBeLessThan(loudest("win"));
  }
});

it("같은 소리는 늘 똑같이 만들어지고, 소리마다 다르다", () => {
  expect(makeSound("start")).toEqual(makeSound("start"));
  expect(new Set(SOUNDS.map((name) => makeSound(name).slice(0, 2000).join())).size).toBe(SOUNDS.length);
});
