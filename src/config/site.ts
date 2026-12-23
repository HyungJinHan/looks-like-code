// next.config.ts 도 이 파일을 읽는데 거기서는 @ 로 시작하는 주소를 모른다
import { SHARE_PATH, SHARE_SIZE } from "../lib/share-card";
import { readLinks } from "../lib/sites";
import type { BlogSettings } from "../lib/blog-settings";
import type { Language } from "../lib/languages";
import blog from "./blog.json";
import { deployment } from "./deployment";
import profile from "./profile.json";

const { title, description, shareImage, icon, languages, ...options } = blog as BlogSettings;
const links = readLinks(profile.links);

/** 비워 두면 GitHub Pages 설정의 주소를 쓴다. 다른 주소를 쓸 때만 "https://…" 로 적고, 뒤에 / 를 붙이지 않는다 */
const MY_URL: string = "";

/**
 * 블로그를 내 것으로 바꾸는 곳.
 * 제목 · 소개 · 공유 그림 · 아이콘 · 언어 · 댓글 · 광고는 blog.json 에, 이름 · 직업 · 링크처럼 정보 화면에 나오는 것은 profile.json 과 about.md 에 있고, 글 관리에서도 고칠 수 있다.
 */
export const site = {
  /** 블로그 주소 */
  url: MY_URL || deployment.url || "http://localhost:4871",
  title,
  description,
  /** 화면의 언어. 맨 앞의 것으로 만들고, 둘 이상이면 방문자가 고를 수 있다. 글은 옆에 번역 파일(글.en.md)을 둔 것만 바뀐다 */
  languages: languages as readonly Language[],
  postsPerPage: 10,

  tagline: profile.tagline,
  author: profile.name,
  job: profile.job,
  links,
  /** 글쓴이 이름에 거는 주소. GitHub 가 없으면 맨 앞의 링크 */
  authorUrl: (links.find(({ icon }) => icon === "github") ?? links.at(0))?.url,

  logo: "/assets/img/logo.png",
  avatar: profile.avatar,
  favicons: "/assets/img/favicons",
  /** 올린 아이콘으로 favicons 를 만들었다. 이때는 SVG 가 없다 */
  hasOwnIcon: Boolean(icon),
  /** 주소를 메신저에 보낼 때 나오는 그림. 글은 대표 이미지가 먼저다 */
  shareImage: { path: shareImage || SHARE_PATH, ...SHARE_SIZE },
  /** 글 아래에 적는 글의 라이선스 */
  license: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
} as const;

/** 카테고리와 태그를 다른 언어로 볼 때의 이름. 적지 않은 것은 글에 쓴 이름 그대로 보이고, 주소는 바뀌지 않는다 */
export const names: Record<string, Partial<Record<Language, string>>> = {
  사용법: { en: "Guide", ja: "使い方" },
  시작하기: { en: "Getting started", ja: "はじめに" },
  글쓰기: { en: "Writing", ja: "書き方" },
  예시: { en: "Examples", ja: "例" },
  템플릿: { en: "template", ja: "テンプレート" },
  "글 관리": { en: "post manager", ja: "記事の管理" },
  업데이트: { en: "updates", ja: "アップデート" },
  마크다운: { en: "markdown", ja: "マークダウン" },
  문법: { en: "syntax", ja: "文法" },
  설정: { en: "settings", ja: "設定" },
  업로드: { en: "uploading", ja: "アップロード" },
  프로필: { en: "profile", ja: "プロフィール" },
  도메인: { en: "domain", ja: "ドメイン" },
  댓글: { en: "comments", ja: "コメント" },
  광고: { en: "ads", ja: "広告" },
  터미널: { en: "terminal", ja: "ターミナル" },
  단축키: { en: "shortcuts", ja: "ショートカット" },
  사진: { en: "photos", ja: "写真" },
  동영상: { en: "videos", ja: "動画" },
  코드: { en: "code", ja: "コード" },
  수식: { en: "math", ja: "数式" },
};

/** 골라 쓰는 기능. 비워 두면 화면에도 나오지 않고 바깥 사이트를 부르지도 않는다 */
export const features = options;

export const absoluteUrl = (path: string) => new URL(path, site.url).href;
