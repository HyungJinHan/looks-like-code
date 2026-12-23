"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Icon, type IconName } from "@/components/icons";
import { buttonStyle } from "@/components/ui/button";
import type { SamplesChange } from "@/lib/admin/changes";
import { restore } from "@/lib/admin/discard";
import { removalStore } from "@/lib/admin/drafts";
import { changesPath } from "@/lib/admin/route";
import type { Row } from "@/lib/admin/rows";
import { isSample } from "@/lib/template/samples";
import { cn } from "@/lib/utils";
import type { Confirm } from "./confirm-dialog";

const BUTTON = "h-11 px-2.5 text-[15px] whitespace-nowrap max-lg:flex-1 lg:h-8 lg:px-3.5";
/** 남는 글이 많으면 몇 개만 적는다 */
const KEPT_LIMIT = 5;

type SamplesProps = { rows: Row[]; /** 손대지 않은 예시 글 */ samples: Row[]; /** 지우고 아직 올리지 않은 것 */ removed?: SamplesChange; onAsk: (confirm: Confirm) => void };

/** 템플릿에 들어 있던 예시 글을 한 번에 지운다. 지울 것이 없으면 나오지 않는다 */
export function Samples({ rows, samples, removed, onAsk }: SamplesProps) {
  const { t } = useTranslation();
  if (removed) {
    return (
      <Strip icon="check" color="text-code" text={t("예시 글 {{count}}개를 목록에서 지웠습니다. «변경 사항»에서 «삭제하기»를 누르면 블로그에서도 사라집니다.", { count: removed.posts.length })}>
        <button type="button" onClick={() => restore(removed)} className={cn(buttonStyle("outline"), BUTTON)}>
          {t("되돌리기")}
        </button>
        <a href={changesPath(removed.id)} className={cn(buttonStyle(), BUTTON)}>
          {t("변경 사항 보기")}
        </a>
      </Strip>
    );
  }
  if (!samples.length) return null;
  const ask = () =>
    onAsk({
      title: t("예시 글 {{count}}개를 지울까요?", { count: samples.length }),
      description: t("영어와 일본어 번역도 함께 지웁니다. «변경 사항»에서 «삭제하기»를 누르면 블로그에서도 사라집니다. 이전 내용은 GitHub 기록에 남아 되살릴 수 있습니다."),
      detail: <Lists samples={samples} kept={rows.filter((row) => !samples.includes(row))} />,
      action: t("{{count}}개 지우기", { count: samples.length }),
      run: () => {
        for (const { id, sha } of samples) removalStore.save({ id, sha: sha!, savedAt: Date.now(), isSample: true });
      },
    });
  return (
    <Strip icon="info" color="text-link" text={t("템플릿에 들어 있던 예시 글이 남아 있습니다. 다 읽었으면 한 번에 지울 수 있습니다.")}>
      <button type="button" onClick={ask} className={cn(buttonStyle("outline"), BUTTON)}>
        {t("예시 글 모두 지우기")}
      </button>
    </Strip>
  );
}

const Strip = ({ icon, color, text, children }: { icon: IconName; color: string; text: string; children: ReactNode }) => (
  <div
    role="status"
    className="mx-4 mb-3 flex flex-col gap-2.5 rounded-md border border-field-line bg-shell p-3 break-keep lg:mx-0 lg:mb-3.5 lg:flex-row lg:items-center lg:gap-4 lg:p-2 lg:pl-3"
  >
    <p className="flex flex-1 gap-[9px] text-[15px] leading-relaxed lg:text-sm">
      <Icon name={icon} size={17} className={cn("mt-1 shrink-0 lg:mt-[3px]", color)} />
      {text}
    </p>
    <div className="flex shrink-0 gap-2">{children}</div>
  </div>
);

function Lists({ samples, kept }: { samples: Row[]; kept: Row[] }) {
  const { t } = useTranslation();
  // 고친 예시 글은 왜 남는지 궁금할 수 있어 먼저 적는다
  const sorted = [...kept.filter(({ id }) => isSample(id)), ...kept.filter(({ id }) => !isSample(id))];
  const rest = sorted.length - KEPT_LIMIT;
  return (
    <>
      <Titles heading={t("지울 글")} count={samples.length} items={samples.map((row) => [row, row.categories.at(-1)])} />
      {kept.length > 0 && (
        <Titles
          heading={t("남길 글")}
          count={kept.length}
          items={sorted.slice(0, KEPT_LIMIT).map((row) => [row, isSample(row.id) ? t("내가 고친 글") : t("내가 쓴 글")])}
        />
      )}
      {rest > 0 && <p className="text-[13px] text-text-dim">{t("그 밖에 {{count}}개", { count: rest })}</p>}
    </>
  );
}

const Titles = ({ heading, count, items }: { heading: string; count: number; items: [row: Row, note?: string][] }) => (
  <section className="mb-3.5 last:mb-0">
    <h3 className="mb-1.5 text-[13px] font-bold text-text-strong">
      {heading} <span className="font-normal text-text-dim">{count}</span>
    </h3>
    <ul className="text-[15px] leading-7 lg:text-sm lg:leading-[26px]">
      {items.map(([{ id, title }, note]) => (
        <li key={id} className="flex items-baseline justify-between gap-2.5">
          <span className="min-w-0 truncate">{title}</span>
          <span className="shrink-0 text-[13px] text-text-dim">{note}</span>
        </li>
      ))}
    </ul>
  </section>
);
