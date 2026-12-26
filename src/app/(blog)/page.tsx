import { JsonLd } from "@/components/json-ld";
import { HomeView } from "@/components/post/home-view";
import { isTemplateSite, template } from "@/config/template";
import { t } from "@/lib/i18n";
import { pageMetadata, siteJsonLd } from "@/lib/seo/metadata";

/** 이름을 모르는 사람도 검색으로 찾게 무엇인지 함께 적는다. 내 블로그는 블로그 제목을 그대로 쓴다 */
const windowTitle = isTemplateSite ? t("{{name}} | VS Code를 닮은 Next.js 블로그 템플릿", { name: template.name }) : undefined;

export const metadata = pageMetadata({ path: "/", windowTitle, next: "/page2/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteJsonLd} />
      <HomeView page={1} />
    </>
  );
}
