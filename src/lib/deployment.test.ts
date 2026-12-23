import { expect, test } from "vitest";
import { toRepository, toSiteUrl } from "./deployment";

test("GitHub Pages 가 알려 준 주소를 블로그 주소로 바꾼다", () => {
  expect(toSiteUrl("https://me.github.io")).toBe("https://me.github.io");
  expect(toSiteUrl("http://blog.example.com/")).toBe("https://blog.example.com");
  expect(toSiteUrl("")).toBe("");
});
test("주소 뒤에 폴더가 붙으면 이유를 알리고 멈춘다", () => {
  expect(() => toSiteUrl("https://me.github.io/blog")).toThrow("me.github.io/blog");
});
test("원격 주소에서 저장소만 꺼낸다", () => {
  for (const remote of [
    "https://github.com/me/me.github.io",
    "https://github.com/me/me.github.io.git\n",
    "https://secret@github.com/me/me.github.io.git",
    "git@github.com:me/me.github.io.git",
    "ssh://git@github.com/me/me.github.io",
  ])
    expect(toRepository(remote)).toBe("me/me.github.io");
  expect(toRepository("")).toBe("");
});
