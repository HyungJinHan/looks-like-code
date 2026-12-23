"use client";

import { useTranslation } from "react-i18next";
import { Icon, MarkdownIcon } from "@/components/icons";
import { isRemovalKind, isSetting, type Change } from "@/lib/admin/changes";
import { changesPath } from "@/lib/admin/route";
import { cn } from "@/lib/utils";

const KIND = {
  new: { label: "새 글", color: "text-code" },
  edit: { label: "수정", color: "text-syntax-number" },
  about: { label: "수정", color: "text-syntax-number" },
  blog: { label: "수정", color: "text-syntax-number" },
  samples: { label: "삭제", color: "text-hash" },
  delete: { label: "삭제", color: "text-hash" },
};

type ChangeListProps = { changes: Change[]; current?: string; onUndo: (change: Change) => void };

export const ChangeList = ({ changes, ...props }: ChangeListProps) => {
  const { t } = useTranslation();
  return (
    <>
      <Group name={t("글")} changes={changes.filter((change) => !isSetting(change))} {...props} />
      <Group name={t("설정")} changes={changes.filter(isSetting)} {...props} />
    </>
  );
};

/** 글은 업로드하고 설정은 적용한다. 섞이지 않게 나누어 보인다 */
function Group({ name, changes, current, onUndo }: ChangeListProps & { name: string }) {
  const { t } = useTranslation();
  if (!changes.length) return null;
  return (
    <section aria-label={name} className="pb-2">
      <h2 className="flex h-10 items-center justify-between px-4 text-[13px] font-bold lg:h-[30px] lg:px-3.5">
        {name}
        <span className="font-normal text-text-dim">{changes.length}</span>
      </h2>
      <ul>
        {changes.map((change) => {
          const { label, color } = KIND[change.kind];
          const isCurrent = change.id === current;
          return (
            <li
              key={change.id}
              className={cn(
                "relative flex h-12 items-center gap-2 pr-1 pl-4 text-[15px] transition-colors lg:h-7 lg:pl-3.5 lg:text-[13px]",
                isCurrent ? "bg-selected text-text-strong" : "hover:bg-hover",
              )}
            >
              {change.kind === "about" ? <Icon name="info" size={14} /> : change.kind === "blog" ? <Icon name="sliders" size={14} /> : <MarkdownIcon />}
              <a
                href={changesPath(change.id)}
                title={change.title}
                aria-current={isCurrent ? "true" : undefined}
                className={cn("flex-1 truncate after:absolute after:inset-0", isRemovalKind(change.kind) && "line-through")}
              >
                {change.title}
              </a>
              <span className={color}>{t(label)}</span>
              <button
                type="button"
                aria-label={t("{{title}} 되돌리기", { title: change.title })}
                title={t("되돌리기")}
                onClick={() => onUndo(change)}
                className="relative flex size-11 items-center justify-center rounded text-text-dim transition-colors hover:text-text-strong lg:size-[26px]"
              >
                <Icon name="undo" size={14} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
