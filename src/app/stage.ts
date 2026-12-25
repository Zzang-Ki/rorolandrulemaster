import { useLayoutEffect } from "react";

/** 화면은 늘 16:10 한 장(1752×1095)으로 그리고, 기기 크기에 맞춰 통째로 키우거나 줄인다. 창 모양이 달라 남는 곳은 검게 둔다. */
export const STAGE = { width: 1752, height: 1095 };

export const stageScale = (width: number, height: number) => Math.min(width / STAGE.width, height / STAGE.height);

export function useStage() {
  useLayoutEffect(() => {
    const fit = () => document.documentElement.style.setProperty("--scale", String(stageScale(window.innerWidth, window.innerHeight)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
}
