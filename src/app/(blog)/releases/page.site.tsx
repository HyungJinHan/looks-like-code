import Link from "next/link";
import { EditorPage } from "@/components/editor/editor-page";
import { Icon } from "@/components/icons";
import { ReleaseSections, ReleaseVersion } from "@/components/template/release-sections";
import { VersionList } from "@/components/template/version-list";
import { template, templateLinks } from "@/config/template";
import { RECENT_COUNT, RELEASES } from "@/lib/releases";
import { pageMetadata } from "@/lib/seo/metadata";
import { releaseId } from "@/lib/template/versions";

const TITLE = "릴리스 노트";

export const metadata = pageMetadata({ path: "/releases/", title: TITLE, description: `${template.name}가 바뀔 때마다 적는 기록` });

const recent = RELEASES.slice(0, RECENT_COUNT);

export default function ReleasesPage() {
  return (
    <EditorPage
      title={TITLE}
      icon={<Icon name="news" size={14} />}
      crumbs={[{ label: TITLE }]}
      aside={
        <>
          <VersionList releases={recent.map(({ version, date }) => ({ version, date }))} />
          <h2 className="mb-3 text-[13px] font-bold text-heading">바뀐 것이 이상한가요?</h2>
          <Link href="/contact/" className="inline-flex items-center gap-[7px] text-[13px] text-link hover:underline">
            <Icon name="talk" size={15} />
            문의하기
          </Link>
        </>
      }
    >
      <div className="max-w-[720px]">
        <h1 className="mb-1.5 text-[26px] leading-[1.3] font-medium text-heading lg:text-[28px]">{TITLE}</h1>
        <p className="mb-6 text-[15px] text-text-dim lg:mb-7">{template.name}가 바뀔 때마다 여기에 적습니다.</p>
        {recent.map((release, index) => (
          <section key={release.version} id={releaseId(release.version)} className="scroll-mt-24 border-t pt-5 pb-6 lg:pt-[22px] lg:pb-7">
            <ReleaseVersion release={release}>{index === 0 && <span className="font-sans text-[13px] text-syntax-string">최신</span>}</ReleaseVersion>
            <h2 className="mt-1.5 text-xl leading-[1.4] font-bold text-heading lg:text-[21px]">{release.title}</h2>
            <ReleaseSections release={release} />
          </section>
        ))}
        {RELEASES.length > RECENT_COUNT && (
          <a
            href={templateLinks.olderReleases}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[52px] items-center justify-between border-y px-1 text-base text-link transition-colors hover:bg-hover lg:h-10 lg:text-[15px]"
          >
            이전 버전은 GitHub에서 보기
            <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </EditorPage>
  );
}
