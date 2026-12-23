"use client";

import { useEffect } from "react";
import { site } from "@/config/site";
import { changeLanguage } from "@/lib/i18n";
import { LANGUAGES } from "@/lib/languages";
import { useSetting } from "./use-root-data";

/** 방문자가 고른 언어 */
export const useLanguage = () => useSetting("language", site.languages[0]);

/** 고른 언어의 문구를 받아 화면에 입힌다. 받지 못하면 보던 언어로 둔다 */
export function LanguageLoader() {
  const [language] = useLanguage();
  useEffect(() => {
    const root = document.documentElement;
    root.lang = LANGUAGES[language].tag;
    changeLanguage(language)
      .catch(() => {})
      .finally(() => delete root.dataset.translating);
  }, [language]);
  return null;
}
