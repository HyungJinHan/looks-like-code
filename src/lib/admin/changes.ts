import { t } from "@/lib/i18n";
import { toAboutFiles } from "./about";
import { titleOf } from "./document";
import { isNew, ABOUT_ID, SAMPLES_ID, type Draft, type AboutDraft, type Removal } from "./drafts";
import type { RepoFile } from "./github";
import type { ManagedPost } from "./posts";

type Base = { id: string; title: string; /** 고치기 시작한 뒤에 GitHub 의 내용이 바뀌었다 */ isStale: boolean };

/** 아직 GitHub 에 올리지 않은 것 하나 */
export type Change = Base &
  (
    | { kind: "new"; draft: Draft; post?: undefined }
    | { kind: "edit"; draft: Draft; post: ManagedPost }
    | { kind: "delete"; removal: Removal; post: ManagedPost }
    | { kind: "samples"; removals: Removal[]; /** 지울 예시 글 */ posts: ManagedPost[]; post?: undefined }
    | { kind: "about"; draft: AboutDraft; /** 저장소에 지금 있는 파일의 지문 */ sha: string; post?: undefined }
  );
export type SamplesChange = Extract<Change, { kind: "samples" }>;
export type PostChange = Exclude<Change, { kind: "about" }>;

/** 바뀌기 전의 파일. 새 글에는 없다 */
export function savedFiles(change: Change): RepoFile[] {
  if (change.kind === "about") return toAboutFiles(change.sha);
  if (change.kind === "samples") return change.posts.map(({ file, sha }) => ({ path: file, sha }));
  return change.post ? [{ path: change.post.file, sha: change.post.sha }] : [];
}

/** 저장소에서 사라진 글을 고치고 있었다면 새 글로 올린다. 지우려던 글이 이미 없으면 할 일도 없다 */
export function toChanges(posts: ManagedPost[], drafts: Draft[], removals: Removal[]): PostChange[] {
  const files = new Map(posts.map((post) => [post.file, post]));
  const removed = new Set(removals.map(({ id }) => id));
  const written = drafts
    .filter(({ id }) => !(removed.has(id) && files.has(id)))
    .map((draft): PostChange => {
      const { id, document, sha } = draft;
      const post = files.get(id);
      const title = titleOf(document);
      return post ? { kind: "edit", id, title, draft, post, isStale: sha !== post.sha } : { kind: "new", id, title, draft, isStale: false };
    });
  const deleted = removals.filter(({ isSample }) => !isSample).flatMap((removal): PostChange[] => {
    const post = files.get(removal.id);
    return post ? [{ kind: "delete", id: removal.id, title: post.title, removal, post, isStale: removal.sha !== post.sha }] : [];
  });
  return [...written, ...deleted, ...toSamplesChange(removals.filter(({ id, isSample }) => isSample && files.has(id)), files)];
}

/** 예시 글은 하나씩 발행하지 않도록 한데 묶는다 */
function toSamplesChange(removals: Removal[], files: Map<string, ManagedPost>): PostChange[] {
  if (!removals.length) return [];
  const posts = removals.map(({ id }) => files.get(id)!);
  const isStale = removals.some(({ id, sha }) => files.get(id)!.sha !== sha);
  return [{ kind: "samples", id: SAMPLES_ID, title: t("예시 글 {{count}}개", { count: posts.length }), removals, posts, isStale }];
}

/** 발행하면 없어지는 글 */
export const removedFiles = (change: Change) => (change.kind === "delete" || change.kind === "samples" ? savedFiles(change).map(({ path }) => path) : []);

/** 정보 화면을 고친 것 */
export const toAboutChange = (draft: AboutDraft | undefined, sha: string | undefined): Change[] =>
  draft && sha ? [{ kind: "about", id: ABOUT_ID, title: t("정보 화면"), draft, sha, isStale: draft.sha !== sha }] : [];

/** 올려도 블로그에는 나오지 않는 글 */
export const isPrivate = (change: Change) => (change.kind === "new" || change.kind === "edit") && !change.draft.document.published;

export function defaultMessage(change: Change) {
  if (change.kind === "new") return change.draft.document.published ? t("{{title}} 발행", { title: change.title }) : t("{{title}} 저장", { title: change.title });
  return change.kind === "delete" || change.kind === "samples" ? t("{{title}} 삭제", { title: change.title }) : t("{{title}} 수정", { title: change.title });
}

/** 새 글이 들어갈 폴더. 같은 카테고리의 글이 있는 곳이 있으면 거기에 둔다 */
function folderFor(categories: string[], posts: ManagedPost[]) {
  const name = categories.join("/");
  const neighbor = posts.find((post) => post.categories.join("/") === name);
  if (neighbor) return neighbor.file.slice(0, neighbor.file.lastIndexOf("/"));
  const folders = categories.map((category) => category.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")).filter(Boolean);
  return ["_posts", ...(folders.length ? folders : ["other"])].join("/");
}

/** 글 파일의 자리. 이미 있는 글은 주소를 바꿨을 때만 이름이 바뀐다 */
export function filePath({ id, draft }: { id: string; draft: Draft }, posts: ManagedPost[], today: string) {
  const { slug, categories } = draft.document;
  if (isNew(id)) return `${folderFor(categories, posts)}/${today}-${slug}.md`;
  const [, start] = /^(.*\/\d{4}-\d{1,2}-\d{1,2}-)/.exec(id)!;
  return `${start}${slug}.md`;
}
