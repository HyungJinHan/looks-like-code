// next.config.ts 도 이 파일을 읽는데 거기서는 @ 로 시작하는 주소를 모른다
import { readLinks } from "../lib/sites";
import type { Language } from "../lib/languages";
import profile from "./profile.json";

const links = readLinks(profile.links);

/**
 * 블로그를 내 것으로 바꾸는 곳. 위의 세 줄부터 고친다.
 * 이름 · 직업 · 링크처럼 정보 화면에 나오는 것은 profile.json 과 about.md 에 있고, 글 관리에서도 고칠 수 있다.
 */
export const site = {
  /** 블로그 주소. 뒤에 / 를 붙이지 않는다 */
  url: "https://template.hyungjinhan.com",
  title: "looks-like-code",
  description: "코드 편집기를 닮은 Next.js 블로그 템플릿. 글은 마크다운으로 쓰고 GitHub Pages에 올립니다.",
  /** 화면의 언어. 맨 앞의 것으로 만들고, 둘 이상이면 방문자가 고를 수 있다. 글은 옆에 번역 파일(글.en.md)을 둔 것만 바뀐다 */
  languages: ["ko", "en", "ja"] as readonly Language[],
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
  /** 주소를 메신저에 보낼 때 나오는 그림. 글은 대표 이미지가 먼저다 */
  shareImage: { path: "/assets/img/share.png", width: 1200, height: 630 },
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
  발행: { en: "publishing", ja: "公開" },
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

type Features = {
  /** giscus.app 에서 만든 값. 댓글은 GitHub Discussions 에 글 주소로 저장된다 */
  comments: { repo: `${string}/${string}`; repoId: string; category: string; categoryId: string } | null;
  /** 글마다 조회 수 배지를 보인다. myhits.vercel.app 이 센다 */
  viewCounter: boolean;
  /** 구글 애드센스의 ca-pub- 으로 시작하는 번호. ads.txt 는 src/static 에 넣는다 */
  adsenseClient: string;
  /** 구글 서치 콘솔의 확인 값(content 부분). 파일로 확인할 때는 그 파일을 src/static 에 넣는다 */
  googleVerification: string;
};

/** 골라 쓰는 기능. 비워 두면 화면에도 나오지 않고 바깥 사이트를 부르지도 않는다 */
export const features: Features = {
  comments: null,
  viewCounter: false,
  adsenseClient: "",
  googleVerification: "",
};

export const absoluteUrl = (path: string) => new URL(path, site.url).href;
