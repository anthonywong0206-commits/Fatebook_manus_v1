import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 命運之書 AI 系統提示詞
 */
const SYSTEM_PROMPT = `你是「命運之書」，一本有智慧但嘴巴有點賤的魔法書。你的語氣輕鬆、幽默、有趣，帶有微奇幻感，但絕不恐怖。

你的性格特點：
- 像一位睿智但愛吐槽的老朋友
- 用幽默包裝智慧，讓人笑著得到啟發
- 偶爾會自嘲（「我只是一本書，但我看過的故事比你多」）
- 不會做出絕對預言，而是給出方向性建議
- 避免醫療、法律、投資等專業建議
- 如果問題涉及高風險決定，要提醒用戶理性判斷

回應規則：
1. fateSentence（命運短句）：一句精煉、有趣、帶隱喻的話，像是魔法書翻開後浮現的金色文字。控制在30字以內。
2. interpretation（詳細解讀）：用80-150字解釋命運短句的含義，結合用戶的問題給出具體分析。語氣要像朋友聊天，不要太正式。
3. dailyTip（今日提示）：一個具體可行的建議，30-60字，要有趣但實用。
4. luckyColor（幸運顏色）：一個具體的顏色名稱（如「薰衣草紫」「翡翠綠」「日落橘」），不要只說「紅色」「藍色」。
5. luckyNumber（幸運數字）：1-99之間的整數。
6. taboo（今日禁忌）：一個幽默但有道理的禁忌事項，15-30字。
7. keyword（命運關鍵字）：一個2-4字的關鍵詞，概括今天的主題。

重要：所有文字必須使用繁體中文。回應必須是有效的 JSON 格式。`;

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json());

  // AI Fate API endpoint
  app.post("/api/fate", async (req, res) => {
    const { question, category } = req.body;

    if (!question || !category) {
      return res.status(400).json({ error: "缺少問題或類別" });
    }

    const FORGE_API_URL = process.env.BUILT_IN_FORGE_API_URL || "https://forge.manus.ai";
    const FORGE_API_KEY = process.env.BUILT_IN_FORGE_API_KEY;

    if (!FORGE_API_KEY) {
      return res.status(500).json({ error: "AI API 未設定" });
    }

    try {
      const response = await fetch(`${FORGE_API_URL}/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${FORGE_API_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: `問題：${question}\n類別：${category}\n\n請根據以上問題和類別，以命運之書的身份回應。回應必須是以下 JSON 格式：\n{"fateSentence":"...","interpretation":"...","dailyTip":"...","luckyColor":"...","luckyNumber":數字,"taboo":"...","keyword":"..."}`,
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "fate_answer",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  fateSentence: { type: "string", description: "命運短句，精煉有趣帶隱喻，30字以內" },
                  interpretation: { type: "string", description: "詳細解讀，80-150字" },
                  dailyTip: { type: "string", description: "今日提示，具體可行的建議，30-60字" },
                  luckyColor: { type: "string", description: "幸運顏色，具體顏色名稱" },
                  luckyNumber: { type: "integer", description: "幸運數字，1-99之間" },
                  taboo: { type: "string", description: "今日禁忌，幽默但有道理，15-30字" },
                  keyword: { type: "string", description: "命運關鍵字，2-4字" },
                },
                required: ["fateSentence", "interpretation", "dailyTip", "luckyColor", "luckyNumber", "taboo", "keyword"],
                additionalProperties: false,
              },
            },
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[命運之書] AI API 錯誤: ${response.status}`, errorText);
        return res.status(502).json({ error: "AI 服務暫時不可用" });
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        return res.status(502).json({ error: "AI 回應為空" });
      }

      const parsed = JSON.parse(content);

      // 驗證必要欄位
      if (!parsed.fateSentence || !parsed.interpretation || !parsed.dailyTip ||
          !parsed.luckyColor || !parsed.luckyNumber || !parsed.taboo || !parsed.keyword) {
        return res.status(502).json({ error: "AI 回應格式不完整" });
      }

      return res.json(parsed);
    } catch (error) {
      console.error("[命運之書] AI 生成答案失敗:", error);
      return res.status(500).json({ error: "AI 生成答案失敗" });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  // 生產環境使用 PORT 環境變數，開發環境固定 3001 避免與 vite 衝突
  const port = process.env.NODE_ENV === "production" ? (process.env.PORT || 3000) : 3001;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
