import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useStore } from "../app/store";
import { ko } from "../ko";
import { ART, thumbOf } from "./art";
import { Icon, type IconName } from "./Icon";

const PIPS: Record<number, number[]> = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };

/** 난이도를 주사위 눈으로 보여 준다 */
export function Die({ value, size = 32 }: { value: number; size?: number }) {
  return (
    <svg className="die" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect className="die-edge" x="1" y="2" width="38" height="38" rx="11" />
      <rect className="die-face" x="1" y="0" width="38" height="37" rx="11" />
      {PIPS[value].map((spot) => <circle key={spot} cx={10 + ((spot - 1) % 3) * 10} cy={9 + Math.floor((spot - 1) / 3) * 9.6} r="3.9" />)}
    </svg>
  );
}

export const difficultyText = (value: number) => `${ko.filter.difficulty} ${value}, ${ko.filter.difficultyNames[value - 1]}`;

export function Logo({ height }: { height: number }) {
  return <img className="logo" src={ART.logo} alt={ko.app.name} style={{ height }} />;
}

export function Thumb({ gameId, size }: { gameId: string; size: number }) {
  const photo = useStore().photos.get(gameId);
  return <img className={`thumb${photo ? " photo" : ""}`} src={photo ?? thumbOf(gameId)} alt="" style={{ width: size, height: size }} />;
}

/** 아이콘과 이름이 함께 있는 버튼. 머리말과 이름 줄에 쓴다. */
export function Tile({ icon, children, onClick, disabled, label, dot }: { icon?: IconName; children?: ReactNode; onClick: () => void; disabled?: boolean; label?: string; dot?: boolean }) {
  return (
    <button type="button" className={`tile${children ? "" : " only-icon"}`} onClick={onClick} disabled={disabled} aria-label={label}>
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
      <button type="button" className="round" aria-label={`${label} 줄이기`} disabled={value <= min} onClick={() => to(value - step)}><Icon name="minus" /></button>
      <output className="stepper-value">{text ?? value}</output>
      <button type="button" className="round" aria-label={`${label} 늘리기`} disabled={value >= max} onClick={() => to(value + step)}><Icon name="plus" /></button>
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

/** 게임 안쪽 화면의 틀: 작은 그림, 이름, 지금 하는 일, 오른쪽 버튼들 */
export function Page(props: { gameId?: string; title: string; sub?: string; onBack: () => void; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <main className={`page ${props.className ?? ""}`}>
      <header className="page-head">
        {props.gameId !== undefined && <Thumb gameId={props.gameId} size={76} />}
        <div className="page-title">
          <h1>{props.title}</h1>
          {props.sub && <p>{props.sub}</p>}
        </div>
        <div className="page-actions">
          {props.actions}
          <Tile icon="x" onClick={props.onBack}>{ko.common.close}</Tile>
        </div>
      </header>
      <div className="page-body">{props.children}</div>
    </main>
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
