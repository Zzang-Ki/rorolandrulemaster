import { useEffect, useId, useRef, type ReactNode } from "react";
import { colorOf } from "../core/players";
import type { Genre, Player } from "../games/types";
import { ko } from "../ko";

export const GENRE_LOOK: Record<Genre, { icon: string; color: string }> = {
  전략: { icon: "♟️", color: "#C9DBFF" },
  카드: { icon: "🃏", color: "#FFD7D2" },
  "타일 놓기": { icon: "🧩", color: "#D5F0C2" },
  "경매·경제": { icon: "💰", color: "#FFE7A3" },
  협력: { icon: "🤝", color: "#BFEDE4" },
  "추리·심리": { icon: "🔍", color: "#E0D3FA" },
  "단어·연상": { icon: "💬", color: "#CDEBFA" },
  파티: { icon: "🎉", color: "#FFD3E6" },
  주사위: { icon: "🎲", color: "#FFDDBB" },
  "테마·모험": { icon: "🗺️", color: "#E9DCC0" },
};

const PIPS: Record<number, number[]> = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };

/** 난이도를 주사위 눈으로 보여 준다 */
export function Die({ value, size = 32 }: { value: number | null; size?: number }) {
  const label = value ? `${ko.filter.difficulty} ${value}, ${ko.filter.difficultyNames[value - 1]}` : `${ko.filter.difficulty} 모름`;
  return (
    <svg className="die" width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={label}>
      <rect x="2" y="2" width="36" height="36" rx="9" />
      {value ? (
        PIPS[value].map((spot) => <circle key={spot} cx={10 + ((spot - 1) % 3) * 10} cy={10 + Math.floor((spot - 1) / 3) * 10} r="3.6" />)
      ) : (
        <text x="20" y="28" textAnchor="middle">?</text>
      )}
    </svg>
  );
}

export function Chip({ on, onClick, children, label }: { on: boolean; onClick: () => void; children: ReactNode; label?: string }) {
  return (
    <button type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}

export function Stepper(props: { label: string; value: number; min: number; max: number; step?: number; text?: string; onChange: (value: number) => void }) {
  const { label, value, min, max, step = 1, text, onChange } = props;
  const to = (next: number) => onChange(Math.min(max, Math.max(min, next)));
  return (
    <div className="stepper" role="group" aria-label={label}>
      <span className="stepper-label">{label}</span>
      <button type="button" className="round" aria-label={`${label} 줄이기`} disabled={value <= min} onClick={() => to(value - step)}>−</button>
      <output className="stepper-value">{text ?? value}</output>
      <button type="button" className="round" aria-label={`${label} 늘리기`} disabled={value >= max} onClick={() => to(value + step)}>+</button>
    </div>
  );
}

export function PlayerTag({ player, big }: { player: Player; big?: boolean }) {
  const color = colorOf(player.color);
  return (
    <span className={`player-tag${big ? " big" : ""}`}>
      <span className="player-dot" style={{ background: color.value }} title={color.name} />
      {player.name}
    </span>
  );
}

export function Page(props: { title: ReactNode; onBack: () => void; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <main className={`page ${props.className ?? ""}`}>
      <header className="page-head">
        <button type="button" className="button back" onClick={props.onBack}>
          <span aria-hidden="true">←</span> {ko.common.back}
        </button>
        <h1>{props.title}</h1>
        <div className="page-actions">{props.actions}</div>
      </header>
      <div className="page-body">{props.children}</div>
    </main>
  );
}

/** 가운데 뜨는 창. 닫으면 보던 자리로 돌아간다. */
export function Sheet({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal?.();
    return () => dialog?.close?.();
  }, []);
  return (
    <dialog
      ref={ref}
      className={`sheet${wide ? " wide" : ""}`}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="sheet-inner">
        <header className="sheet-head">
          <h2 id={id}>{title}</h2>
          <button type="button" className="round" aria-label={ko.common.close} onClick={onClose}>✕</button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
