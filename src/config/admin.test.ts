import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { expect, test } from "vitest";

// 비어 있을 때만 맞는 코드면, 안내대로 값을 적은 사람의 배포가 타입 검사에서 멈춘다
test("안내대로 값을 적어도 타입 검사를 통과한다", () => {
  const copy = "src/config/admin.filled.ts";
  const source = readFileSync("src/config/admin.ts", "utf8");
  const filled = source.replace(/^  loginServer: .*/m, '  loginServer: "https://login.example.com",').replace(/^  clientId: .*/m, '  clientId: "Iv23example",');
  expect(filled).toContain("Iv23example");
  writeFileSync(copy, filled);
  try {
    execFileSync("npx", ["tsc", "--noEmit", "--strict", "--skipLibCheck", "--module", "esnext", "--moduleResolution", "bundler", "--target", "es2022", "--types", "node", copy], { encoding: "utf8" });
  } finally {
    rmSync(copy);
  }
}, 30_000);
