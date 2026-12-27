"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ExplorerFrame, ExplorerTool, TreeLink } from "@/components/editor/explorer-frame";
import { FolderTree, useOpenFolders } from "@/components/editor/folder-tree";
import { Icon } from "@/components/icons";
import { titleOf } from "@/lib/admin/document";
import { isNew, isStarter, type Draft } from "@/lib/admin/drafts";
import type { ManagedPost } from "@/lib/admin/posts";
import { editPath } from "@/lib/admin/route";
import type { Target } from "@/lib/admin/rows";
import { buildExplorer } from "@/lib/posts/explorer-tree";

const ROOT_INDENT = 16;

type PostSidebarProps = { target?: Target; posts: ManagedPost[]; drafts: Draft[]; onNew: () => void };

export function PostSidebar({ target, posts, drafts, onNew }: PostSidebarProps) {
  const { t } = useTranslation();
  const folders = useMemo(() => buildExplorer(posts.toReversed().map((post) => ({ categories: post.categories, post }))), [posts]);
  const { open, toggle, closeAll } = useOpenFolders(target?.id ?? "", target?.post?.categories ?? []);
  const files = new Set(posts.map(({ file }) => file));
  const written = drafts.filter(({ id }) => !files.has(id)).map(({ id, document }) => ({ id, title: titleOf(document) }));
  // 아직 한 글자도 쓰지 않은 새 글
  const isEmpty = target && isNew(target.id) && !target.draft && !isStarter(target.id);
  const created = isEmpty ? [{ id: target.id, title: t("제목 없는 글") }, ...written] : written;

  return (
    <ExplorerFrame
      className="fixed top-title bottom-status left-12 z-10"
      tools={<ExplorerTool icon="plus" label={t("새 글 쓰기")} onClick={onNew} />}
      onCloseAll={closeAll}
      head={
        <div aria-hidden="true" className="px-4 pt-0.5 pb-1 text-[13px] font-bold">
          posts
        </div>
      }
    >
      {/* 새 글은 카테고리를 정하기 전일 수 있어 폴더 위에 둔다 */}
      {created.map((item) => (
        <PostLink key={item.id} {...item} current={item.id === target?.id} indent={ROOT_INDENT} isPrivate />
      ))}
      <FolderTree
        folders={folders}
        open={open}
        onToggle={toggle}
        renderPost={({ file, title, status }, indent) => (
          <PostLink key={file} id={file} title={title} current={file === target?.id} indent={indent} isPrivate={status === "private"} />
        )}
      />
    </ExplorerFrame>
  );
}

type PostLinkProps = { id: string; title: string; current: boolean; indent: number; isPrivate?: boolean };

function PostLink({ id, title, current, indent, isPrivate }: PostLinkProps) {
  const { t } = useTranslation();
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (current) link.current?.scrollIntoView({ block: "nearest" });
  }, [current]);
  return (
    <TreeLink ref={link} href={editPath(id)} title={title} isCurrent={current} indent={indent}>
      {isPrivate && (
        <span role="img" aria-label={t("비공개")} className="text-text-dim">
          <Icon name="lock" size={12} />
        </span>
      )}
    </TreeLink>
  );
}
