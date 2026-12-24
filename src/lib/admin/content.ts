import { findAboutSha } from "./about";
import { CONFIG_FILE } from "@/config/schema";
import { findSamples } from "@/lib/template/samples";
import { configSha } from "./config-sha";
import { listFiles, readFile, type RepoFile } from "./github";
import { loadPosts, type DeployedPost, type ManagedPost } from "./posts";

/** 저장소에서 글 관리가 다루는 것 */
export type Content = { posts: ManagedPost[]; /** 정보 화면을 이루는 파일의 지문. 파일이 없으면 없다 */ aboutSha?: string; /** 블로그 설정의 지문 */ blogSha?: string; /** 손대지 않은 예시 글 */ samples: RepoFile[] };

export async function loadContent(token: string, deployed: DeployedPost[]) {
  const files = await listFiles(token);
  const file = files.find(({ path }) => path === CONFIG_FILE);
  const [posts, config] = await Promise.all([loadPosts(token, files, deployed), file && readFile(token, file.sha)]);
  const content: Content = {
    posts,
    aboutSha: config === undefined ? undefined : await findAboutSha(files, config),
    blogSha: file && config !== undefined ? await configSha("blog", config, file.sha) : undefined,
    samples: findSamples(files),
  };
  return { files, content };
}
