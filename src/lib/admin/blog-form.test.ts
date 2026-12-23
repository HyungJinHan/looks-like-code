import { readFileSync } from "node:fs";
import { expect, test, vi } from "vitest";
import { BLOG_FILE, parseSettings, writeSettings, type BlogSettings } from "@/lib/blog-settings";
import { compareSettings, describeSettings, findMistakes, isSameForm, readComments, toForm, toSettings } from "./blog-form";
import { defaultMessage, toBlogChange } from "./changes";
import { assertFresh, ConflictError, makePlan } from "./plan";

const SETTINGS: BlogSettings = { title: "내 블로그", description: "소개", languages: ["ko"], comments: null, viewCounter: false, adsenseClient: "", googleVerification: "" };
const COMMENTS = { repo: "my-id/my-id.github.io", repoId: "R_1", category: "Q&A", categoryId: "DIC_1" };
/** giscus.app 이 보여 주는 모양 */
const CODE = `<script src="https://giscus.app/client.js"
        data-repo="my-id/my-id.github.io"
        data-repo-id="R_1"
        data-category="Q&A"
        data-category-id="DIC_1"
        data-mapping="pathname"
        crossorigin="anonymous"
        async>
</script>`;
const form = toForm(SETTINGS);

test("설정 파일을 읽어 그대로 다시 쓴다", () => {
  const source = readFileSync(BLOG_FILE, "utf8");
  expect(writeSettings(parseSettings(source))).toBe(source);
  expect(() => parseSettings('{"title":"a"}')).toThrow(BLOG_FILE);
  const settings = { ...SETTINGS, comments: COMMENTS };
  expect(toSettings(toForm(settings))).toEqual(settings);
});

test("giscus 코드에서 네 값을 골라내고, 비어 있는 것을 알려 준다", () => {
  expect(readComments(CODE)).toEqual({ comments: COMMENTS });
  const problem = (code: string) => findMistakes({ ...form, hasComments: true, commentCode: code }).commentCode;
  expect(problem(CODE)).toBeUndefined();
  expect(problem("")).toContain("붙여넣으세요");
  expect(problem("<p>안녕</p>")).toContain("giscus.app의 코드가 아닙니다");
  expect(problem(CODE.replace("my-id/my-id.github.io", "[ENTER REPO HERE]"))).toContain("저장소가 비어");
  expect(problem(CODE.replace("DIC_1", ""))).toContain("카테고리가 비어");
  expect(findMistakes({ ...form, hasComments: false, commentCode: "잘못" })).toEqual({});
});

test("애드센스 번호와 검색 확인 태그를 확인한다", () => {
  expect(findMistakes({ ...form, adsenseClient: "ca-pub-12345" }).adsenseClient).toBe("숫자가 16자리여야 합니다. 지금은 5자리입니다.");
  expect(findMistakes({ ...form, adsenseClient: "pub-1234567890123456" }).adsenseClient).toContain("ca-pub-");
  expect(findMistakes({ ...form, adsenseClient: " ca-pub-1234567890123456 " })).toEqual({});
  const read = (googleVerification: string) => toSettings({ ...form, googleVerification }).googleVerification;
  expect(read('<meta name="google-site-verification" content="ab_C-1" />')).toBe("ab_C-1");
  expect(read("ab_C-1")).toBe("ab_C-1");
  for (const wrong of ['<meta name="naver-site-verification" content="a" />', '<meta name="google-site-verification" />', "두 단어 입니다"]) {
    expect(findMistakes({ ...form, googleVerification: wrong })).toHaveProperty("googleVerification");
  }
  expect(Object.keys(findMistakes({ ...form, title: " ", description: "" }))).toEqual(["title", "description"]);
});

test("꺼 둔 댓글의 코드만 남아 있으면 바뀐 것이 아니다", () => {
  expect(isSameForm(form, { ...form, commentCode: CODE })).toBe(true);
  expect(isSameForm(form, { ...form, hasComments: true })).toBe(false);
  // 띄어 쓰는 중에 저장한 것을 지우면 빈칸을 칠 수 없다
  expect(isSameForm(form, { ...form, title: "내 블로그 " })).toBe(false);
});

test("무엇이 바뀌는지 표와 커밋 메시지로 적는다", () => {
  const on: BlogSettings = { ...SETTINGS, languages: ["ko", "en"], comments: COMMENTS, viewCounter: true };
  expect(compareSettings(SETTINGS, on)).toEqual([
    { name: "화면 언어", before: "한국어", after: "한국어, English" },
    { name: "댓글", before: "꺼짐", after: "켜짐" },
    { name: "조회수", before: "꺼짐", after: "켜짐" },
  ]);
  expect(compareSettings(on, { ...on, comments: { ...COMMENTS, category: "General", categoryId: "DIC_2" } })).toEqual([
    { name: "댓글", before: "my-id/my-id.github.io · Q&A (DIC_1)", after: "my-id/my-id.github.io · General (DIC_2)" },
  ]);
  expect(describeSettings(SETTINGS, on)).toBe("feat: 영어 화면, 댓글, 조회수 켜기");
  expect(describeSettings(on, SETTINGS)).toBe("feat: 영어 화면, 댓글, 조회수 끄기");
  expect(describeSettings(on, { ...on, comments: null, title: "새 제목" })).toBe("feat: 댓글, 블로그 제목 바꾸기");
  expect(describeSettings(on, { ...on, languages: ["en", "ko"] })).toBe("feat: 화면 언어 바꾸기");
  expect(describeSettings(on, on)).toBe("feat: 블로그 설정 바꾸기");
});

test("설정 파일 하나만 올리고, 그 사이 바뀌었으면 멈춘다", async () => {
  vi.stubGlobal("fetch", async () => new Response(writeSettings(SETTINGS)));
  const [change] = toBlogChange({ id: "blog", sha: "old", savedAt: 1, document: { ...form, viewCounter: true } }, "old");
  const plan = await makePlan(change, { files: [], posts: [], photos: new Map() }, "t");
  vi.unstubAllGlobals();
  expect(plan.files).toEqual([{ path: BLOG_FILE, content: writeSettings({ ...SETTINGS, viewCounter: true }) }]);
  expect(defaultMessage(change, plan.texts)).toBe("feat: 조회수 켜기");
  expect(() => assertFresh(change, plan, [{ path: BLOG_FILE, sha: "old" }])).not.toThrow();
  expect(() => assertFresh(change, plan, [{ path: BLOG_FILE, sha: "new" }])).toThrow(ConflictError);
});
