import { expect, it } from "vitest";
import { makeSound, SOUND_RATE, SOUNDS } from "./sounds";

it.each(SOUNDS)("%s: 늦지 않게 시작하고, 찢어지지 않고, 조용히 끝난다", (name) => {
  const wave = makeSound(name);
  const loud = wave.map(Math.abs);
  const top = Math.max(...loud);
  expect(top).toBeGreaterThan(0.1);
  expect(top).toBeLessThan(0.6);
  expect(loud.findIndex((value) => value > 0.005) / SOUND_RATE).toBeLessThan(0.012);
  expect(loud.at(-1)).toBeLessThan(0.001);
});

it("자주 누르는 소리는 0.2초를 넘지 않고, 이긴 소리보다 작다", () => {
  const top = (name: (typeof SOUNDS)[number]) => Math.max(...makeSound(name).map(Math.abs));
  for (const name of ["tap", "on", "off", "up", "down", "key"] as const) {
    expect(makeSound(name).length / SOUND_RATE).toBeLessThanOrEqual(0.2);
    expect(top(name)).toBeLessThan(top("win"));
  }
});

it("같은 소리는 늘 똑같이 만들어지고, 소리마다 다르다", () => {
  expect(makeSound("start")).toEqual(makeSound("start"));
  expect(new Set(SOUNDS.map((name) => makeSound(name).slice(0, 2000).join())).size).toBe(SOUNDS.length);
});

it("자주 누르는 소리는 길게 울리지 않는다(오락실의 삑 소리가 되지 않게)", () => {
  for (const name of ["tap", "on", "off", "up", "down", "key"] as const) {
    const loud = makeSound(name).map(Math.abs);
    const top = Math.max(...loud);
    const last = loud.findLastIndex((value) => value > top / 10);
    expect((last - loud.indexOf(top)) / SOUND_RATE, name).toBeLessThan(0.035);
  }
});
