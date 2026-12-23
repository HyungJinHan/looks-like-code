"use client";

import { useTranslation } from "react-i18next";
import { Icon, MarkdownIcon } from "@/components/icons";
import { isRemovalKind, type Change } from "@/lib/admin/changes";
import { pick, unpick } from "@/lib/admin/picks";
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

type ChangeListProps = { changes: Change[]; picked: Change[]; current?: string; onUndo: (change: Change) => void };

/** 담은 것은 한꺼번에 올라가고, 담지 않은 것은 남는다 */
export const ChangeList = ({ changes, picked, ...props }: ChangeListProps) => {
  const { t } = useTranslation();
  return (
    <>
      <Group name={t("올릴 것")} changes={picked} isPicked {...props} />
      <Group name={t("변경 사항")} changes={changes.filter((change) => !picked.includes(change))} {...props} />
    </>
  );
};

type GroupProps = Omit<ChangeListProps, "picked"> & { name: string; isPicked?: boolean };

function Group({ name, changes, isPicked, current, onUndo }: GroupProps) {
  const { t } = useTranslation();
  if (!changes.length) return null;
  const move = isPicked ? unpick : pick;
  return (
    <section aria-label={name} className="pb-2">
      <h2 className="flex h-11 items-center gap-2 pr-1 pl-4 text-[13px] font-bold lg:h-[30px] lg:pl-3.5">
        {name}
        <span className="font-normal text-text-dim tabular-nums">{changes.length}</span>
        <button type="button" onClick={() => move(changes)} className="ml-auto flex h-11 items-center px-3 font-normal text-link lg:h-[26px] lg:px-1.5 lg:text-xs">
          {isPicked ? t("모두 빼기") : t("모두 담기")}
        </button>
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
              <button
                type="button"
                aria-label={isPicked ? t("{{title}} 빼기", { title: change.title }) : t("{{title}} 담기", { title: change.title })}
                title={isPicked ? t("올릴 것에서 빼기") : t("올릴 것에 담기")}
                onClick={() => move([change])}
                className="relative -ml-2 flex size-11 shrink-0 items-center justify-center rounded text-text-strong transition-colors hover:bg-field-line lg:size-[26px]"
              >
                <Icon name={isPicked ? "minus" : "plus"} size={15} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
