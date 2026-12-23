"use client";

import { Dialog, Popover } from "radix-ui";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { Menu } from "@/components/ui/menu";
import { template, templateLinks } from "@/config/template";
import { cn } from "@/lib/utils";
import { BOTTOM_SHEET, OVERLAY } from "./sheet-style";
import { useTemplateNews } from "./template-news";

const ITEM =
  "flex h-[50px] w-full items-center gap-3 rounded px-2.5 text-left text-base transition-colors hover:bg-hover active:bg-selected lg:h-[34px] lg:text-[13px]";

function useHelpLabel() {
  const { newer } = useTemplateNews();
  return newer ? "도움말, 새 버전 있음" : "도움말";
}

/** 새 버전이 있으면 점을 찍는다 */
function HelpIcon() {
  const { newer } = useTemplateNews();
  return (
    <span className="relative">
      <Icon name="help" size={22} />
      {newer && <span aria-hidden="true" className="absolute -top-px -right-px size-2 rounded-full bg-syntax-number" />}
    </span>
  );
}

/** PC 의 왼쪽 메뉴 */
export const HelpMenu = ({ className }: { className: string }) => (
  <Menu label={useHelpLabel()} tip="도움말" side="right" className={className} width="w-[290px]" icon={<HelpIcon />}>
    <HelpItems Close={Popover.Close} />
  </Menu>
);

/** 휴대폰의 위 메뉴 */
export const HelpSheet = ({ className }: { className: string }) => (
  <Dialog.Root>
    <Dialog.Trigger aria-label={useHelpLabel()} className={className}>
      <HelpIcon />
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className={OVERLAY}>
        <Dialog.Content aria-describedby={undefined} className={cn(BOTTOM_SHEET, "px-2 pt-3 pb-[max(22px,env(safe-area-inset-bottom))]")}>
          <Dialog.Title className="sr-only">도움말</Dialog.Title>
          <HelpItems Close={Dialog.Close} />
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog.Portal>
  </Dialog.Root>
);

function HelpItems({ Close }: { Close: typeof Popover.Close | typeof Dialog.Close }) {
  const { installed, newer, openNews, openNewer } = useTemplateNews();
  return (
    <>
      <Close onClick={openNews} className={ITEM}>
        <Icon name="news" />새 소식
      </Close>
      <HelpLink icon="info" href={`${template.site}/`}>
        사용 안내
      </HelpLink>
      <HelpLink icon="talk" href={templateLinks.contact(installed)}>
        문의하기
      </HelpLink>
      <div className="mx-2.5 mt-1.5 flex min-h-[56px] items-center justify-between border-t pt-1.5 text-base text-text-dim lg:min-h-10 lg:text-[13px]">
        쓰고 있는 버전 {installed}
        {newer && (
          <Close onClick={openNewer} className="min-h-11 text-syntax-number hover:underline lg:min-h-[26px]">
            {newer.version} 보기
          </Close>
        )}
      </div>
    </>
  );
}

const HelpLink = ({ icon, href, children }: { icon: IconName; href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className={ITEM}>
    <Icon name={icon} />
    <span className="flex-1">{children}</span>
    <Icon name="external" size={14} className="text-text-dim" />
  </a>
);
