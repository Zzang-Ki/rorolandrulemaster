/**
 * 칸에 적은 식. "3+5+6"처럼 카드 점수를 이어 더하거나 "5*2+3*1"처럼 곱해서 더한다.
 * 저장은 글자 그대로 하고 답은 볼 때마다 센다. 그래야 무엇을 더했는지 나중에도 보인다.
 */
export interface Term {
  value: number;
  /** 곱하기를 썼으면 앞 수와 뒤 수 */
  pair: [number, number];
}

const DIGITS = 6;
const LONGEST = 60;

export function termsOf(text: string): Term[] {
  return [...text.matchAll(/([+-]?)(\d+)(?:\*(\d+))?/g)].map(([, sign, a, b]) => {
    const left = Number(a) * (sign === "-" ? -1 : 1);
    const right = b === undefined ? 1 : Number(b);
    return { value: left * right, pair: [left, right] };
  });
}

export const calc = (text: string) => termsOf(text).reduce((sum, term) => sum + term.value, 0);

export const isSum = (text: string) => /\d[+\-*]/.test(text);

/** 숫자판에서 누른 것을 식에 덧붙인다. 말이 안 되는 차례로 누르면 그대로 둔다. */
export function type(text: string, key: string): string {
  if (key === "erase") return text.slice(0, -1);
  if (text.length >= LONGEST) return text;
  const last = text.at(-1) ?? "";
  if (/\d/.test(key)) {
    const digits = /\d*$/.exec(text)![0];
    if (digits.length >= DIGITS) return text;
    return digits === "0" ? text.slice(0, -1) + key : text + key;
  }
  if (key === "*") return /(^|[+-])\d+$/.test(text) ? `${text}*` : text;
  if (!text) return key === "-" ? "-" : text;
  if (last === "*") return text;
  if (/[+-]/.test(last)) return text.length === 1 ? (key === "-" ? "" : "") : text.slice(0, -1) + key;
  return text + key;
}

export const show = (text: string) => text.replaceAll("-", "−").replaceAll("*", "×");
export const minus = (value: number) => `${value}`.replace("-", "−");
