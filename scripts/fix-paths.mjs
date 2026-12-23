// 빌드가 끝난 out 을 다듬는다.
import { existsSync, globSync, readdirSync, renameSync, rmSync } from "node:fs";

// 만들 주소가 없을 때 넣은 임시 화면 (src/lib/static-params.ts)
for (const path of globSync("out/**/__empty__*")) rmSync(path, { recursive: true, force: true });

// Next.js 는 제목의 ? # % 를 %3F 처럼 바꾼 이름으로 폴더를 만드는데, GitHub Pages 는 원래 글자로 된 폴더를 찾는다.
const ORIGINAL = { "%3F": "?", "%23": "#", "%25": "%" };

for (const name of existsSync("out/posts") ? readdirSync("out/posts") : []) {
  const original = name.replace(/%(?:3F|23|25)/g, (code) => ORIGINAL[code]);
  if (original !== name) renameSync(`out/posts/${name}`, `out/posts/${original}`);
}
