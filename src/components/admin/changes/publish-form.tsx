"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import type { Blank } from "@/lib/admin/blanks";
import { defaultMessage, isPrivate, isRemovalKind, isSetting, type Change } from "@/lib/admin/changes";
import type { TextChange } from "@/lib/admin/plan";
import { isDemo } from "@/lib/admin/demo";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { FIELD } from "../editor/field";
import { BlankNotice, Notice, PrivateNotice } from "./notices";

/** 버튼에 적힌 말. 진행 상황의 안내도 이 말을 따라 쓴다 */
export function actionOf(change?: Change) {
  if (change && isPrivate(change)) return isDemo ? t("비공개로 저장해 보기") : t("비공개로 저장하기");
  if (change && isSetting(change)) return isDemo ? t("적용해 보기") : t("적용하기");
  if (change && isRemovalKind(change.kind)) return isDemo ? t("삭제해 보기") : t("삭제하기");
  return isDemo ? t("업로드해 보기") : t("업로드하기");
}

function savingOf(change: Change) {
  if (isPrivate(change)) return t("저장하는 중…");
  if (isSetting(change)) return t("적용하는 중…");
  return isRemovalKind(change.kind) ? t("삭제하는 중…") : t("업로드하는 중…");
}

type PublishFormProps = {
  change: Change;
  /** 다 확인하기 전에는 undefined */
  texts?: TextChange[];
  problems?: string[];
  blanks?: Blank[];
  isSaving: boolean;
  onPublish: (message: string) => void;
  onMakePublic: () => void;
  children: ReactNode;
};

export function PublishForm({ change, texts, problems, blanks = [], isSaving, onPublish, onMakePublic, children }: PublishFormProps) {
  const { t } = useTranslation();
  const box = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState<string>();
  const message = typed ?? defaultMessage(change, texts);
  return (
    <div ref={box} tabIndex={-1} className="flex flex-col gap-2 px-4 pt-4 outline-none pb-[18px] lg:px-3.5 lg:pt-0 lg:pb-3.5">
      <label className="block text-[13px] text-text-dim">
        {t("커밋 메시지")}
        <textarea
          value={message}
          onChange={(event) => setTyped(event.target.value)}
          className={cn(FIELD, "thin-scroll mt-1.5 block h-[76px] resize-none py-2 leading-normal lg:h-16 lg:text-[13px]")}
        />
      </label>
      {isPrivate(change) && (
        <PrivateNotice
          isLeaving={change.kind === "edit" && change.post.status === "published"}
          disabled={isSaving || problems === undefined}
          onMakePublic={() => {
            onMakePublic();
            // 누른 단추가 사라지므로 초점을 남겨 둔다
            box.current?.focus();
          }}
        />
      )}
      <div className="grid lg:[&>button]:h-8">
        <Button
          onClick={() => onPublish(message.trim() || defaultMessage(change, texts))}
          disabled={isSaving || change.isStale || problems === undefined || problems.length > 0}
        >
          {isSaving && !isDemo ? savingOf(change) : actionOf(change)}
        </Button>
      </div>
      {children}
      {problems && problems.length > 0 && (
        <Notice color="border-hash/50">
          <p className="font-bold text-hash">{isSetting(change) ? t("적용하기 전에 고쳐 주세요") : t("업로드하기 전에 고쳐 주세요")}</p>
          <ul className="mt-1 flex flex-col gap-1">
            {problems.map((problem) => (
              <li key={problem} className="wrap-anywhere">
                {problem}
              </li>
            ))}
          </ul>
        </Notice>
      )}
      {blanks.length > 0 && <BlankNotice id={change.id} blanks={blanks} />}
    </div>
  );
}
