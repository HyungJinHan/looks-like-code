"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icons";
import { usePlan } from "@/hooks/use-plan";
import type { usePublish } from "@/hooks/use-publish";
import { isSetting, type Change } from "@/lib/admin/changes";
import { BLOG_ID } from "@/lib/admin/drafts";
import { changesPath } from "@/lib/admin/route";
import { restore } from "@/lib/admin/discard";
import type { RepoFile } from "@/lib/admin/github";
import type { ManagedPost } from "@/lib/admin/posts";
import { parseSettings } from "@/lib/blog-settings";
import { accept, makePublic } from "@/lib/admin/settle";
import { cn } from "@/lib/utils";
import type { Account } from "../account-menu";
import { AdminShell } from "../admin-shell";
import { ConfirmDialog, type Confirm } from "../confirm-dialog";
import { AccountStatus, DemoBar } from "../demo-badge";
import { LoadFailed } from "../editor/load-failed";
import { MobileNav } from "../mobile-nav";
import { AppliedForm } from "./applied-form";
import { ChangeList } from "./change-list";
import { Differences } from "./diff-view";
import { LinkNotice, StaleNotice } from "./notices";
import { actionOf, PublishForm } from "./publish-form";
import { PublishSteps } from "./publish-steps";
import { SettingTable } from "./setting-table";
import { toUndo } from "./undo";

type ChangesScreenProps = {
  id: string;
  changes: Change[];
  posts: ManagedPost[];
  token: string;
  account: Account;
  editPath?: string;
  publisher: ReturnType<typeof usePublish>;
  refresh: (token: string) => Promise<RepoFile[]>;
  onExpire: () => void;
};

/** 한 번에 고른 것 하나를 올린다. 쓰다 만 다른 글이 함께 올라가지 않는다 */
export function ChangesScreen({ id, changes, posts, token, account, editPath, publisher, refresh, onExpire }: ChangesScreenProps) {
  const { t } = useTranslation();
  const { publishing, isSaving, publish, revert } = publisher;
  // 적용한 설정은 바뀐 내용에서 빠지지만, 되돌릴 수 있게 결과를 이어서 보인다
  const applied = publishing?.applied && !changes.some(({ kind }) => kind === "blog") && (id === BLOG_ID || !changes.length) ? publishing.applied : undefined;
  const change = applied ? undefined : (changes.find((item) => item.id === id) ?? changes[0]);
  const { checked, failure, retry } = usePlan({ change, posts, token, refresh, onExpire });
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const undo = (target: Change) => {
    const question = toUndo(target);
    if (question) setConfirm(question);
    else restore(target);
  };

  const askRevert = () =>
    applied &&
    setConfirm({
      title: t("적용하기 전으로 되돌릴까요?"),
      description: t("블로그 설정만 되돌립니다. 그 뒤에 올린 글과 고친 내용은 그대로 둡니다."),
      action: t("되돌리기"),
      run: () => void revert(applied),
    });
  const send = (target: Change, message: string) => {
    // 적용하고 나면 목록에서 빠진다. 결과를 이어서 보도록 주소를 정해 둔다
    if (target.kind === "blog") location.hash = changesPath(target.id);
    void publish(target, message);
  };

  const isShown = change !== undefined || applied !== undefined;
  const steps = <PublishSteps publishing={publishing} action={actionOf(change)} />;
  return (
    <AdminShell
      account={account}
      screen="changes"
      changeCount={changes.length}
      editPath={editPath}
      isLoading={change && !checked && !failure}
      status={
        <>
          <AccountStatus login={account.login} />
          <span className="ml-auto">{t("글 {{count}}개", { count: posts.length })}</span>
        </>
      }
    >
      <div className="sticky top-0 z-20 border-b bg-shell px-safe pt-[env(safe-area-inset-top)] lg:hidden">
        <h1 className="flex h-12 items-center justify-center font-medium text-text-strong">{t("변경 사항")}</h1>
        <DemoBar />
      </div>
      <main className="px-safe pb-nav lg:fixed lg:inset-x-0 lg:top-title lg:bottom-status lg:left-12 lg:flex lg:p-0">
        <div className="lg:thin-scroll lg:w-[300px] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:bg-shell">
          <div className="hidden h-9 items-center px-3.5 text-[13px] text-text-dim lg:flex">{t("변경 사항")}</div>
          {applied && publishing && <AppliedForm publishing={publishing} onRevert={askRevert} />}
          {change && (
            <PublishForm
              key={`${change.id} ${change.kind}`}
              change={change}
              texts={checked?.texts}
              problems={checked?.problems}
              blanks={checked?.blanks}
              isSaving={isSaving}
              onPublish={(message) => send(change, message)}
              onMakePublic={() => checked && !isSetting(change) && makePublic(change, checked.texts[0].before)}
            >
              {change.isStale && <StaleNotice change={change} onAccept={() => accept(change)} onUndo={() => undo(change)} />}
              <LinkNotice change={change} posts={posts} />
            </PublishForm>
          )}
          <div className={cn("px-4 pb-[18px] lg:hidden", !isShown && "pt-4")}>{steps}</div>
          <ChangeList changes={changes} current={change?.id} onUndo={undo} />
        </div>
        <div className="lg:flex lg:min-w-0 lg:flex-1 lg:flex-col">
          {isShown && (
            <div className="hidden h-tabs shrink-0 bg-shell shadow-[inset_0_-1px_var(--line)] lg:flex">
              <div className="flex max-w-80 items-center gap-2 border-t-2 border-r border-t-accent bg-editor px-3.5 text-[13px] text-text-strong">
                <Icon name={!change || change.kind === "blog" ? "sliders" : "branch"} size={14} />
                <span className="truncate">{change?.title ?? t("블로그 설정")}</span>
              </div>
            </div>
          )}
          {change && !checked && !failure && <div aria-hidden="true" className="progress" />}
          <section aria-label={t("달라진 부분")} className="thin-scroll flex min-h-0 flex-1 flex-col py-3.5 lg:overflow-y-auto">
            {applied ? (
              <SettingTable {...applied} isApplied />
            ) : !change ? (
              <p className="m-auto py-12 text-[15px] text-text-dim">{t("바뀐 내용이 없습니다.")}</p>
            ) : failure ? (
              <LoadFailed title={change.kind === "about" ? t("정보를 불러오지 못했습니다") : change.kind === "blog" ? t("설정을 불러오지 못했습니다") : t("글을 불러오지 못했습니다")} message={failure} onRetry={retry} />
            ) : (
              checked &&
              (change.kind === "blog" ? (
                <SettingTable before={parseSettings(checked.texts[0].before)} after={parseSettings(checked.texts[0].after)} />
              ) : (
                <>
                  <h2 className="px-4 pb-3 text-[13px] text-text-dim lg:px-5">
                    {change.kind === "new" ? t("새로 올릴 내용") : t("지금 블로그와 달라진 부분")}
                  </h2>
                  <Differences texts={checked.texts} />
                </>
              ))
            )}
          </section>
          <section aria-label={t("진행 상황")} className="hidden h-[230px] shrink-0 overflow-y-auto border-t bg-shell px-5 py-3.5 lg:block">
            <h2 className="mb-3.5 text-[13px] font-bold text-text-strong">{t("진행 상황")}</h2>
            <div className="max-w-[460px]">{steps}</div>
          </section>
        </div>
      </main>
      <MobileNav screen="changes" changeCount={changes.length} />
      <ConfirmDialog confirm={confirm} onClose={() => setConfirm(null)} />
    </AdminShell>
  );
}
