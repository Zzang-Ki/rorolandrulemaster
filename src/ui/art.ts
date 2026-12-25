import crown from "../assets/crown.webp";
import home from "../assets/home.webp";
import logo from "../assets/logo.webp";
import nores from "../assets/nores.webp";
import norec from "../assets/norec.webp";
import soon from "../assets/soon.webp";
import plain from "../assets/thumb.webp";
import win from "../assets/win.webp";

export const ART = { crown, home, logo, nores, norec, soon, win };


const thumbs = import.meta.glob<string>("../games/*/thumb.webp", { eager: true, query: "?url", import: "default" });
/** 게임 폴더에 thumb.webp가 없으면 주사위 그림을 쓴다 */
export const thumbOf = (gameId: string) => thumbs[`../games/${gameId}/thumb.webp`] ?? plain;
