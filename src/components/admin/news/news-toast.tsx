"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { template, templateLinks } from "@/config/template";
import type { Notice } from "@/lib/template/notice";
import { withParticle } from "@/lib/template/versions";
import { cn } from "@/lib/utils";

const ACTION = "flex h-11 items-center rounded-[3px] px-3.5 text-[15px] transition hover:brightness-110 lg:h-7 lg:px-3 lg:text-[13px]";

type NewsToastProps = { notice: Notice; onDetail: () => void; onClose: () => void };

/** 수정 버전은 VS Code 처럼 구석에서 짧게 알린다 */
export const NewsToast = ({ notice: { kind, to }, onDetail, onClose }: NewsToastProps) => (
  <Frame onClose={onClose} message={kind === "updated" ? `템플릿을 ${withParticle(to.version, "로")} 바꿨습니다.` : `템플릿 ${withParticle(to.version, "이")} 나왔습니다.`} summary={to.summary}>
    {kind === "available" && (
      <a href={templateLinks.updating} target="_blank" rel="noopener" className={cn(ACTION, "bg-selected text-text-strong")}>
        가져오는 방법
      </a>
    )}
    <button type="button" onClick={onDetail} className={cn(ACTION, "bg-primary text-white")}>
      자세히
    </button>
  </Frame>
);

type FrameProps = { message: string; summary: string; onClose: () => void; children: ReactNode };

const Frame = ({ message, summary, onClose, children }: FrameProps) => (
  <div
    role="status"
    className="fixed inset-x-2.5 bottom-[calc(var(--spacing-nav)+10px)] z-30 animate-toast rounded border border-field-line bg-widget p-2.5 pl-3 break-keep shadow-[0_0_10px_rgb(0_0_0/.36)] sm:left-auto sm:w-[450px] lg:right-3 lg:bottom-[34px]"
  >
    <div className="flex items-start gap-[9px]">
      <Icon name="info" size={17} className="mt-[3px] shrink-0 text-link lg:mt-0.5" />
      <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-text-strong lg:text-[13px]">
        {message} {summary}
      </p>
      <button
        type="button"
        aria-label="알림 닫기"
        onClick={onClose}
        className="-m-3 rounded p-3.5 text-text-dim transition-colors hover:text-text-strong lg:m-0 lg:p-[3px] lg:hover:bg-hover"
      >
        <Icon name="close" size={15} />
      </button>
    </div>
    <div className="mt-3 flex items-center gap-2 lg:mt-2.5">
      <span className="min-w-0 flex-1 text-xs text-text-dim">출처: {template.name}</span>
      {children}
    </div>
  </div>
);
