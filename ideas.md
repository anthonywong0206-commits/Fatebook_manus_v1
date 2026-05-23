# 命運之書 — 設計構思

## 需求概述
一個互動式命運占卜網站，具備神秘幽默風格、魔法書動畫特效及模擬 AI 答案系統。配色以深藍、紫色、金色、羊皮紙色為主。

---

<response>
<text>
## 方案一：「星際圖書館」— Celestial Library

**Design Movement**: Art Nouveau 與 Cosmic Mysticism 的融合
**Core Principles**:
1. 宇宙深邃感 — 以星空為舞台，書本為核心意象
2. 有機曲線 — Art Nouveau 風格的裝飾邊框與流動線條
3. 金色光芒 — 所有互動元素都帶有微妙的金色發光效果
4. 層次感 — 多層視差效果營造深度

**Color Philosophy**: 深邃的午夜藍 (#0a0e27) 作為宇宙背景，代表未知與神秘；金色 (#d4af37) 代表智慧與啟示；羊皮紙色 (#f4e4c1) 代表古老知識；紫色 (#6b21a8) 作為魔法能量的象徵。

**Layout Paradigm**: 全屏沉浸式佈局，中央焦點構圖，元素從中心向外輻射。使用 CSS Grid 的不規則區域分配。

**Signature Elements**:
1. 浮動的星光粒子系統（Canvas 動畫）
2. 金色邊框裝飾（Art Nouveau 風格的捲曲花紋）
3. 書頁翻動的 3D 透視動畫

**Interaction Philosophy**: 每次互動都像在觸碰魔法 — 按鈕懸停時發出微光，點擊時產生漣漪效果，頁面切換如翻開古書。

**Animation**: 
- 進場：元素從透明漸現，配合微妙的上浮（translateY）
- 粒子：持續的星光飄浮，速度極慢，營造靜謐感
- 翻書：3D rotateY 配合陰影變化模擬真實翻頁
- 文字：逐字浮現效果，如魔法墨水在紙上顯現

**Typography System**: 
- 標題：Noto Serif TC（襯線體，古典莊重）
- 內文：Noto Sans TC（無襯線，清晰易讀）
- 命運短句：使用斜體加大字號，配合金色漸變
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## 方案二：「煉金術士的工作室」— Alchemist's Workshop

**Design Movement**: Steampunk Gothic 與 Medieval Manuscript
**Core Principles**:
1. 手工質感 — 一切看起來像手工製作的魔法道具
2. 機械神秘 — 齒輪、星盤、煉金符號作為裝飾
3. 紙張質地 — 羊皮紙作為主要內容承載面
4. 暗角光源 — 模擬燭光照明的暗角效果

**Color Philosophy**: 焦茶色 (#2d1810) 作為木質框架；羊皮紙黃 (#e8d5a3) 作為書寫面；深紫 (#1a0533) 作為神秘背景；銅金色 (#b87333) 代表煉金術的金屬感。

**Layout Paradigm**: 模擬打開的古書雙頁佈局，左右不對稱。桌面版呈現書本攤開的視角，手機版則是單頁卷軸。

**Signature Elements**:
1. 手繪風格的邊框與分隔線（SVG 插圖）
2. 蠟封印章作為按鈕裝飾
3. 墨水滴落與羽毛筆書寫動畫

**Interaction Philosophy**: 像在操作一本真正的魔法書 — 觸碰時紙張微微起皺，按下時蠟封碎裂，答案像墨水一樣在紙上暈開。

**Animation**:
- 進場：紙張從卷軸展開
- 按鈕：蠟封壓印效果
- 答案：墨水從中心向外暈染
- 背景：微妙的燭光搖曳（opacity 微變）

**Typography System**:
- 標題：Ma Shan Zheng（書法風格）
- 內文：LXGW WenKai（手寫感但清晰）
- 命運短句：加粗書法體，配合墨水暈染效果
</text>
<probability>0.05</probability>
</response>

<response>
<text>
## 方案三：「命運塔羅」— Fate Tarot Noir

**Design Movement**: Art Deco Mysticism 與 Tarot Card Aesthetics
**Core Principles**:
1. 幾何神秘 — Art Deco 的幾何圖案與塔羅牌的神秘符號結合
2. 高對比 — 深色背景與明亮金色形成強烈視覺衝擊
3. 卡牌儀式感 — 所有內容都以卡牌形式呈現
4. 精緻邊框 — 每個區塊都有精心設計的幾何邊框

**Color Philosophy**: 極深藍黑 (#080b1a) 代表命運的深不可測；皇家紫 (#4c1d95) 代表神秘力量；24K 金 (#ffd700) 代表命運的珍貴啟示；象牙白 (#fffff0) 用於文字區域的清晰度。

**Layout Paradigm**: 卡牌式佈局 — 每個功能區域都是一張「牌」。提問頁是一張正面朝上的牌，答案頁是翻牌動畫。使用 CSS perspective 創造 3D 翻牌效果。

**Signature Elements**:
1. Art Deco 風格的幾何光線圖案（放射狀金色線條）
2. 塔羅牌翻轉動畫（3D CSS transform）
3. 神秘符號裝飾（星星、月亮、眼睛的幾何化圖形）

**Interaction Philosophy**: 像在進行一場塔羅占卜儀式 — 選擇類別如同選牌，提交問題如同洗牌，等待答案如同翻牌。每一步都有儀式感。

**Animation**:
- 進場：金色線條從中心放射展開
- 卡牌翻轉：完整的 3D 翻牌動畫（rotateY 180deg）
- 文字顯現：從模糊到清晰，配合金色光暈
- 背景：緩慢旋轉的幾何圖案

**Typography System**:
- 標題：Playfair Display + Noto Serif TC（優雅襯線組合）
- 內文：Noto Sans TC（清晰易讀）
- 命運短句：大號 Playfair Display 斜體，金色漸變填充
</text>
<probability>0.07</probability>
</response>

---

## 選定方案：方案三「命運塔羅」— Fate Tarot Noir

選擇理由：Art Deco 的幾何美學與塔羅牌的神秘感完美契合「命運之書」的主題。卡牌式佈局提供了天然的頁面轉場邏輯，3D 翻牌動畫能帶來強烈的儀式感和驚喜感。高對比的深色配金色方案既神秘又華麗，符合用戶要求的「微奇幻感」。
