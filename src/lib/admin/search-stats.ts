import { absoluteUrl, site } from "@/config/site";

/** 구글 서치 콘솔의 실적. path 를 주면 그 글만 걸러서 연다 */
export function googleStats(path?: string) {
  const query = new URLSearchParams({ resource_id: `${site.url}/` });
  if (path) query.set("page", `!${absoluteUrl(path)}`);
  return `https://search.google.com/search-console/performance/search-analytics?${query}`;
}

/** 네이버 서치어드바이저. 글 하나만 골라 여는 주소가 없다 */
export const NAVER_STATS = "https://searchadvisor.naver.com/console/board";
