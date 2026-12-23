import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { isConnected } from "@/config/admin";
import type { Publishing } from "@/hooks/use-publish";
import { isRemovalKind, isSettingKind } from "@/lib/admin/changes";
import { isDemo } from "@/lib/admin/demo";
import { CONNECT_PATH } from "@/lib/admin/route";
import { cn } from "@/lib/utils";
import { BLOG } from "../admin-shell";

const STEPS = [
  { step: "save", name: "GitHub에 저장" },
  { step: "build", name: "블로그 새로 만들기" },
  { step: "site", name: "사이트에 반영" },
];

const STATUS = {
  wait: { label: "대기", color: "text-text-dim", dot: "" },
  run: { label: "진행 중", color: "text-link", dot: "animate-pulse" },
  done: isDemo ? { label: "체험", color: "text-syntax-number", dot: "bg-current" } : { label: "완료", color: "text-code", dot: "bg-current" },
  fail: { label: "실패", color: "text-hash", dot: "bg-current" },
};

export const Note = ({ children }: { children: ReactNode }) => <div className="mt-3.5 text-[13px] leading-relaxed text-text-dim">{children}</div>;

export type StepsAt = { step: "save" | "build" | "site" | "done"; failure?: unknown };

/** 저장해서 블로그에 나올 때까지의 세 단계 */
export const StepList = ({ at }: { at: StepsAt | null }) => {
  const { t } = useTranslation();
  const current = !at ? -1 : at.step === "done" ? STEPS.length : STEPS.findIndex(({ step }) => step === at.step);
  return (
    <ol className="flex flex-col gap-3 text-[15px] lg:gap-2.5 lg:text-sm">
      {STEPS.map(({ step, name }, index) => {
        const { label, color, dot } = STATUS[index < current ? "done" : index > current ? "wait" : at?.failure ? "fail" : "run"];
        return (
          <li key={step} className="flex items-center gap-3">
            <span aria-hidden="true" className={cn("size-[9px] shrink-0 rounded-full border-[1.5px] border-current", color, dot)} />
            <span className="flex-1">{t(name)}</span>
            <span className={cn("text-[13px]", color)}>{t(label)}</span>
          </li>
        );
      })}
    </ol>
  );
};

type PublishStepsProps = { publishing: Publishing | null; /** 올리는 버튼에 적힌 말 */ action: string };

export function PublishSteps({ publishing, action }: PublishStepsProps) {
  const { t } = useTranslation();
  return (
    <div aria-live="polite">
      {isDemo && <p className="mb-3 text-[13px] leading-relaxed text-syntax-number">{t("체험입니다. 순서만 보여 주고 실제로 저장하지 않습니다.")}</p>}
      <StepList at={publishing} />
      <Result publishing={publishing} action={action} />
    </div>
  );
}

function Result({ publishing, action }: PublishStepsProps) {
  const { t } = useTranslation();
  if (!publishing) {
    return (
      <Note>
        {isDemo
          ? t("{{action}}를 누르면 실제와 같은 순서가 나옵니다.", { action })
          : t("{{action}}를 누르면 진행 상황이 여기에 나옵니다. 보통 몇 분 걸립니다.", { action })}
      </Note>
    );
  }
  const { title, kind, isPrivate, step, url, failure } = publishing;
  const subject = kind === "about" ? t("정보 화면") : kind === "blog" ? t("블로그 설정") : kind === "samples" ? t("템플릿의 예시 글") : t("«{{title}}» 글", { title });
  if (failure) {
    return (
      <Note>
        <span role="alert" className="text-hash">
          {failure.message}
        </span>
        {step !== "save" && " "}
        {step !== "save" && t("바뀐 내용은 GitHub에 저장됐지만 블로그에는 아직 이전 내용이 나옵니다.")}
        {failure.url && (
          <a href={failure.url} target="_blank" rel="noopener" className="ml-2 text-link">
            {t("GitHub에서 까닭 보기")}
          </a>
        )}
      </Note>
    );
  }
  if (isDemo) return step === "done" && <DemoResult />;
  if (step !== "done") {
    return (
      <Note>
        {isPrivate
          ? t("{{subject}}을 저장하고 있습니다. 다른 화면으로 옮겨도 이어집니다.", { subject })
          : isSettingKind(kind)
            ? t("{{subject}}을 적용하고 있습니다. 다른 화면으로 옮겨도 이어집니다.", { subject })
            : isRemovalKind(kind)
              ? t("{{subject}}을 삭제하고 있습니다. 다른 화면으로 옮겨도 이어집니다.", { subject })
              : t("{{subject}}을 업로드하고 있습니다. 다른 화면으로 옮겨도 이어집니다.", { subject })}
      </Note>
    );
  }
  return (
    <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 text-sm">
      {isRemovalKind(kind)
        ? t("{{subject}}을 지웠습니다.", { subject })
        : isPrivate
          ? t("{{subject}}을 비공개로 저장했습니다. 블로그에는 나오지 않습니다.", { subject })
          : t("{{subject}}을 블로그에 반영했습니다.", { subject })}
      {url && (
        <a {...BLOG} href={url} className="text-link">
          {kind === "about" ? t("정보 보기") : t("글 보기")}
        </a>
      )}
    </div>
  );
}

const DemoResult = () => {
  const { t } = useTranslation();
  return (
    <div className="mt-3.5 flex items-center gap-x-3.5 text-sm">
      <span>{isConnected ? t("GitHub와 파일은 그대로입니다. 개발 서버를 껐다 켜면 목록도 원래대로 돌아옵니다.") : t("연결하면 이 순서로 블로그에 올라갑니다.")}</span>
      {!isConnected && (
        <a href={CONNECT_PATH} className="shrink-0 text-link">
          {t("연결하는 방법")}
        </a>
      )}
    </div>
  );
};
