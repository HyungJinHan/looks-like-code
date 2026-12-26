import { expect, test } from "vitest";
import { placeThumb } from "./page-scrollbar";

const page = { viewHeight: 800, pageHeight: 4000 };

test("칸의 맨 위에서 시작해 맨 아래에서 끝난다", () => {
  expect(placeThumb(700, { ...page, scrollY: 0 })).toEqual({ height: 140, top: 0 });
  expect(placeThumb(700, { ...page, scrollY: 1600 })).toEqual({ height: 140, top: 280 });
  expect(placeThumb(700, { ...page, scrollY: 3200 })).toEqual({ height: 140, top: 560 });
});

test("화면 끝에서 더 당겨도 칸을 벗어나지 않는다", () => {
  expect(placeThumb(700, { ...page, scrollY: -120 })?.top).toBe(0);
  expect(placeThumb(700, { ...page, scrollY: 3400 })?.top).toBe(560);
});

test("아주 긴 글에서도 막대가 보일 만큼 길다", () => expect(placeThumb(700, { scrollY: 0, viewHeight: 800, pageHeight: 200000 })?.height).toBe(36));
test("스크롤할 것이 없으면 그리지 않는다", () => expect(placeThumb(700, { scrollY: 0, viewHeight: 800, pageHeight: 800 })).toBeNull());
