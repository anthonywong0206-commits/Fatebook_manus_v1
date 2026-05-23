import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { generateAnswerWithAI } from "./ai";

describe("generateAnswerWithAI", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    vi.stubEnv("VITE_FRONTEND_FORGE_API_URL", "https://forge.example.com");
    vi.stubEnv("VITE_FRONTEND_FORGE_API_KEY", "test-api-key-123");
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.unstubAllEnvs();
  });

  it("should return a valid FateAnswer when API responds correctly", async () => {
    const mockAIResponse = {
      fateSentence: "測試命運短句",
      interpretation: "這是一段測試的詳細解讀，命運之書告訴你一些有趣的事情。",
      dailyTip: "今天試著做一件新事情。",
      luckyColor: "星空紫",
      luckyNumber: 7,
      taboo: "不要在深夜做決定",
      keyword: "勇氣",
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockAIResponse),
    });

    const result = await generateAnswerWithAI("我今天運氣好嗎？", "今日運勢");

    expect(result).toEqual(mockAIResponse);
    expect(global.fetch).toHaveBeenCalledTimes(1);

    // Verify the fetch was called with correct URL and method
    const fetchCall = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(fetchCall[0]).toBe("/api/fate");
    expect(fetchCall[1].method).toBe("POST");
    expect(fetchCall[1].headers["Content-Type"]).toBe("application/json");

    // Verify request body contains question and category
    const body = JSON.parse(fetchCall[1].body);
    expect(body.question).toBe("我今天運氣好嗎？");
    expect(body.category).toBe("今日運勢");
  });

  it("should include question and category in the request body", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          fateSentence: "test",
          interpretation: "test",
          dailyTip: "test",
          luckyColor: "test",
          luckyNumber: 1,
          taboo: "test",
          keyword: "test",
        }),
    });

    await generateAnswerWithAI("我應否轉工？", "事業");

    const fetchCall = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    const body = JSON.parse(fetchCall[1].body);
    expect(body.question).toBe("我應否轉工？");
    expect(body.category).toBe("事業");
  });

  it("should fallback to mock answer when API returns error", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    const result = await generateAnswerWithAI("測試問題", "搞笑隨機");

    // Should return a valid FateAnswer (from mock pool)
    expect(result).toBeDefined();
    expect(result.fateSentence).toBeDefined();
    expect(result.interpretation).toBeDefined();
    expect(result.dailyTip).toBeDefined();
    expect(result.luckyColor).toBeDefined();
    expect(result.luckyNumber).toBeDefined();
    expect(result.taboo).toBeDefined();
    expect(result.keyword).toBeDefined();
  });

  it("should fallback to mock answer when fetch throws", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error"));

    const result = await generateAnswerWithAI("測試問題", "愛情");

    expect(result).toBeDefined();
    expect(result.fateSentence).toBeDefined();
    expect(typeof result.luckyNumber).toBe("number");
  });

  it("should fallback when AI response is missing required fields", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          fateSentence: "只有這個欄位",
          // missing other required fields
        }),
    });

    const result = await generateAnswerWithAI("測試問題", "財運");

    // Should fallback to mock answer with all fields
    expect(result.interpretation).toBeDefined();
    expect(result.dailyTip).toBeDefined();
    expect(result.luckyColor).toBeDefined();
  });

  it("should fallback when AI response content is empty", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          // empty response with no valid fields
        }),
    });

    const result = await generateAnswerWithAI("測試問題", "學業");

    expect(result).toBeDefined();
    expect(result.fateSentence).toBeDefined();
  });
});
