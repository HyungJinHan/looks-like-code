import { isRemovalKind, removedFiles, savedFiles, type Change } from "./changes";
import type { Content } from "./content";
import { contentSha, type FileChange, type RepoFile } from "./github";
import { assertFresh, makePlan, type Plan, type Repository } from "./plan";
import { readPost, replacePost, type ManagedPost } from "./posts";

/** 함께 올릴 것 하나 */
export type Planned = { change: Change; plan: Plan; /** 올린 파일의 지문 */ sha: string; /** 올린 글 */ post: ManagedPost | null };

async function apply(files: RepoFile[], changes: FileChange[]) {
  const next = new Map(files.map(({ path, sha }) => [path, sha]));
  for (const { path, content } of changes) {
    if (content === null) next.delete(path);
    else next.set(path, await contentSha(content));
  }
  return [...next].map(([path, sha]) => ({ path, sha }));
}

/** 올린 뒤의 글 목록 */
export function applyPosts(posts: ManagedPost[], { change, post }: Planned) {
  if (change.kind === "about" || change.kind === "blog") return posts;
  if (change.kind === "samples") return posts.filter(({ file }) => !removedFiles(change).includes(file));
  return replacePost(posts, savedFiles(change)[0]?.path ?? change.id, post);
}

/** 올린 뒤에 글 관리가 아는 것 */
export const applyContent = (content: Content, planned: Planned[]): Partial<Content> => ({
  posts: planned.reduce(applyPosts, content.posts),
  ...Object.fromEntries(planned.flatMap(({ change, sha }) => (change.kind === "about" ? [["aboutSha", sha]] : change.kind === "blog" ? [["blogSha", sha]] : []))),
});

/**
 * 고른 것을 한 번에 올리면 저장소가 어떻게 달라지는지 정한다. 앞의 것을 올린 저장소에 다음 것을 올린다고 보고 차례로 정해서,
 * 사진의 이름이 겹치지 않고 함께 올리는 글끼리 링크할 수 있다. 지운 글의 주소를 새 글이 쓸 수 있게 지우는 것을 먼저 본다.
 */
export async function planAll(changes: Change[], repository: Repository, token: string, { isFinal = false } = {}) {
  let { files, posts } = repository;
  const planned: Planned[] = [];
  for (const change of [...changes].sort((a, b) => Number(isRemovalKind(b.kind)) - Number(isRemovalKind(a.kind)))) {
    const plan = await makePlan(change, { ...repository, files, posts }, token);
    if (isFinal) assertFresh(change, plan, files);
    const sha = (await Promise.all(plan.texts.map(({ after }) => contentSha(after)))).join(" ");
    const next: Planned = { change, plan, sha, post: plan.post?.document.slug ? readPost({ path: plan.post.file, sha }, plan.texts[0].after) : null };
    planned.push(next);
    files = await apply(files, plan.files);
    posts = applyPosts(posts, next);
  }
  return { planned, files, posts };
}
