/**
 * 本地 Agent：在当前工作目录对应的仓库里运行 Cursor 智能体，并流式打印事件。
 *
 * 运行前：
 * 1. 复制 .env.example 为 .env 并填入 CURSOR_API_KEY
 * 2. npm install
 * 3. npm run local
 */
import { Agent } from "@cursor/sdk";

const apiKey =
  process.env.CURSOR_API_KEY ||
  "crsr_35f5a57d1a35e92007cc96855faa232540a4c8d2f0135dc6af8a67fbd38c8572";
console.log(apiKey);
if (!apiKey) {
  console.error("请设置环境变量 CURSOR_API_KEY（可参考 .env.example）");
  process.exit(1);
}

await using agent = await Agent.create({
  apiKey,
  model: { id: "composer-2" },
  local: { cwd: process.cwd() },
});

console.log("agentId:", agent.agentId);

const run = await agent.send(
  "用一两句话说明当前目录这个项目是做什么的（若无法判断就说不知道）。",
);

for await (const event of run.stream()) {
  switch (event.type) {
    case "assistant":
      for (const block of event.message.content) {
        if (block.type === "text") {
          process.stdout.write(block.text);
        }
      }
      break;
    case "thinking":
      process.stderr.write(`\n[thinking] ${event.text}\n`);
      break;
    case "tool_call":
      console.error(`\n[tool] ${event.name} → ${event.status}`);
      break;
    case "status":
      console.error(`\n[status] ${event.status}`);
      break;
    default:
      // system, user, task, request 等可按需处理
      break;
  }
}

console.log("\n\n--- run finished ---");
console.log("status:", run.status);
if (run.result) {
  console.log("result:", run.result);
}
