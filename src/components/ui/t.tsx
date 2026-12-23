"use client";

import type { ReactElement } from "react";
import { Trans, useTranslation } from "react-i18next";

type TProps = {
  /** 같은 말이 자리에 따라 다르게 옮겨질 때 */
  context?: string;
  /** 한국어 문구 */
  k: string;
  values?: Record<string, string | number>;
  /** 문구 안의 <b> 같은 자리에 넣을 것 */
  components?: Record<string, ReactElement>;
};

/** 미리 만들어 두는 화면(서버 컴포넌트)에 넣는 문구. 방문자가 언어를 바꾸면 이 자리만 바뀐다 */
export function T({ k, values, components, context }: TProps) {
  const { t } = useTranslation();
  if (!components) return t(k, { ...values, context });
  return <Trans i18nKey={k} values={values} context={context} count={typeof values?.count === "number" ? values.count : undefined} components={components} />;
}
