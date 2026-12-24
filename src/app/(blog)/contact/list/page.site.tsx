import Link from "next/link";
import { EditorPage } from "@/components/editor/editor-page";
import { Icon } from "@/components/icons";
import { ContactList } from "@/components/template/posted-contacts";
import { T } from "@/components/ui/t";
import { template } from "@/config/template";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

const TITLE = "문의 목록";

export const metadata = pageMetadata({ path: "/contact/list/", title: t(TITLE), description: t("{{name}}에 올라온 문의와 답", { name: template.name }) });

export default function ContactListPage() {
  return (
    <EditorPage
      title={<T k={TITLE} />}
      icon={<Icon name="talk" size={14} />}
      crumbs={[{ label: <T k="문의하기" />, href: "/contact/" }, { label: <T k={TITLE} /> }]}
      stackAside
      aside={
        <>
          <h2 className="mb-3 text-[15px] font-bold text-heading lg:text-[13px]"><T k="찾는 문의가 없나요?" /></h2>
          <Link href="/contact/" className="inline-flex items-center gap-[7px] py-2 text-[15px] text-link hover:underline lg:py-0 lg:text-[13px]">
            <Icon name="talk" size={15} />
            <T k="문의하기" />
          </Link>
        </>
      }
    >
      <div className="max-w-[720px]">
        <h1 className="mb-1.5 text-[26px] leading-[1.3] font-medium text-heading lg:text-[28px]"><T k={TITLE} /></h1>
        <p className="mb-6 text-[15px] text-text-dim lg:mb-7"><T k="올라온 문의입니다. 누르면 GitHub에서 답을 볼 수 있습니다." /></p>
        <ContactList />
      </div>
    </EditorPage>
  );
}
