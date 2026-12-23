"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BOTTOM_ITEM, CURRENT } from "@/components/editor/nav-style";
import { SettingsSheet } from "@/components/editor/settings-sheet";
import { Icon } from "@/components/icons";
import { ABOUT_PATH, changesPath, LIST_PATH } from "@/lib/admin/route";
import { cn } from "@/lib/utils";
import { BLOG, changesLabel } from "./admin-shell";

/** 휴대폰의 아래 메뉴 */
export const MobileNav = ({ screen, changeCount = 0 }: { screen: "list" | "changes" | "about"; changeCount?: number }) => {
  const { t } = useTranslation();
  return (
    <nav aria-label={t("아래 메뉴")} className="fixed inset-x-0 bottom-0 z-20 flex h-nav items-start border-t bg-shell px-safe lg:hidden">
      <a href={LIST_PATH} aria-current={screen === "list" ? "page" : undefined} className={cn(BOTTOM_ITEM, screen === "list" && CURRENT)}>
        <Icon name="list" size={21} />{t("글 목록")}
      </a>
      <a
        href={changesPath()}
        aria-label={changesLabel(changeCount)}
        aria-current={screen === "changes" ? "page" : undefined}
        className={cn(BOTTOM_ITEM, screen === "changes" && CURRENT)}
      >
        <Icon name="branch" size={21} />
        <span>{t("변경 사항")}{changeCount > 0 && ` ${changeCount}`}</span>
      </a>
      <a href={ABOUT_PATH} aria-current={screen === "about" ? "page" : undefined} className={cn(BOTTOM_ITEM, screen === "about" && CURRENT)}>
        <Icon name="info" size={21} />
        {t("정보")}
      </a>
      <a {...BLOG} className={BOTTOM_ITEM}>
        <Icon name="home" size={21} />
        {t("블로그")}
      </a>
      <ThemeButton />
    </nav>
  );
};

function ThemeButton() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(true)} className={BOTTOM_ITEM}>
        <Icon name="settings" size={21} />
        {t("설정")}
      </button>
      <SettingsSheet open={isOpen} onOpenChange={setIsOpen} />
    </>
  );
}
