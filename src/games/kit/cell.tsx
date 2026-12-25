import type { Field, Value, View } from "./define";
import { calc, isSum, minus } from "./calc";
import { numberOf } from "./score";
import { Icon } from "../../ui/Icon";

/** 칸 안에 보여 줄 짧은 말. 비었으면 null */
export function cellText(field: Field, value: Value | undefined, view: View, id: string | null): React.ReactNode {
  if (field.kind === "auto") return typeof field.points === "function" && id ? minus(field.points(view.of(id), view, id)) : null;
  if (value === undefined || value === "" || value === false) return null;
  switch (field.kind) {
    case "number":
    case "count":
      return typeof value === "string" ? (value === "-" ? "−" : minus(calc(value))) : minus(numberOf(value));
    case "toggle":
      return <Icon name="check" size={34} />;
    case "choice":
      return field.choices?.find((one) => one.id === value)?.label;
    case "parts": {
      const parts = value as Record<string, number>;
      return field.parts!.some((one) => parts[one.id]) ? field.parts!.map((one) => parts[one.id] ?? 0).join("·") : null;
    }
    case "picks":
      return (value as string[]).length ? field.choices!.filter((one) => (value as string[]).includes(one.id)).map((one) => one.label).join(" ") : null;
    case "people":
    case "order":
      return (value as string[]).map(view.name).join(", ") || null;
  }
}

/** 적은 값이 그대로 점수인 칸에는 점수를 한 번 더 쓰지 않는다 */
export const plainPoints = (field: Field) => (field.kind === "number" || field.kind === "count") && (field.points === undefined || field.points === 1);

export { isSum };
