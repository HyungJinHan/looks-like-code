import { useTranslation } from "react-i18next";
import { buttonStyle } from "@/components/ui/button";
import type { Publishing } from "@/hooks/use-publish";
import { cn } from "@/lib/utils";
import { BLOG } from "../admin-shell";
import { Box, BOX_BUTTON, LinkButton } from "../result-box";

/** 블로그 설정을 적용한 결과. 마음에 들지 않으면 적용하기 전으로 되돌린다 */
export const AppliedForm = (props: { publishing: Publishing; onRevert: () => void }) => (
  <div className="px-4 pt-4 pb-[18px] break-keep lg:px-3.5 lg:pt-0 lg:pb-3.5">
    <Result {...props} />
  </div>
);

function Result({ publishing: { step, failure, applied }, onRevert }: { publishing: Publishing; onRevert: () => void }) {
  const { t } = useTranslation();
  const isRevert = applied?.isRevert;
  const revertButton = (variant?: "outline") => (
    <button type="button" onClick={onRevert} className={cn(buttonStyle(variant), BOX_BUTTON)}>
      {t("되돌리기")}
    </button>
  );
  if (failure && step === "save") {
    return <Box tone="failed" title={t("되돌리지 못했습니다")} text={t("저장하지 못해 블로그와 설정은 그대로입니다.")} />;
  }
  if (failure) {
    return isRevert ? (
      <Box tone="failed" title={t("되돌리지 못했습니다")} text={t("파일은 되돌렸지만 블로그를 새로 만들지 못했습니다. 블로그는 마지막으로 만든 모습 그대로 열립니다.")} />
    ) : (
      <Box tone="failed" title={t("설정을 적용하지 못했습니다")} text={t("블로그는 이전 모습 그대로 열립니다. 되돌리면 설정 파일도 적용하기 전으로 돌아갑니다.")}>
        {revertButton()}
      </Box>
    );
  }
  if (step !== "done") {
    return (
      <button type="button" disabled className={cn(buttonStyle(), BOX_BUTTON)}>
        {isRevert ? t("되돌리는 중…") : t("적용하는 중…")}
      </button>
    );
  }
  return isRevert ? (
    <Box tone="done" title={t("설정을 되돌렸습니다")} text={t("그 사이에 올린 글은 그대로 있습니다.")}>
      <LinkButton href={BLOG.href}>{t("블로그 보기")}</LinkButton>
    </Box>
  ) : (
    <Box tone="done" title={t("설정을 적용했습니다")} text={t("이상한 곳이 있으면 적용하기 전으로 돌아갈 수 있습니다. 그 뒤에 올린 글은 그대로 남습니다.")}>
      <LinkButton href={BLOG.href}>{t("블로그 보기")}</LinkButton>
      {revertButton("outline")}
    </Box>
  );
}
