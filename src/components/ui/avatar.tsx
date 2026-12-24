import { Icon } from "@/components/icons";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** 그림의 모서리 쪽 선이 원에 잘리지 않게 조금 줄여서 넣는다. 프로필 사진을 뺐으면 사람 아이콘이 나온다 */
export const Avatar = ({ src = site.avatar, className }: { src?: string; className: string }) => (
  <span className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-full", src ? "bg-white" : "bg-selected text-text-strong", className)}>
    {src ? <img src={src} alt="" width={72} height={72} className="size-[78%] object-cover" /> : <Icon name="person" className="size-[62%]" />}
  </span>
);
