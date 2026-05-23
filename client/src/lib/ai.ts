/**
 * 命運之書 — AI 答案生成模組
 *
 * 透過後端 /api/fate 端點呼叫 LLM API 產生個性化答案。
 * 如果 API 呼叫失敗，自動 fallback 到模擬答案池。
 */

import type { FateAnswer } from "./answers";
import { getRandomAnswer } from "./answers";

/**
 * 使用 AI 生成答案（透過後端 API）
 */
export async function generateAnswerWithAI(
  question: string,
  category: string
): Promise<FateAnswer> {
  try {
    const response = await fetch("/api/fate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, category }),
    });

    if (!response.ok) {
      console.warn(`[命運之書] API 回應錯誤: ${response.status}`);
      return getRandomAnswer(category);
    }

    const parsed: FateAnswer = await response.json();

    // 驗證必要欄位
    if (
      !parsed.fateSentence ||
      !parsed.interpretation ||
      !parsed.dailyTip ||
      !parsed.luckyColor ||
      !parsed.luckyNumber ||
      !parsed.taboo ||
      !parsed.keyword
    ) {
      console.warn("[命運之書] AI 回應缺少必要欄位，使用模擬答案");
      return getRandomAnswer(category);
    }

    return parsed;
  } catch (error) {
    console.warn("[命運之書] AI 生成答案失敗，使用模擬答案:", error);
    return getRandomAnswer(category);
  }
}
