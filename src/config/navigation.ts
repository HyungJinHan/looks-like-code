import type { IconName } from "@/components/icons";
import { isTemplateSite } from "./template";

type NavigationItem = { icon: IconName; label: string; href: string };

export const navigation: NavigationItem[] = [
  { icon: "home", label: "홈", href: "/" },
  { icon: "category", label: "카테고리", href: "/categories/" },
  { icon: "tag", label: "태그", href: "/tags/" },
  { icon: "archive", label: "아카이브", href: "/archives/" },
  { icon: "info", label: "정보", href: "/about/" },
  ...(isTemplateSite
    ? ([
        { icon: "news", label: "릴리스 노트", href: "/releases/" },
        { icon: "talk", label: "문의하기", href: "/contact/" },
      ] as const)
    : []),
];

/** 홈은 2쪽부터 주소가 /page2/ 다 */
export const isCurrent = (href: string, pathname: string) =>
  href === "/" ? /^\/(page\d+\/?)?$/.test(pathname) : pathname.startsWith(href);
