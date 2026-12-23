import { afterEach, expect, test, vi } from "vitest";
import { writeSettings, type BlogSettings } from "@/lib/blog-settings";
import { applyContent, planAll } from "./batch";
import { toForm } from "./blog-form";
import { groupMessage, toBlogChange, toChanges, type Change } from "./changes";
import { BLANK, toDocument } from "./document";
import { ConflictError } from "./plan";
import type { ManagedPost } from "./posts";
import { findRevertible, join, type Upload } from "./uploads";

const SOURCE = "---\ntitle: 트리\ndescription: 정리\ncategories: [CS]\ntags: [tree]\npublished: true\n---\n\n본문\n";
const FILE = "_posts/cs/2024-07-22-tree.md";
const SETTINGS: BlogSettings = {
  title: "블로그", description: "소개", shareImage: "", icon: "", languages: ["ko"], comments: null, viewCounter: false, adsenseClient: "", googleVerification: "",
};
const post: ManagedPost = { file: FILE, sha: "old", title: "트리", categories: ["CS"], date: "2024.07.22", url: "/posts/tree/", status: "published", done: true, links: [] };
const files = [{ path: FILE, sha: "old" }, { path: "src/config/blog.json", sha: "set" }];
const repository = { files, posts: [post], photos: new Map() };
const written = (id: string, slug: string, body = "본문\n") => ({ id, savedAt: 1, document: { ...BLANK, title: slug, slug, description: "d", categories: ["CS"], published: true, body } });
const blog = toBlogChange({ id: "blog", sha: "set", savedAt: 1, document: toForm({ ...SETTINGS, title: "새 이름" }) }, "set")[0];
const serve = () => vi.stubGlobal("fetch", async (url: string) => new Response(url.endsWith("/set") ? writeSettings(SETTINGS) : SOURCE));
afterEach(() => vi.unstubAllGlobals());

test("글과 설정을 한 번에 올린다", async () => {
  serve();
  const edit = toChanges([post], [{ id: FILE, sha: "old", savedAt: 1, document: { ...toDocument(SOURCE, "tree"), title: "나무" } }], [])[0];
  const { planned, files: after } = await planAll([edit, blog], repository, "t", { isFinal: true });
  expect(planned.flatMap(({ plan }) => plan.files.map(({ path }) => path))).toEqual([FILE, "src/config/blog.json"]);
  expect(after.map(({ path }) => path)).toEqual(files.map(({ path }) => path));
  const content = applyContent({ posts: [post], blogSha: "set", aboutSha: "about", samples: [] }, planned);
  expect(content.posts!.map(({ title }) => title)).toEqual(["나무"]);
  expect(content.blogSha).toBe(planned[1].sha);
  expect(content).not.toHaveProperty("aboutSha");
  await expect(planAll([edit, blog], { ...repository, files: [files[0], { ...files[1], sha: "new" }] }, "t", { isFinal: true })).rejects.toThrow(ConflictError);
});

test("함께 지우는 글의 주소를 새 글이 이어 쓴다", async () => {
  serve();
  const changes = toChanges([post], [written("new-1", "tree")], [{ id: FILE, sha: "old", savedAt: 1 }]);
  expect(changes.map(({ kind }) => kind)).toEqual(["new", "delete"]);
  const { planned, posts } = await planAll(changes, repository, "t", { isFinal: true });
  expect(planned.map(({ change }) => change.kind)).toEqual(["delete", "new"]);
  expect(posts.map(({ title }) => title)).toEqual(["tree"]);
});

test("함께 올리는 두 글의 주소가 같으면 올리지 않는다", async () => {
  serve();
  const changes = toChanges([post], [written("new-1", "same"), written("new-2", "same")], []);
  expect((await planAll(changes, repository, "t")).posts).toHaveLength(2);
  await expect(planAll(changes, repository, "t", { isFinal: true })).rejects.toThrow(ConflictError);
});

test("주소나 카테고리를 비운 글도 견주어 볼 수 있다", async () => {
  serve();
  const blank = { ...written("new-1", ""), document: { ...BLANK, title: "쓰다 만 글" } };
  const { planned } = await planAll([...toChanges([post], [blank], []), blog], repository, "t");
  expect(planned.map(({ post }) => post)).toEqual([null, null]);
});

test("여러 개를 올리는 커밋 메시지", () => {
  const change = (kind: string, title: string) => ({ kind, title }) as Change;
  expect(groupMessage([change("blog", "블로그 설정"), change("about", "정보 화면")])).toBe("chore: 블로그 설정, 정보 화면 수정");
  expect(groupMessage([change("new", "가"), change("new", "나")])).toBe("docs: 가, 나 글 추가");
  expect(groupMessage([change("delete", "가"), change("samples", "예시 글 3개")])).toBe("docs: 가, 예시 글 3개 삭제");
  expect(groupMessage(["가", "나", "다", "라", "마"].map((title) => change("edit", title)))).toBe("docs: 가, 나, 다 외 2개 수정");
});

const upload = (id: string, step: Upload["step"], change: Partial<Upload["items"][number]> = {}, rest: Partial<Upload> = {}): Upload => ({
  id, step, startedAt: 1, items: [{ id: "blog", title: "블로그 설정", kind: "blog", isPrivate: false, isRevert: false, ...change }], ...rest,
});

test("이어서 올리면 아직 나오지 않은 앞의 것이 함께 나간다", () => {
  const before = [upload("d", "save"), upload("c", "build"), upload("b", "build", {}, { failure: { message: "실패" } }), upload("a", "done")];
  const after = join(before, "d", (item) => ({ ...item, url: "/x/" }));
  expect(after.map(({ step, joined, failure }) => [step, joined?.id, failure])).toEqual([["build", undefined, undefined], ["build", "d", undefined], ["build", "d", undefined], ["done", undefined, undefined]]);
  expect(after[0].items[0].url).toBe("/x/");
});

test("설정은 마지막에 적용한 것만 되돌린다", () => {
  const applied = { before: SETTINGS, sha: "s" };
  const about = upload("b", "build", { id: "about", kind: "about" });
  expect(findRevertible([about, upload("a", "build", { applied })])?.upload).toBe("a");
  expect(findRevertible([upload("c", "done", { applied, isRevert: true }), upload("a", "done", { applied })])).toBeUndefined();
  // 되돌리다 저장하지 못했으면 다시 되돌릴 수 있다
  expect(findRevertible([upload("c", "save", { isRevert: true }, { failure: { message: "실패" } }), upload("a", "done", { applied })])?.upload).toBe("a");
});
