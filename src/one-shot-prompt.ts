/**
 * 一次性调用：创建 → 发送一条提示 → 等待结束 → 自动释放。
 * 适合脚本、cron、CI 里单次问答。
 *
 * npm run prompt
 */
import { Agent } from "@cursor/sdk";

const apiKey = process.env.CURSOR_API_KEY;
if (!apiKey) {
  console.error("请设置环境变量 CURSOR_API_KEY");
  process.exit(1);
}

const result = await Agent.prompt("当前仓库根目录下有哪些文件或文件夹？只列名称即可。", {
  apiKey,
  model: { id: "composer-2" },
  local: { cwd: process.cwd() },
});

console.log("status:", result.status);
console.log("---");
console.log(result.result ?? "(无文本结果)");
