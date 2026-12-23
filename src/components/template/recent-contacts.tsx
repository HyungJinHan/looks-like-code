"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { template } from "@/config/template";
import { fetchRecent, type RecentContact } from "@/lib/template/contact";

/** 최근에 올라온 문의. 받지 못했거나 하나도 없으면 보이지 않는다 */
export function RecentContacts() {
  const { t } = useTranslation();
  const [contacts, setContacts] = useState<RecentContact[]>([]);
  useEffect(() => {
    fetchRecent().then(setContacts, () => {});
  }, []);
  if (contacts.length === 0) return null;
  return (
    <section>
      <h2 className="mb-3 text-[15px] font-bold text-heading lg:text-[13px]">{t("최근 문의")}</h2>
      {contacts.map(({ number, title, kind, isClosed, comments }) => (
        <a
          key={number}
          href={`https://github.com/${template.repo}/issues/${number}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group block py-2.5 lg:py-[7px]"
        >
          <span className="block text-[15px] break-keep text-link group-hover:underline lg:text-[13px]">{title}</span>
          <span className="mt-0.5 flex gap-2 text-xs text-text-dim">
            {t(kind)}
            {isClosed ? <span className="text-syntax-string">{t("해결됨")}</span> : comments > 0 && <span>{t("답글 {{count}}", { count: comments })}</span>}
          </span>
        </a>
      ))}
    </section>
  );
}
