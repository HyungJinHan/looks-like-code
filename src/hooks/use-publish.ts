"use client";

import { useEffect, useRef, useState } from "react";
import { ConnectionError } from "@/lib/admin/auth";
import { parseSettings, type BlogSettings } from "@/lib/blog-settings";
import { toForm } from "@/lib/admin/blog-form";
import { isPrivate, removedFiles, savedFiles, type Change } from "@/lib/admin/changes";
import { cleanUp } from "@/lib/admin/clean-up";
import { DeployError, followDeploy, type DeployStep } from "@/lib/admin/deploy";
import { commit, contentSha, RequestError, TokenRejectedError, type RepoFile } from "@/lib/admin/github";
import { photoStore } from "@/lib/admin/photos/store";
import { assertFresh, ConflictError, makePlan, type Plan } from "@/lib/admin/plan";
import type { Content } from "@/lib/admin/content";
import { BLOG_ID } from "@/lib/admin/drafts";
import { readPost, replacePost, type ManagedPost } from "@/lib/admin/posts";
import { t } from "@/lib/i18n";

/** 적용한 블로그 설정. 다시 불러오기 전까지 적용하기 전으로 되돌릴 수 있다 */
export type Applied = { before: BlogSettings; after: BlogSettings; /** 적용한 파일의 지문 */ sha: string; isRevert: boolean };

export type Publishing = {
  title: string;
  kind: Change["kind"];
  isPrivate: boolean;
  step: "save" | DeployStep | "done";
  /** 블로그에 나온 주소. 비공개로 올렸거나 지웠으면 없다 */
  url?: string;
  applied?: Applied;
  failure?: { message: string; url?: string };
};

type Options = {
  posts: ManagedPost[];
  token: string;
  renew: () => Promise<string | null>;
  refresh: (token: string) => Promise<RepoFile[]>;
  onContent: (change: (content: Content) => Partial<Content>) => void;
  onExpire: () => void;
};

function explain(error: unknown) {
  if (error instanceof ConflictError) return t("그 사이 GitHub의 내용이 바뀌었습니다. 달라진 부분을 다시 확인해 주세요.");
  if (error instanceof TokenRejectedError) return t("로그인이 만료됐습니다.");
  if (error instanceof RequestError && [403, 404].includes(error.status)) return t("GitHub가 저장을 거절했습니다. 글 관리 앱의 저장소 권한을 확인해 주세요.");
  if (error instanceof ConnectionError) return t("GitHub에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
  return error instanceof Error ? error.message : t("저장하지 못했습니다.");
}

/** 다른 화면으로 옮겨도 이어지도록 글 관리 화면 전체에 하나만 둔다 */
export function usePublish({ posts, token, renew, refresh, onContent, onExpire }: Options) {
  const [publishing, setPublishing] = useState<Publishing | null>(null);
  const following = useRef<AbortController>(null);
  const latestToken = useRef(token);
  useEffect(() => {
    latestToken.current = token;
  }, [token]);
  useEffect(() => () => following.current?.abort(), []);

  const isSaving = publishing?.step === "save" && !publishing.failure;

  const publish = async (change: Change, message: string, applied?: Applied) => {
    if (isSaving) return;
    following.current?.abort();
    const { signal } = (following.current = new AbortController());
    let state: Publishing = { title: change.title, kind: change.kind, isPrivate: isPrivate(change), applied, step: "save" };
    const show = (next: Partial<Publishing>) => {
      state = { ...state, ...next };
      if (!signal.aborted) setPublishing(state);
    };
    show({});
    try {
      const token = await renew();
      if (!token) return show({ failure: { message: explain(new TokenRejectedError()) } });
      latestToken.current = token;
      let plan!: Plan;
      const sha = await commit(token, message, async (files) => {
        plan = await makePlan(change, { files, posts, photos: photoStore.all() }, token);
        assertFresh(change, plan, files);
        return plan.files;
      });
      const { post, texts } = plan;
      const blob = (await Promise.all(texts.map(({ after }) => contentSha(after)))).join(" ");
      const next = post ? readPost({ path: post.file, sha: blob }, texts[0].after) : null;
      onContent(({ posts }) =>
        change.kind === "about" ? { aboutSha: blob } : change.kind === "blog" ? { blogSha: blob } : { posts: change.kind === "samples" ? posts.filter(({ file }) => !removedFiles(change).includes(file)) : replacePost(posts, savedFiles(change)[0]?.path ?? change.id, next) },
      );
      await cleanUp(change, plan, blob);
      // 바로 앞에서 본 글이 브라우저에 남아 있어도 새 글이 보이게 한다
      const url = change.kind === "about" ? "/about/" : next?.status === "published" ? next.url : undefined;
      show({
        step: "build",
        url: url && `${url}?v=${sha.slice(0, 7)}`,
        applied: change.kind === "blog" ? { before: parseSettings(texts[0].before), after: parseSettings(texts[0].after), sha: blob, isRevert: applied?.isRevert ?? false } : undefined,
      });
      await followDeploy(() => latestToken.current, sha, (step) => show({ step }), signal);
      show({ step: "done" });
    } catch (error) {
      if (signal.aborted) return;
      if (error instanceof TokenRejectedError) onExpire();
      if (error instanceof ConflictError) await refresh(latestToken.current).catch(() => {});
      show({ failure: { message: explain(error), url: error instanceof DeployError ? error.url : undefined } });
    }
  };

  /** 그 뒤에 설정이 또 바뀌었으면 지문이 달라 멈춘다. 다른 커밋은 건드리지 않는다 */
  const revert = ({ before, after, sha }: Applied) =>
    publish(
      { kind: "blog", id: BLOG_ID, title: t("블로그 설정"), isStale: false, sha, draft: { id: BLOG_ID, sha, savedAt: 0, document: toForm(before) } },
      t("feat: 블로그 설정 되돌리기"),
      { before: after, after: before, sha, isRevert: true },
    );

  return { publishing, isSaving, publish, revert };
}
