import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { buttonStyle } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const BOX_BUTTON = "w-full lg:h-8";
const COLOR = { warning: ["border-syntax-number/55", "text-syntax-number"], done: ["border-code/55", "text-code"], failed: ["border-hash/55", "text-hash"] };

type BoxProps = { tone: keyof typeof COLOR; title: string; text: ReactNode; children?: ReactNode };

/** 한 일의 결과와 이어서 할 수 있는 일. 업데이트와 블로그 설정이 함께 쓴다 */
export const Box = ({ tone, title, text, children }: BoxProps) => (
  <section role={tone === "failed" ? "alert" : "status"} className={cn("rounded-md border p-3 text-sm leading-relaxed lg:text-[13px]", COLOR[tone][0])}>
    <p className={cn("font-bold", COLOR[tone][1])}>{title}</p>
    <p className="mt-1">{text}</p>
    {children && <div className="mt-2.5 flex flex-col gap-2">{children}</div>}
  </section>
);

type LinkButtonProps = { href: string; variant?: "primary" | "outline"; children: ReactNode };

export const LinkButton = ({ href, variant, children }: LinkButtonProps) => (
  <a href={href} target="_blank" rel="noopener" className={cn(buttonStyle(variant), BOX_BUTTON)}>
    {children}
    <Icon name="external" size={14} />
  </a>
);
