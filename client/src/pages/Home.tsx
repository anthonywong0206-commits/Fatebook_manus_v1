/**
 * 命運之書 — 提問頁
 * Design: Fate Tarot Noir (Art Deco + Tarot Mysticism)
 * 深色背景、金色裝飾、卡牌式佈局
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import StarField from "@/components/StarField";
import { categories, commonQuestions } from "@/lib/answers";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/hero-bg-Ei2XCCZTFqx7ATgzFRhrqF.webp";
const MAGIC_BOOK = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/magic-book-DgFfTL2YSka4tNwhaDuAXm.webp";
const DIVIDER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663205425942/4sXWB2tDkNWMbfZFVF6Mjx/decorative-divider-7tg9zmuGHPLo9TGtwQ485f.webp";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [error, setError] = useState("");
  const [, navigate] = useLocation();

  const handleSubmit = () => {
    if (!question.trim()) {
      setError("命運之書雖然神秘，但也不能讀空白卷。");
      return;
    }
    setError("");
    const category = selectedCategory || "搞笑隨機";
    navigate(`/answer?q=${encodeURIComponent(question)}&c=${encodeURIComponent(category)}`);
  };

  const handleQuickQuestion = (q: string) => {
    setQuestion(q);
    setError("");
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#080b1a]/60 via-[#080b1a]/80 to-[#080b1a]/95" />
      <StarField />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-6 md:mb-10"
        >
          <motion.img
            src={MAGIC_BOOK}
            alt="命運之書"
            className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <h1 className="text-4xl md:text-6xl font-bold font-serif text-gold-gradient mb-3"
              style={{ fontFamily: "'Noto Serif TC', 'Playfair Display', serif" }}>
            命運之書
          </h1>
          <p className="text-base md:text-lg text-[#c9b896] max-w-md mx-auto"
             style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
            寫下你的問題，讓命運用一點幽默回答你。
          </p>
        </motion.div>

        {/* Divider */}
        <img src={DIVIDER} alt="" className="w-48 md:w-64 h-auto opacity-60 mb-6 md:mb-8" />

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-2xl"
        >
          {/* Input Area */}
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#ffd700]/20 via-[#daa520]/10 to-[#ffd700]/20 blur-sm" />
            <textarea
              value={question}
              onChange={(e) => { setQuestion(e.target.value); setError(""); }}
              placeholder="你想問命運什麼？"
              className="relative w-full min-h-[100px] md:min-h-[120px] p-4 md:p-5 rounded-xl bg-[#0d1025]/90 border border-[#ffd700]/30 text-[#f4e4c1] placeholder-[#8b7355] focus:outline-none focus:border-[#ffd700]/60 focus:shadow-[0_0_20px_rgba(255,215,0,0.15)] transition-all duration-300 resize-none text-base md:text-lg"
              style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
            />
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-[#ff6b6b] text-sm md:text-base mb-4 text-center"
                style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Common Questions */}
          <div className="mb-6">
            <h3 className="text-sm md:text-base text-[#c9b896]/80 mb-3 text-center font-medium"
                style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
              常見問題
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {commonQuestions.map((q) => (
                <motion.button
                  key={q}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleQuickQuestion(q)}
                  className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-full border border-[#ffd700]/25 bg-[#ffd700]/5 text-[#daa520] hover:bg-[#ffd700]/10 hover:border-[#ffd700]/40 transition-all duration-200"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  {q}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Category Selection */}
          <div className="mb-8">
            <h3 className="text-sm md:text-base text-[#c9b896]/80 mb-3 text-center font-medium"
                style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
              選擇類別
            </h3>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat.id === selectedCategory ? "" : cat.id)}
                  className={`px-3 py-2 md:px-4 md:py-2.5 text-sm md:text-base rounded-lg border transition-all duration-200 ${
                    selectedCategory === cat.id
                      ? "border-[#ffd700] bg-[#ffd700]/15 text-[#ffd700] shadow-[0_0_15px_rgba(255,215,0,0.2)]"
                      : "border-[#4c1d95]/50 bg-[#4c1d95]/10 text-[#c9b896] hover:border-[#ffd700]/40 hover:bg-[#4c1d95]/20"
                  }`}
                  style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(255, 215, 0, 0.3)" }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              className="relative px-10 py-4 md:px-14 md:py-5 text-lg md:text-xl font-bold rounded-xl bg-gradient-to-r from-[#4c1d95] via-[#6b21a8] to-[#4c1d95] border border-[#ffd700]/40 text-[#ffd700] shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:shadow-[0_0_40px_rgba(255,215,0,0.25)] transition-all duration-300"
              style={{ fontFamily: "'Noto Serif TC', serif" }}
            >
              <span className="relative z-10">✨ 求解答 ✨</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-xs md:text-sm text-[#8b7355]/60 text-center"
          style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
        >
          命運之書僅供娛樂，重大決定請理性判斷。
        </motion.p>
      </div>
    </div>
  );
}
