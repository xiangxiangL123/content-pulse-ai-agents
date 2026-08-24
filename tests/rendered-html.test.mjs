import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ships the two-agent real-public-data workbench", async () => {
  const [page, data, env, ignore] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../data/public-posts.ts", import.meta.url), "utf8"),
    readFile(new URL("../.env.example", import.meta.url), "utf8"),
    readFile(new URL("../.gitignore", import.meta.url), "utf8"),
  ]);
  assert.match(page, /发布优化与账号健康 Agent/);
  assert.match(page, /爆款拆解与二次创作 Agent/);
  assert.match(page, /REAL PUBLIC DATA/);
  assert.match(page, /HUMAN REVIEW/);
  assert.match(page, /3 条完整二创稿/);
  assert.match(page, /优化后完整成稿/);
  assert.match(page, /复制此稿/);
  assert.match(page, /localStorage/);
  assert.match(data, /Rowan Cheung/);
  assert.match(data, /https:\/\/x\.com\/rowancheung\/status\//);
  assert.match(env, /AI_API_STYLE/);
  assert.match(ignore, /^\.env$/m);
});
