import type { Release } from "@/lib/releases";

/** version.json 의 내용. 새 버전이 있는지 볼 때는 이것만 받는다 */
export type VersionInfo = { version: string; /** 고친 것 1개 */ summary: string };

const numbers = (version: string) => version.split(".").map(Number);

export function compareVersions(a: string, b: string) {
  const [left, right] = [numbers(a), numbers(b)];
  const index = left.findIndex((number, position) => number !== right[position]);
  return index < 0 ? 0 : left[index] - right[index];
}

/** 릴리스 노트에서 그 버전의 자리 */
export const releaseId = (version: string) => `v${version}`;

/** 0.0.x 만 올랐으면 수정 버전, 그보다 크게 올랐으면 기능 버전 */
export const isFeature = (from: string, to: string) => numbers(from).slice(0, 2).join() !== numbers(to).slice(0, 2).join();

export function toVersionInfo({ version, sections }: Release): VersionInfo {
  const count = (isFix: boolean) => sections.filter(({ kind }) => (kind === "fix") === isFix).reduce((sum, { items }) => sum + items.length, 0);
  const parts = [
    ["새로운 것", count(false)],
    ["고친 것", count(true)],
  ] as const;
  return { version, summary: parts.flatMap(([name, number]) => (number ? `${name} ${number}개` : [])).join(", ") };
}

/** from 다음부터 to 까지 */
export const releasesBetween = <T extends { version: string }>(releases: T[], from: string, to: string) =>
  releases.filter(({ version }) => compareVersions(version, from) > 0 && compareVersions(version, to) <= 0);

/** 숫자를 읽은 소리에 맞춘다. 1.0.1 → 1.0.1이 · 1.0.1로, 1.0.2 → 1.0.2가 · 1.0.2로 */
export function withParticle(version: string, particle: "이" | "로") {
  const last = version.at(-1)!;
  if (particle === "이") return version + ("013678".includes(last) ? "이" : "가");
  return version + ("036".includes(last) ? "으로" : "로");
}
