import { expect, it } from "vitest";
import { precacheList } from "./offline";

it("첫 화면과 필요한 파일만 담는다", () => {
  expect(precacheList(["index.html", "assets/a.js", "assets/jua.woff", "assets/jua.woff2", "sw.js", "og-image.png", "icon-192.png"]))
    .toEqual(["./", "./assets/a.js", "./assets/jua.woff2", "./icon-192.png"]);
});
