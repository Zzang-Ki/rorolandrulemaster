import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useStore } from "../app/store";
import { ko } from "../ko";
import { ART, thumbOf } from "./art";
import { Icon, type IconName } from "./Icon";
import type { Sound } from "../core/sounds";

const [L, M, R] = [7.6, 12, 16.4];
const PIPS = [
  [[M, M]],
  [[R, L], [L, R]],
  [[R, L], [M, M], [L, R]],
  [[L, L], [R, L], [L, R], [R, R]],
  [[L, L], [R, L], [M, M], [L, R], [R, R]],
  [[L, L], [R, L], [L, M], [R, M], [L, R], [R, R]],
];
/** 난이도를 주사위 눈으로 보여 준다 */
export const Die = ({ value, size = 36 }: { value: number; size?: number }) => (
  <Flat size={size} d={`M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3z${PIPS[value - 1].map(([x, y]) => `M${x - 1.8} ${y}a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0z`).join("")}`} />
);

const PICTO = {
  people: "M12 3a4.3 4.3 0 1 1 0 8.6A4.3 4.3 0 0 1 12 3zM12 13.2c4.6 0 8 2.8 8 6.6 0 .8-.6 1.2-1.3 1.2H5.3c-.7 0-1.3-.4-1.3-1.2 0-3.8 3.4-6.6 8-6.6z",
  sand: "M6.2 2.5h11.6a1.2 1.2 0 0 1 0 2.4H6.2a1.2 1.2 0 0 1 0-2.4zM6.2 19.1h11.6a1.2 1.2 0 0 1 0 2.4H6.2a1.2 1.2 0 0 1 0-2.4zM7 6.1h10v1.4c0 2.2-1.7 3.4-3.4 4.5 1.7 1.1 3.4 2.3 3.4 4.5v1.4H7v-1.4c0-2.2 1.7-3.4 3.4-4.5C8.7 10.9 7 9.7 7 7.5z",
};
/** 인원과 시간 앞에 붙는 아이콘 */
export const Picto = ({ name, size }: { name: keyof typeof PICTO; size: number }) => <Flat size={size} d={PICTO[name]} />;

/** 한 가지 색으로 납작하게 칠한 그림. 색은 글씨 색을 따른다. */
function Flat({ d, size }: { d: string; size: number }) {
  return <svg className="picto" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={d} /></svg>;
}

export const difficultyText = (value: number) => `${ko.filter.difficulty} ${value}, ${ko.filter.difficultyNames[value - 1]}`;

export function Logo({ height }: { height: number }) {
  return <img className="logo" src={ART.logo} alt={ko.app.name} style={{ height }} />;
}

export function Thumb({ gameId, size }: { gameId: string; size: number }) {
  const photo = useStore().photos.get(gameId);
  return <img className={`thumb${photo ? " photo" : ""}`} src={photo ?? thumbOf(gameId)} alt="" style={{ width: size, height: size }} />;
}

/** 아이콘이 하는 일에 맞는 버튼 소리 */
const TILE_SOUND: Partial<Record<IconName, Sound>> = { back: "back", x: "back", undo: "back", stop: "erase", erase: "erase", box: "card", ask: "card", cog: "card", trophy: "card", minus: "down", plus: "up" };

/** 아이콘과 이름이 함께 있는 버튼. 머리말과 이름 줄에 쓴다. */
export function Tile({ icon, children, onClick, disabled, label, dot }: { icon?: IconName; children?: ReactNode; onClick: () => void; disabled?: boolean; label?: string; dot?: boolean }) {
  return (
    <button type="button" className={`tile${children ? "" : " only-icon"}`} onClick={onClick} disabled={disabled} aria-label={label} data-sound={icon && TILE_SOUND[icon]}>
      {icon && <Icon name={icon} />}
      {children}
      {dot && <span className="new-dot" />}
    </button>
  );
}

export function Chip({ on, onClick, children, label, disabled }: { on: boolean; onClick: () => void; children: ReactNode; label?: string; disabled?: boolean }) {
  return (
    <button type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} aria-label={label} disabled={disabled} onClick={onClick}>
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
      <button type="button" className="round" data-sound="down" aria-label={`${label} 줄이기`} disabled={value <= min} onClick={() => to(value - step)}><Icon name="minus" /></button>
      <output className="stepper-value">{text ?? value}</output>
      <button type="button" className="round" data-sound="up" aria-label={`${label} 늘리기`} disabled={value >= max} onClick={() => to(value + step)}><Icon name="plus" /></button>
    </div>
  );
}

/** 누르면 바로 아래에 열리는 목록. 바깥을 누르거나 Esc를 누르면 닫힌다. */
export function Popover(props: { className: string; label?: string; button: (open: boolean) => ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => !ref.current?.contains(event.target as Node) && setOpen(false);
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="popover" ref={ref}>
      <button type="button" className={`${props.className}${open ? " open" : ""}`} aria-expanded={open} aria-label={props.label} onClick={() => setOpen(!open)}>
        {props.button(open)}
      </button>
      {open && <div className={`popover-panel ${props.align ?? "left"}`}>{props.children(() => setOpen(false))}</div>}
    </div>
  );
}

/** 게임 안쪽 화면의 틀: 게임 화면의 "로비"와 같은 자리에 "뒤로", 그 옆에 게임 이름과 메뉴 이름, 오른쪽에 버튼들 */
export function Page(props: { title: string; sub?: string; onBack: () => void; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <main className={`page ${props.className ?? ""}`}>
      <header className="page-head">
        <Tile icon="back" onClick={props.onBack}>{ko.common.back}</Tile>
        <div className="page-title">
          <h1>{props.title}</h1>
          {props.sub && <p>{props.sub}</p>}
        </div>
        {props.actions && <div className="page-actions">{props.actions}</div>}
      </header>
      <div className="page-body">{props.children}</div>
    </main>
  );
}

/** 설정 한 줄: 왼쪽에 이름과 짧은 설명, 오른쪽에 버튼이나 스위치 */
export function SettingRow({ title, body, children, status }: { title: string; body: string; children: ReactNode; status?: boolean }) {
  return (
    <div className="setting">
      <div className="setting-text">
        <h3>{title}</h3>
        <p role={status ? "status" : undefined}>{body}</p>
      </div>
      {children}
    </div>
  );
}

/** 켜고 끄는 스위치. 설정 줄의 오른쪽에 둔다. */
export function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" className="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
      <span>{on ? ko.common.on : ko.common.off}</span><i />
    </button>
  );
}

/** 그림과 짧은 말로 비어 있음을 알린다 */
export function Empty({ art, width, title, body, children }: { art?: keyof typeof ART; width?: number; title: string; body?: string; children?: ReactNode }) {
  return (
    <div className="empty">
      {art && <img src={ART[art]} alt="" style={{ width }} />}
      <h2>{title}</h2>
      {body && <p>{body}</p>}
      {children && <div className="empty-buttons">{children}</div>}
    </div>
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
  const outside = (event: React.MouseEvent) => (event.target === ref.current || (event.target as Element).classList.contains("stage")) && onClose();
  return (
    <dialog ref={ref} className="veil" aria-labelledby={id} onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={outside}>
      {/* 뜨는 창은 화면 틀 밖에 그려지므로 같은 크기의 틀을 한 번 더 둔다 */}
      <div className="stage">
        <div className={`sheet${wide ? " wide" : ""}`}>
          <header className="sheet-head">
            <h2 id={id}>{title}</h2>
            <Tile icon="x" onClick={onClose}>{ko.common.close}</Tile>
          </header>
          <div className="sheet-body">{children}</div>
        </div>
      </div>
    </dialog>
  );
}
