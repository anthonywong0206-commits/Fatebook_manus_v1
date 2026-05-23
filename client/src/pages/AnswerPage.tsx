/**
 * 命運之書 — 答案頁
 * Design: Fate Tarot Noir (Art Deco + Tarot Mysticism)
 * 包含翻牌動畫、Loading 狀態、答案卡片展示
 */
import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import StarField from "@/components/StarField";
import { generateAnswer, loadingMessages, type FateAnswer } from "@/lib/answers";

const CARD_BACK = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/card-back-jWqAbhaYvzHZbMDgkEQJ82.webp";
const ANSWER_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/answer-bg-XqJdLJidGyGUAVuvbKnLCS.webp";
const DIVIDER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/decorative-divider-7tg9zmuGHPLo9TGtwQ485f.webp";

type PageState = "loading" | "reveal" | "answer";

export default function AnswerPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const question = params.get("q") || "";
  const category = params.get("c") || "搞笑隨機";

  const [, navigate] = useLocation();
  const [state, setState] = useState<PageState>("loading");
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [answer, setAnswer] = useState<FateAnswer | null>(null);

  useEffect(() => {
    if (!question) {
      navigate("/");
      return;
    }

    let cancelled = false;

    // Loading message rotation
    const msgInterval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);

    // Generate answer via AI (with fallback)
    const startTime = Date.now();
    const MIN_LOADING_TIME = 3500; // 最少顯示 loading 3.5 秒

    generateAnswer(question, category).then((result) => {
      if (cancelled) return;
      setAnswer(result);

      // 確保至少顯示 loading 動畫一段時間
      const elapsed = Date.now() - startTime;
      const remainingLoadTime = Math.max(0, MIN_LOADING_TIME - elapsed);

      setTimeout(() => {
        if (cancelled) return;
        setState("reveal");
        clearInterval(msgInterval);

        setTimeout(() => {
          if (cancelled) return;
          setState("answer");
        }, 1500);
      }, remainingLoadTime);
    });

    return () => {
      cancelled = true;
      clearInterval(msgInterval);
    };
  }, [question, category, navigate]);

  const handleAskAgain = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#080b1a]">
      <div className="fixed inset-0 bg-gradient-to-b from-[#080b1a] via-[#0d1025] to-[#080b1a]" />
      <StarField />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Loading State */}
          {state === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              {/* Card Back - Floating */}
              <motion.div
                animate={{
                  rotateY: [0, 5, -5, 0],
                  y: [0, -10, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-48 h-64 md:w-56 md:h-72 mb-8 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(255,215,0,0.2)]"
                style={{ perspective: "1000px" }}
              >
                <img
                  src={CARD_BACK}
                  alt="命運之牌"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Loading Message */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={loadingMsgIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-lg md:text-xl text-[#c9b896] text-center"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  {loadingMessages[loadingMsgIndex]}
                </motion.p>
              </AnimatePresence>

              {/* Loading Dots */}
              <div className="flex gap-2 mt-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
                    className="w-2.5 h-2.5 rounded-full bg-[#ffd700]"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Reveal State - Card Flip */}
          {state === "reveal" && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 180 }}
                transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                className="w-48 h-64 md:w-56 md:h-72 rounded-xl overflow-hidden shadow-[0_0_60px_rgba(255,215,0,0.3)]"
                style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
              >
                <img
                  src={CARD_BACK}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ backfaceVisibility: "hidden" }}
                />
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-lg text-[#ffd700]"
                style={{ fontFamily: "'Noto Serif TC', serif" }}
              >
                命運已經揭曉……
              </motion.p>
            </motion.div>
          )}

          {/* Answer State */}
          {state === "answer" && answer && (
            <motion.div
              key="answer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-2xl"
            >
              {/* Answer Card */}
              <div className="relative rounded-2xl overflow-hidden border border-[#ffd700]/30 shadow-[0_0_40px_rgba(255,215,0,0.1)]">
                {/* Card Header */}
                <div className="relative px-6 py-5 bg-gradient-to-r from-[#1a0533] via-[#2d1060] to-[#1a0533] border-b border-[#ffd700]/20">
                  <h2 className="text-center text-xl md:text-2xl font-bold text-[#ffd700]"
                      style={{ fontFamily: "'Noto Serif TC', serif" }}>
                    ✦ 命運的回應 ✦
                  </h2>
                </div>

                {/* Card Body */}
                <div className="relative p-5 md:p-8 bg-[#0d1025]/95">
                  {/* Question Echo */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-5 px-4 py-3 rounded-lg bg-[#1a1535]/80 border border-[#4c1d95]/30"
                  >
                    <span className="text-[#8b7355] text-sm">你的問題：</span>
                    <span className="ml-2 text-[#f4e4c1]" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                      {question}
                    </span>
                  </motion.div>

                  {/* Fate Sentence */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mb-6 py-4 px-5 text-center"
                  >
                    <span className="text-[#ffd700]/60 text-2xl">❝</span>
                    <p className="text-xl md:text-2xl font-bold text-[#ffd700] leading-relaxed my-2"
                       style={{ fontFamily: "'Noto Serif TC', serif" }}>
                      {answer.fateSentence}
                    </p>
                    <span className="text-[#ffd700]/60 text-2xl">❞</span>
                  </motion.div>

                  {/* Divider */}
                  <img src={DIVIDER} alt="" className="w-40 h-auto mx-auto opacity-40 mb-6" />

                  {/* Interpretation */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mb-6 p-4 rounded-xl bg-[#1a1535]/50 border-l-2 border-[#6b21a8]"
                  >
                    <h3 className="text-base md:text-lg font-bold text-[#c9b896] mb-2"
                        style={{ fontFamily: "'Noto Serif TC', serif" }}>
                      🔮 詳細解讀
                    </h3>
                    <p className="text-sm md:text-base text-[#b8a88a] leading-relaxed"
                       style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                      {answer.interpretation}
                    </p>
                  </motion.div>

                  {/* Daily Tip */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mb-6 p-4 rounded-xl bg-[#1a1535]/50 border-l-2 border-[#ffd700]/40"
                  >
                    <h3 className="text-base md:text-lg font-bold text-[#c9b896] mb-2"
                        style={{ fontFamily: "'Noto Serif TC', serif" }}>
                      💡 今日提示
                    </h3>
                    <p className="text-sm md:text-base text-[#b8a88a] leading-relaxed"
                       style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                      {answer.dailyTip}
                    </p>
                  </motion.div>

                  {/* Lucky Elements */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                    className="mb-4"
                  >
                    <h3 className="text-base md:text-lg font-bold text-[#c9b896] mb-3"
                        style={{ fontFamily: "'Noto Serif TC', serif" }}>
                      🍀 幸運元素
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <LuckyItem label="幸運顏色" value={answer.luckyColor} />
                      <LuckyItem label="幸運數字" value={String(answer.luckyNumber)} />
                      <LuckyItem label="今日禁忌" value={answer.taboo} highlight />
                      <LuckyItem label="命運關鍵字" value={answer.keyword} highlight />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Ask Again Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-center mt-8"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAskAgain}
                  className="px-8 py-3 md:px-10 md:py-4 text-base md:text-lg font-bold rounded-xl border border-[#ffd700]/30 bg-[#0d1025]/80 text-[#c9b896] hover:text-[#ffd700] hover:border-[#ffd700]/50 hover:shadow-[0_0_20px_rgba(255,215,0,0.15)] transition-all duration-300"
                  style={{ fontFamily: "'Noto Serif TC', serif" }}
                >
                  再問一題
                </motion.button>
              </motion.div>

              {/* Footer */}
              <p className="mt-6 text-xs text-[#8b7355]/50 text-center"
                 style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                命運之書僅供娛樂，重大決定請理性判斷。
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function LuckyItem({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="px-3 py-2.5 rounded-lg bg-[#1a1535]/60 border border-[#4c1d95]/20">
      <p className="text-xs text-[#8b7355] mb-0.5">{label}</p>
      <p className={`text-sm font-medium ${highlight ? "text-[#ffd700]" : "text-[#f4e4c1]"}`}
         style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
        {value}
      </p>
    </div>
  );
}
