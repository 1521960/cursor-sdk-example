/**
 * 云端 Agent 示例（模板）
 *
 * 用途：在 Cursor 托管的 VM 中克隆仓库并运行，适合调用方无本地代码、要并行或断线续跑等场景。
 * 使用前将下方 repos 改为你的真实 Git 地址，并设置 CURSOR_API_KEY。
 *
 * 运行：npx tsx src/cloud-run.example.ts
 */
import { Agent } from "@cursor/sdk";

const apiKey =
  process.env.CURSOR_API_KEY ||
  "crsr_35f5a57d1a35e92007cc96855faa232540a4c8d2f0135dc6af8a67fbd38c8572";
if (!apiKey) {
  console.error("请设置 CURSOR_API_KEY");
  process.exit(1);
}

// TODO: 将 url 改为团队已连接 Git 集成的仓库；startingRef 为分支或 tag
const REPO_URL = "https://github.com/1521960/cursor-sdk-example";

await using agent = await Agent.create({
  apiKey,
  // 不指定 model 即使用 Cursor Auto（云端由服务端自动选模型）
  cloud: {
    repos: [{ url: REPO_URL, startingRef: "main" }],
    autoCreatePR: false,
  },
});

const run = await agent.send(
  "在代码库中将cloud-run.example里的模型换成Cursor Auto模型",
);
const result = await run.wait();
console.log("status:", result.status);
console.log(result.result ?? "(无结果)");
