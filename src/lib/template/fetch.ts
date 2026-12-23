import type { Release } from "@/lib/releases";
import { isTemplateSite, template } from "@/config/template";
import type { VersionInfo } from "./versions";

/** 설명 사이트 자신은 자기 것을 본다 */
const SOURCE = isTemplateSite ? "" : template.site;

async function read(path: string): Promise<unknown> {
  const response = await fetch(SOURCE + path, { cache: "no-store", credentials: "omit" });
  if (!response.ok) throw new Error(`${path} ${response.status}`);
  return response.json();
}

export async function fetchLatest(): Promise<VersionInfo> {
  const latest = (await read("/version.json")) as VersionInfo;
  if (!/^\d+\.\d+\.\d+$/.test(latest.version)) throw new Error("version.json");
  return latest;
}

export async function fetchReleases(): Promise<Release[]> {
  const releases = await read("/releases.json");
  if (!Array.isArray(releases) || !releases.every(({ sections }) => Array.isArray(sections))) throw new Error("releases.json");
  return releases;
}
