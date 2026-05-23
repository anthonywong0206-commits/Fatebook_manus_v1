/**
 * 命運之書 — 答案系統
 * 
 * 此檔案包含所有類別的預設答案池作為 fallback，
 * 以及透過 AI API 產生個性化答案的主要邏輯。
 */

import { generateAnswerWithAI } from "./ai";

export interface FateAnswer {
  fateSentence: string;
  interpretation: string;
  dailyTip: string;
  luckyColor: string;
  luckyNumber: number;
  taboo: string;
  keyword: string;
}

type AnswerPool = {
  [category: string]: FateAnswer[];
};

const answerPool: AnswerPool = {
  '愛情': [
    {
      fateSentence: '心動不如行動，但行動前請先確認對方是否單身。',
      interpretation: '命運之書感應到你心中有一股粉紅色的能量正在蠢蠢欲動。這是個不錯的訊號，但命運提醒你：愛情需要勇氣，也需要智慧。不要只憑感覺行事，觀察對方的態度和回應，找到合適的時機再出手。',
      dailyTip: '今天適合傳一則有趣的訊息給心儀的人，但不要連發十則。',
      luckyColor: '玫瑰粉',
      luckyNumber: 7,
      taboo: '在深夜發送長篇告白文',
      keyword: '耐心'
    },
    {
      fateSentence: '月老今天可能在午休，但你的魅力不需要神助攻。',
      interpretation: '你最近散發著一種特別的吸引力，但可能自己還沒意識到。命運之書建議你多注意身邊人的眼神和小動作，也許答案早就在你面前了。不過，感情的事急不來，享受這個曖昧期也是一種幸福。',
      dailyTip: '今天出門前多照照鏡子，你比你想像的好看。',
      luckyColor: '薰衣草紫',
      luckyNumber: 3,
      taboo: '翻看對方三年前的社交動態',
      keyword: '自信'
    },
    {
      fateSentence: '愛情就像WiFi，越近訊號越強，太遠就斷線了。',
      interpretation: '命運之書察覺到你和某人之間的距離正在微妙地變化。如果你感覺關係有些疏遠，也許是時候主動拉近距離了。一頓飯、一次散步、一個真誠的問候，都可能重新連接你們之間的信號。',
      dailyTip: '今天約對方出來走走，面對面的交流勝過千條訊息。',
      luckyColor: '珊瑚橘',
      luckyNumber: 22,
      taboo: '用「在嗎」開啟對話',
      keyword: '主動'
    }
  ],
  '事業': [
    {
      fateSentence: '門是開的，但你最好先看看門後是不是雜物房。',
      interpretation: '你似乎已經對現況有點不耐煩，但命運提醒你：衝動轉工和精明轉工是兩回事。新的機會可能存在，但你需要先確認薪酬、發展空間和工作文化，不要只因為星期一很痛苦就遞辭職信。',
      dailyTip: '先更新履歷，再偷偷看看市場。不要先裸辭再問宇宙點算。',
      luckyColor: '深綠色',
      luckyNumber: 8,
      taboo: '凌晨兩點做重大人生決定',
      keyword: '觀察'
    },
    {
      fateSentence: '你的才華像是被壓在五百層文件下面的鑽石。',
      interpretation: '命運之書看到你目前的工作可能沒有完全發揮你的潛力。這不代表你要立刻跳槽，而是提醒你可以在現有崗位上尋找新的突破口。主動提出新項目、學習新技能，讓上面的人看到你的光芒。',
      dailyTip: '今天在會議上多發言一次，讓你的想法被聽見。',
      luckyColor: '寶藍色',
      luckyNumber: 15,
      taboo: '在工作群組發牢騷',
      keyword: '展現'
    },
    {
      fateSentence: '宇宙說你的加薪申請已讀未回，但別放棄。',
      interpretation: '事業上的回報有時候來得比較慢，就像種樹一樣。命運之書建議你繼續累積實力和成果，同時也要學會適時展示自己的價值。記住：不是所有努力都會立刻被看見，但持續的努力一定會被記住。',
      dailyTip: '把你最近三個月的成果列一份清單，你會發現自己比想像中厲害。',
      luckyColor: '金色',
      luckyNumber: 28,
      taboo: '跟同事比較薪水',
      keyword: '累積'
    }
  ],
  '財運': [
    {
      fateSentence: '你的錢包說它需要被尊重，不是被掏空。',
      interpretation: '命運之書感應到你最近的消費習慣可能有點...奔放。這不是說你不能享受生活，而是提醒你：財富需要管理，不只是賺取。試著記錄一週的開支，你可能會發現一些驚人的「隱形消費」。',
      dailyTip: '今天打開記帳App，看看上個月到底花了多少在外賣上。',
      luckyColor: '翡翠綠',
      luckyNumber: 6,
      taboo: '看到「限時優惠」就失去理智',
      keyword: '節制'
    },
    {
      fateSentence: '財神爺路過你家門口，但你要先把門打開。',
      interpretation: '機會就在眼前，但你需要主動去抓住它。命運之書暗示近期可能有一個增加收入的機會，可能是副業、投資或者意想不到的獎金。保持警覺，但也要記住：天上不會掉餡餅，所有的財富都需要付出相應的努力。',
      dailyTip: '今天花15分鐘研究一個你感興趣的理財方式。',
      luckyColor: '香檳金',
      luckyNumber: 18,
      taboo: '把所有雞蛋放在同一個籃子裡',
      keyword: '機遇'
    },
    {
      fateSentence: '你的財運像是坐過山車，現在正在爬升段。',
      interpretation: '最近可能經歷了一些財務上的起伏，但命運之書告訴你：上升的趨勢已經開始了。不過，這不代表你可以放鬆警惕。穩健的理財策略比追求暴富更重要，慢慢來，比較快。',
      dailyTip: '設定一個小目標：這個月存下收入的10%。',
      luckyColor: '琥珀色',
      luckyNumber: 33,
      taboo: '借錢給那個從來不還的朋友',
      keyword: '穩健'
    }
  ],
  '人際': [
    {
      fateSentence: '你的社交電池需要充電，但不是靠獨處。',
      interpretation: '命運之書感應到你最近可能有點社交疲勞，但同時又渴望有意義的連結。這是一個矛盾但正常的狀態。試著減少無意義的社交應酬，把時間留給真正重要的人。質量永遠比數量重要。',
      dailyTip: '今天主動聯繫一個你很久沒聯絡但一直想念的朋友。',
      luckyColor: '暖橙色',
      luckyNumber: 5,
      taboo: '在群組裡發語音訊息超過60秒',
      keyword: '真誠'
    },
    {
      fateSentence: '有人在背後說你壞話，但也有人在背後默默支持你。',
      interpretation: '人際關係就是這樣，你不可能讓所有人都喜歡你。命運之書建議你不要太在意那些負面的聲音，把注意力放在那些真正關心你的人身上。同時，也要記得感謝那些一直在你身邊的人。',
      dailyTip: '今天對一個幫助過你的人說聲謝謝。',
      luckyColor: '天空藍',
      luckyNumber: 11,
      taboo: '在朋友圈發含沙射影的動態',
      keyword: '感恩'
    }
  ],
  '學業': [
    {
      fateSentence: '你的腦袋不是不行，是需要正確的打開方式。',
      interpretation: '命運之書看到你在學習上可能遇到了瓶頸。這不是能力問題，而是方法問題。試著換一種學習方式：如果一直在看書，試試做筆記或教別人；如果一直在聽課，試試動手實踐。找到適合你的節奏。',
      dailyTip: '今天用25分鐘專注學習法（番茄鐘），你會驚訝於自己的效率。',
      luckyColor: '森林綠',
      luckyNumber: 4,
      taboo: '考試前一天才開始「衝刺」',
      keyword: '方法'
    },
    {
      fateSentence: '知識就像存款，現在存的以後都會有利息。',
      interpretation: '也許你現在覺得學的東西沒什麼用，但命運之書保證：你現在投入的每一分鐘學習時間，都會在未來某個意想不到的時刻回報你。保持好奇心，不要只為了考試而學習。',
      dailyTip: '今天花10分鐘學一個跟你專業完全無關的新知識。',
      luckyColor: '靛藍色',
      luckyNumber: 21,
      taboo: '邊滑手機邊「學習」',
      keyword: '好奇'
    }
  ],
  '今日運勢': [
    {
      fateSentence: '今天的你就像一杯剛泡好的茶，需要時間才能散發香氣。',
      interpretation: '今天的節奏可能會比較慢，但這不代表是壞事。命運之書建議你不要急於求成，讓事情自然發展。有些好事需要等待，就像好茶需要時間沖泡一樣。耐心一點，下午可能會有意想不到的好消息。',
      dailyTip: '上午適合處理例行事務，把重要決定留到下午精神最好的時候。',
      luckyColor: '鼠尾草綠',
      luckyNumber: 9,
      taboo: '早上做重大決定',
      keyword: '從容'
    },
    {
      fateSentence: '宇宙今天給你開了一扇窗，但你要自己爬上去看風景。',
      interpretation: '今天的運勢整體向好，但機會不會自己跑到你面前。命運之書暗示今天可能會遇到一個有利的情境或人物，關鍵是你要保持開放的心態，主動出擊。不要窩在舒適圈裡等天上掉餡餅。',
      dailyTip: '今天說「好」的次數多一點，說「不」的次數少一點。',
      luckyColor: '日落橘',
      luckyNumber: 16,
      taboo: '拒絕所有邀約',
      keyword: '開放'
    }
  ],
  '搞笑隨機': [
    {
      fateSentence: '命運之書翻了三圈才找到你的答案，因為你的問題太有創意了。',
      interpretation: '宇宙對你的問題表示讚賞，但同時也表示無語。命運之書建議你不要太認真看待這個答案，因為人生最有趣的部分就是它的不可預測性。放輕鬆，享受未知帶來的驚喜（和驚嚇）。',
      dailyTip: '今天做一件你從來沒做過的小事，比如走一條不同的路回家。',
      luckyColor: '琥珀色',
      luckyNumber: 88,
      taboo: '已讀不回超過三個人',
      keyword: '信任'
    },
    {
      fateSentence: '答案是42，但你可能需要先理解問題是什麼。',
      interpretation: '恭喜你問了一個連命運之書都需要思考的問題。宇宙的回答是：也許你不需要一個明確的答案，而是需要享受尋找答案的過程。人生不是選擇題，有時候是開放式問答。',
      dailyTip: '今天試著不Google任何問題，用自己的腦袋想想看。',
      luckyColor: '電光藍',
      luckyNumber: 42,
      taboo: '問命運之書同一個問題超過三次',
      keyword: '探索'
    },
    {
      fateSentence: '你今天的運氣就像薛丁格的貓——在你打開盒子之前，好壞並存。',
      interpretation: '命運之書決定給你一個哲學性的回答：你的命運取決於你的選擇和態度。如果你帶著正面的心態面對今天，好運就會向你傾斜。如果你一直擔心壞事發生，那壞事可能真的會來敲門。',
      dailyTip: '今天出門前對鏡子裡的自己說一句鼓勵的話。',
      luckyColor: '星空紫',
      luckyNumber: 7,
      taboo: '在電梯裡放屁然後假裝不是你',
      keyword: '態度'
    }
  ]
};

/**
 * 從指定類別中隨機取得一個答案（作為 fallback）
 */
export function getRandomAnswer(category: string): FateAnswer {
  const pool = answerPool[category] || answerPool['搞笑隨機'];
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * 產生答案 — 優先使用 AI API，失敗時 fallback 到模擬答案池
 */
export async function generateAnswer(question: string, category: string): Promise<FateAnswer> {
  return generateAnswerWithAI(question, category);
}

export const categories = [
  { id: '愛情', label: '愛情', icon: '❤️' },
  { id: '事業', label: '事業', icon: '💼' },
  { id: '財運', label: '財運', icon: '💰' },
  { id: '人際', label: '人際', icon: '🤝' },
  { id: '學業', label: '學業', icon: '📚' },
  { id: '今日運勢', label: '今日運勢', icon: '⭐' },
  { id: '搞笑隨機', label: '搞笑隨機', icon: '🎲' },
];

export const commonQuestions = [
  '我今日適合表白嗎？',
  '我應否轉工？',
  '我的財運如何？',
  '他/她有沒有想我？',
  '我今日應該食什麼？',
  '我應否開始新計劃？',
];

export const loadingMessages = [
  '命運正在翻書……',
  '宇宙正在假裝很忙……',
  '答案快出現了，請勿催促命運。',
];
