"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icons";
import { BottomPanel } from "@/components/ui/bottom-panel";
import { TerminalButton, TerminalFrame, TerminalWindow } from "@/components/ui/terminal-window";
import { closeTerminal, openTerminal, useTerminalHeight } from "@/hooks/use-terminal";
import { useIsDesktop } from "@/hooks/use-media";
import { cn } from "@/lib/utils";
import { Mark, STATUS, type Status } from "./step-list";

type ProgressPanelProps = { /** 없으면 지울 수 없는 때다 */ onClear?: () => void; children: ReactNode };

/** 진행 상황을 터미널에 나온 것처럼 보인다. PC 는 블로그의 터미널과 같은 창, 휴대폰은 아래에서 올라오는 창이다 */
export function ProgressPanel({ onClear, children }: ProgressPanelProps) {
  const { t } = useTranslation();
  const isOpen = useTerminalHeight() > 0;
  const title = t("진행 상황");
  const content = <div aria-live="polite">{children}</div>;
  if (useIsDesktop()) {
    return (
      <TerminalFrame className="relative shrink-0">
        {isOpen && (
          <TerminalWindow title={title} onClear={onClear}>
            {content}
          </TerminalWindow>
        )}
      </TerminalFrame>
    );
  }
  return (
    <BottomPanel
      title={title}
      height={330}
      closeBelow={140}
      open={isOpen}
      onOpenChange={(open) => !open && closeTerminal()}
      tabs={[{ label: title, content: <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-3.5 font-mono text-sm leading-6">{content}</div> }]}
    />
  );
}

const Text = ({ status: { state, text } }: { status: Status }) => (
  <span className="flex min-w-0 items-center">
    <Mark state={state} />
    <span className={cn("truncate", STATUS[state].color)}>{text}</span>
  </span>
);

/** 상태 줄의 버튼. 창을 닫아 두면 어디까지 됐는지 옆에 짧게 보인다 */
export const ProgressButton = ({ status }: { status?: Status }) => {
  const { t } = useTranslation();
  return (
    <TerminalButton label={t("진행 상황")} title={t("진행 상황 (Ctrl+`)")}>
      {status && <span className="ml-2.5 max-w-80"><Text status={status} /></span>}
    </TerminalButton>
  );
};

/** 휴대폰에는 상태 줄이 없어 화면 안의 줄로 다시 연다 */
export const ProgressRow = ({ status, className }: { status?: Status; className?: string }) => {
  const { t } = useTranslation();
  return (
    status && (
      <button type="button" onClick={openTerminal} className={cn("flex h-12 w-full items-center gap-3 border-y px-4 text-left text-sm active:bg-selected lg:hidden", className)}>
        <Icon name="terminal" size={16} className="shrink-0 text-text-dim" />
        <span className="shrink-0 text-text-strong">{t("진행 상황")}</span>
        <span className="flex min-w-0 flex-1 justify-end">
          <Text status={status} />
        </span>
      </button>
    )
  );
};
