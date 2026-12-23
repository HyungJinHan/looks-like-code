import Link from "next/link";
import { Icon } from "@/components/icons";
import { T } from "@/components/ui/t";
import { features, site } from "@/config/site";
import { t } from "@/lib/i18n";
import { getImageSize, getImageSources } from "@/lib/markdown/image";
import type { Post } from "@/lib/posts";
import { formatDate, toKstIso } from "@/lib/posts/date";
import { categoryPath } from "@/lib/posts/paths";
import { slugify } from "@/lib/posts/slug";
import { originalPath } from "@/lib/posts/translation";
import { Name } from "./name";

/** 조회 수는 블로그 주소와 글 주소로 쌓인다. 번역은 원본과 함께 센다. 둘 중 하나가 바뀌면 처음부터 다시 센다 */
const viewBadge = (post: Post) =>
  `https://myhits.vercel.app/api/hit/${slugify(site.url)}${encodeURIComponent(slugify(decodeURI(originalPath(post.url))))}?color=blue&label=${encodeURIComponent("\u00a0VIEW\u00a0")}&size=medium`;

export function PostHeader({ post, minutes }: { post: Post; minutes: number }) {
  const published = formatDate(post.date);
  const updated = post.updatedAt && formatDate(post.updatedAt);
  return (
    <header className="pb-1">
      <h1 className="mb-3.5 text-2xl leading-[1.3] font-bold text-heading lg:mb-5 lg:text-[32px]">
        [<Name of={post.categories[1] ?? post.categories[0]} />] {post.title}
      </h1>
      <Link
        href={categoryPath(post.categories.at(-1)!)}
        className="inline-flex items-center gap-2 text-[17px] text-link hover:underline lg:text-lg"
      >
        <Icon name="folder" size={20} />
        <Name of={post.categories} />
      </Link>
      <p className="mt-2 mb-3 text-[17px] text-heading">{post.description}</p>
      <div className="mb-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm text-text-dim">
        <span>
          <T k="게시 <time>{{date}}</time>" values={{ date: published }} parts={{ time: { as: "time", dateTime: toKstIso(post.date), className: "font-bold" } }} />
        </span>
        {post.updatedAt && updated !== published && (
          <span>
            · <T k="업데이트 <time>{{date}}</time>" values={{ date: updated! }} parts={{ time: { as: "time", dateTime: toKstIso(post.updatedAt), className: "font-bold" } }} />
          </span>
        )}
        {features.viewCounter && <img src={viewBadge(post)} alt={t("조회 수")} height={20} className="ml-auto h-5" />}
      </div>
      {post.image && (
        <img
          src={post.image.path}
          alt={post.image.alt}
          {...getImageSize(post.image.path)}
          {...getImageSources(post.image.path)}
          fetchPriority="high"
          className="h-[200px] w-full rounded-md bg-white object-contain lg:h-[340px]"
        />
      )}
      <div className="mt-4 flex justify-between text-sm text-text-dim">
        <span>
          By{" "}
          {site.authorUrl ? (
            <a href={site.authorUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-text hover:underline">
              {site.author}
            </a>
          ) : (
            <b className="text-text">{site.author}</b>
          )}
        </span>
        <span>
          <T k="약 <b>{{count}}분</b> 소요" values={{ count: minutes }} parts={{ b: { as: "b" } }} />
        </span>
      </div>
    </header>
  );
}
