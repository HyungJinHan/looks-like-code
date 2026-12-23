import { RECENT_COUNT, RELEASES } from "@/lib/releases";

export const dynamic = "force-static";

/** 글 관리에서 새 소식 창을 열 때만 받는다 */
export const GET = () => Response.json(RELEASES.slice(0, RECENT_COUNT));
