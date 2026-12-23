import { z } from "zod";
import { t } from "@/lib/i18n";

/**
 * 블로그 설정. 원본은 config/blog.json 이고 글 관리에서 고친다.
 * 업데이트할 때 주인의 파일은 건드리지 않으므로, 항목을 새로 더할 때는 없을 때의 값을 함께 정한다.
 */
const settingsSchema = z.strictObject({
  title: z.string(),
  description: z.string(),
  /** 주소를 메신저에 보낼 때 나오는 그림. 비워 두면 제목과 정보로 만든다 */
  shareImage: z.string().default(""),
  /** 정사각형 그림 하나. 비워 두면 assets/img/favicons 를 그대로 쓴다 */
  icon: z.string().default(""),
  /** 맨 앞의 것으로 만들고, 둘 이상이면 방문자가 고를 수 있다 */
  languages: z.array(z.enum(["ko", "en", "ja"])).min(1),
  /** giscus.app 에서 만든 값. 댓글은 GitHub Discussions 에 글 주소로 저장된다 */
  comments: z.strictObject({ repo: z.string(), repoId: z.string(), category: z.string(), categoryId: z.string() }).nullable(),
  /** 글마다 조회 수 배지를 보인다. myhits.vercel.app 이 센다 */
  viewCounter: z.boolean(),
  /** 구글 애드센스의 ca-pub- 으로 시작하는 번호. ads.txt 는 이 번호로 만든다 (scripts/copy-static.mjs) */
  adsenseClient: z.string(),
  /** 구글 서치 콘솔의 확인 값(content 부분) */
  googleVerification: z.string(),
});

export type BlogSettings = z.infer<typeof settingsSchema>;

export const BLOG_FILE = "src/config/blog.json";

export function parseSettings(source: string): BlogSettings {
  try {
    return settingsSchema.parse(JSON.parse(source));
  } catch {
    // 모르는 항목을 두고 고치면 그 항목이 사라진다
    throw new Error(t("설정 파일의 모양이 다릅니다. {{file}} 을 확인해 주세요.", { file: BLOG_FILE }));
  }
}

/** 항목의 순서가 늘 같아서 고친 줄만 달라진다 */
export const writeSettings = (settings: BlogSettings) => `${JSON.stringify(settingsSchema.parse(settings), null, 2)}\n`;
