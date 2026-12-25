import crown from "../assets/crown.webp";
import die1 from "../assets/die-1.webp";
import die2 from "../assets/die-2.webp";
import die3 from "../assets/die-3.webp";
import die4 from "../assets/die-4.webp";
import die5 from "../assets/die-5.webp";
import die6 from "../assets/die-6.webp";
import home from "../assets/home.webp";
import logo from "../assets/logo.webp";
import nores from "../assets/nores.webp";
import norec from "../assets/norec.webp";
import people from "../assets/people.webp";
import sand from "../assets/sand.webp";
import soon from "../assets/soon.webp";
import plain from "../assets/thumb.webp";
import win from "../assets/win.webp";

export const ART = { crown, home, logo, nores, norec, soon, win };

/** 직접 그린 입체 아이콘 */
export const DICE = [die1, die2, die3, die4, die5, die6];
export const PICTO = { people, sand };

const thumbs = import.meta.glob<string>("../games/*/thumb.webp", { eager: true, query: "?url", import: "default" });
/** 게임 폴더에 thumb.webp가 없으면 주사위 그림을 쓴다 */
export const thumbOf = (gameId: string) => thumbs[`../games/${gameId}/thumb.webp`] ?? plain;
