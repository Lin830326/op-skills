<p align="center"><img src="../assets/op-skills-wordmark.svg" width="268" alt="OP Skills /op"></p>

<p align="center"><strong>跨行業「大白話 → 內行黑話（Domain Precision）＋ 破壞性壓測」AI Agent 技能包。</strong></p>

<p align="center">
  <a href="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml"><img src="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml/badge.svg" alt="Validate OP Skills"></a>
  <a href="https://lin830326.github.io/op-skills/"><img src="https://img.shields.io/badge/showcase-full--bleed%20half--face-c84b14" alt="線上滿版半臉展示站"></a>
  <a href="#progressive-disclosure-architecture"><img src="https://img.shields.io/badge/architecture-1%2B5%20%C2%B7%2028%20modules-0b7285" alt="1+5 漸進式架構 · 28 個模組"></a>
  <a href="../../package.json"><img src="https://img.shields.io/badge/deps-0%20runtime%20deps-14643d" alt="零外部執行依賴"></a>
  <a href="../../dist/web-prompts/"><img src="https://img.shields.io/badge/web%20AI-single--file%20prompts-4b5563" alt="網頁 AI 單檔版"></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-MIT-16181d" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="#get-started-in-30-seconds"><b>30 秒上手</b></a> ·
  <a href="#see-the-difference">半臉比較圖</a> ·
  <a href="#cross-industry-mixing">跨行業黑話混搭</a> ·
  <a href="#progressive-disclosure-architecture">1+5 架構</a> ·
  <a href="#where-it-fits">定位與分工</a> ·
  <a href="#honest-limitations">誠實限制</a> ·
  <a href="#ecosystem">關聯生態</a>
</p>

<div align="center">

[English](../../README.md) · **繁體中文** · [简体中文](README.zh-CN.md)

</div>

---

> **100% 本地運行 · 零外部執行依賴 · 核心單一英文維護 · 自動跟隨你的語系回覆。** 同時支援 Antigravity (AGY)、Claude Code、Cursor、Codex，以及給非工程師直接複製貼上到 ChatGPT / Gemini / Claude 網頁版的單檔 Prompt 套件。

**別再讓 AI 用廉價紫藍漸層模板、直連 PLC 的危險架構、或毫無殺傷力的合約客套話敷衍你。**

**OP Skills (`/op`)** 是一套採 `1 + 5` 漸進式揭露設計的跨行業技能包：把各行各業老鳥的**精準專業術語（Domain Precision — 絕非「賦能、抓手」職場廢話）**、**Anti-Slop 禁止項**與**交卷前破壞性壓測清單**濃縮成 25 行標準卡——讓你照樣講大白話，逼 AI 交出內行水準。

- **零選單膨脹（外層永遠 `1 + 5` 個指令，內層掛載 `28` 個垂直模組）。** 斜線選單永遠只出現 6 個入口（`/op` ＋ 五大類），背後 28 張 25 行卡片按需讀取，並支援單次任務跨大類混搭 1–3 個模組（例如 `/op-dev + /op-growth` 打造精品行銷頁，或 `/op-dev + /op-biz` 設計 Purdue 隔離的工廠 OT 戰情室）。
- **顯性翻譯 ＋ Anti-Slop 紅線。** 開工前先用 3 行內亮出「幫你翻成了哪些內行黑話（如 `Purdue L3.5 DMZ`、`Deemed Acceptance`、`Quiet Chrome`、`Idempotency-Key`）」以及明確禁止的 AI Slop 雷點。
- **自適應三路賽馬 ＋ 強制自虐壓測。** 中小型任務先做 A/B/C 三路對比取捨後直接交付最優成品；大型高成本任務先出 1 題 3 秒點菜卡鎖定方向；交卷前逐條跑完該領域破壞性壓測並當場修補。
- **同時照顧開發者與各行各業非工程師。** 工程師可直接裝 Plugin 或 `SKILL.md`；現場主管、採購、法務、設計師可直接複製 [`dist/web-prompts/`](../../dist/web-prompts/) 貼進網頁 AI，並透過 [3 分鐘免 Git 投稿表單](https://github.com/Lin830326/op-skills/issues/new/choose) 一起補齊各行各業黑話。

<p align="center">
  <img src="../assets/op-workflow.svg" width="100%" alt="OP Skills 1+5 漸進式揭露工作流">
</p>

---

<a id="see-the-difference"></a>

## 滿版半臉前後對照

同一句大白話需求，左半臉是裸跑 AI 產出的典型模板（`Without skill`），右半臉是 **OP Skills 跨行業技能混搭** 產出的實際成品。點擊任一張圖即可前往 **[線上滿版半臉互動展示站](https://lin830326.github.io/op-skills/)** 親手拖拉全部 6 個品牌網站（支援 EN / 繁體中文 / 简体中文）：

| 01 · Kiri 霧山茶（`/op-dev` + `/op-growth`） | 02 · Kanso 簡素建築（`/op-dev` + `/op-growth`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-kiri-tea.jpg" width="100%" alt="Kiri 霧山茶半臉比較圖：紫粉 AI 模板 vs. 暖紙晨光攝影"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-kanso-arch.jpg" width="100%" alt="Kanso 簡素建築半臉比較圖：Emoji 建商模板 vs. 單色鈷藍建築銅版畫"></a> |

| 03 · Monolith OT（`/op-dev` + `/op-biz` + `/op-growth`） | 04 · Aegis 法務（`/op-dev` + `/op-org` + `/op-biz`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-monolith-ot.jpg" width="100%" alt="Monolith OT 半臉比較圖：霓虹 SaaS 模板 vs. 深黑 CNC 光學稜鏡棚拍"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-aegis-legal.jpg" width="100%" alt="Aegis 法務半臉比較圖：AI 律師模板 vs. 墨綠大理石與黃銅棉紙靜物"></a> |

| 05 · Verdant 碳盤查（`/op-dev` + `/op-data` + `/op-biz`） | 06 · Meridien 財務 BI（`/op-dev` + `/op-biz` + `/op-data`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-verdant-esg.jpg" width="100%" alt="Verdant ESG 半臉比較圖：螢光漂綠模板 vs. 北歐玻璃罩蕨類標本"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-meridien-fin.jpg" width="100%" alt="Meridien 財務 BI 半臉比較圖：紫粉暴富模板 vs. 瑞士霧黑鈦金財務靜物"></a> |

| 使用者大白話 | 裸跑 AI 常見翻車（沒用 Skill） | 掛上 `/op` 自動喚醒的內行黑話＋壓測 |
| --- | --- | --- |
| 「幫高山冷萃茶／建築事務所／光學感測器做一個高級首頁」 | 紫藍漸層、發光球、`New ✨` 藥丸、800 粗體咆哮標題、假萬人好評 | `World-Tinted Neutral Ramp`、`Quiet Chrome`、`One Bright Hero Moment`、`Weights 400–500`、`Template Swap Test` |
| 「工廠機台資料想上雲看良率，但別影響產線」 | 建議機台直接打雲端 HTTP API → **工安與斷網掉數災難** | `Purdue L3.5 DMZ`、`OPC UA Read-Only`、`Edge Store-and-Forward` → **斷網 30 分鐘壓測零掉數（PLC 干擾 `0ms`）** |
| 「這份外包合約明天要簽，幫我看有沒有坑」 | 籠統提醒「請留意付款與保密條款」 | `Deemed Acceptance`、`Limitation of Liability`、`Background IP` → **直接產出紅線修訂條文與最壞財損** |
| 「把 ERP 跟電商訂單合起來做看板，數字別再打架」 | 每天全表倒進 MySQL → **回補重複計算、部門口徑打架** | 自動混搭 `etl` + `lake` + `bi`（`Medallion`、`CDC`、`語意層`）→ **重跑 3 次零誤差** |

完整可複現文字實錄請見：[examples/01-ot-mfg-before-after.md](../../examples/01-ot-mfg-before-after.md)。

---

<a id="cross-industry-mixing"></a>

## 跨行業黑話混搭：結合起來更出色（`1 + 1 > 3`）

單一領域的 Skill 很快會撞到天花板，因為**真實世界的高價值任務幾乎都是跨領域複合題**。OP Skills 從底層設計就鼓勵一次同時掛載 **2–3 個不同行業的黑話模組**，讓各領域的內行標準與壓測清單疊加共振：

| 跨行業混搭組合 | 自動同時掛載的模組 | 為什麼結合起來比單一技能強得多？ |
| --- | --- | --- |
| **`/op-dev` + `/op-growth`** | `dev/ui` + `growth/art` + `growth/copy` + `growth/brand` | 只懂前端 CSS 寫出來的頁面還是滿口空洞 AI 文案與廉價圖；結合美術構圖光影、品牌語氣與轉換文案，才能產出上面 3 張完全不像 AI 做的精品官網。 |
| **`/op-dev` + `/op-biz`** | `dev/ui` + `dev/sec` + `biz/ot-mfg` | 避免做出「介面很帥、一上線卻直連打掛 PLC」的工廠戰情室——同時守住前端 60fps/對比度、API 權限，以及 `Purdue L3.5 DMZ` 與 `OEE/Cpk`。 |
| **`/op-biz` + `/op-org`** | `biz/ppt` + `biz/fin` + `org/legal` | 寫大型預算或併購提案時，一次結合結論先行（`SCQA`）、6 折敏感度財務壓測，並預先堵死「視為驗收」與賠償無上限條款，同時過關 CEO、CFO 與法務。 |
| **`/op-data` + `/op-biz`** | `data/etl` + `data/lake` + `biz/esg` | 把碳盤查從人工貼 Excel 升級為冪等 `Medallion` 資料管線＋完整 `ISO 14064-1` 原始憑證佐證鏈，第三方查證官一鍵追源零重複計算。 |

---

<a id="progressive-disclosure-architecture"></a>

## `1 + 5` 漸進式揭露架構

| 外層指令（`skills/`） | 適用時機 | 幕後按需掛載的 28 個模組（`references/`） |
| --- | --- | --- |
| **`/op`** | 萬用總控 — 懶得分類、跨大類混搭直接丟大白話 | 自動路由全部 28 個模組（超出範圍也會自適應抽取術語與壓測） |
| **`/op-dev`** | 前端設計工藝、後端 API、系統架構、SRE/K8s、AI Agent、資安、遊戲 | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC 管線、資料湖、SQL 調校、BI 看板、數據分析 | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRD、高管簡報、財務估值、營運 SOP、**製造業 OT**、**ESG 碳盤查** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | 文案轉換、短影音、電商、品牌公關、美術指導、B2B 銷售、客訴拆彈 | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | 合約審閱紅線、人資招募評分卡、企業內訓教案 | `legal`, `hr`, `edu` |

所有入口皆內建 **Language Matching** 規則：`references/` 維持單一英文來源以消除翻譯同步債並節省 Token，當你用繁體中文發問時，AI 會自然以繁體中文交付並保留關鍵專業術語。

---

<a id="where-it-fits"></a>

## 定位與分工

| 層級 | 專案 | 主要職責 |
| --- | --- | --- |
| **跨行業術語與設計品味層** | **OP Skills** *(本專案)* | 把 **28 個技術與實體產業** 的模糊大白話轉成內行關鍵字、去 AI 味規範與領域壓測清單。 |
| **高難度系統工程實作層** | [architect-skill](https://github.com/Lin830326/architect-skill) | 經盲測驗證的資深工程師單一角色技能（`/architect`），強制 Execute-Before-Deliver 與併發壓測。 |
| **無頭瀏覽器 UI 幾何驗證層** | [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit) | 零依賴無頭 Chromium 審計器，實測 22 條 DOM 幾何、遮擋、對比度、重整持久與連點競態紅線。 |
| **數學形式證明與執行核心層** | [A-Lang Ω](https://github.com/Lin830326/alang) · [State-Loop](https://github.com/Lin830326/state-loop) · [Phycord](https://github.com/Lin830326/phycord) | Z3 SMT 數學證明、128-bit 定點計價、Merkle 結晶記憶、Ed25519 人類審批閘門與 1 秒回滾核心。 |

---

<a id="get-started-in-30-seconds"></a>

## 30 秒快速上手

### 方式 A — Antigravity (AGY) 外掛（推薦）

```bash
git clone https://github.com/Lin830326/op-skills.git ~/.gemini/config/plugins/op-skills
```

### 方式 B — Claude Code / Cursor / Codex

```bash
npx skills add Lin830326/op-skills
```

### 方式 C — 一般網頁版 AI（ChatGPT / Gemini / Claude）免裝任何工具

直接打開 [`dist/web-prompts/`](../../dist/web-prompts/) 內對應大類檔案（如 `op-dev-web-prompt.md`、`op-biz-web-prompt.md`），整份複製貼進 **Claude Project / Gemini Gem / Custom GPT** 即可。

### 本機檢查與展示站預覽

```bash
npm run lint      # 檢查全部 28 個模組三段式結構、行數與路由零缺漏
npm run build     # 重新產出 dist/web-prompts/、dist/claude-commands/ 與清冊
npm run preview   # 於 http://127.0.0.1:4173 開啟滿版半臉對比展示站
```

---

<a id="repository-layout"></a>

## 目錄結構

```text
op-skills/
├── plugin.json                    Antigravity 外掛設定檔（含專屬 Logo 與 6 個外層入口）
├── assets/logo.svg                極簡向量外掛圖示
├── skills/                        外層 1+5 總控與分類入口（永遠只維持 6 個指令）
├── references/                    28 個垂直領域 25 行標準黑話與壓測彈藥庫
├── dist/web-prompts/              給非工程師一貼即用的單檔網頁 Prompt 版
├── docs/                          GitHub Pages 滿版半臉展示站（零依賴、英/繁/簡）
├── examples/                      可自行複現的前後對比完整實錄
├── scripts/                       零依賴 Node >= 24 檢核、打包與預覽腳本
└── .github/                       CI 自動品管 ＋ 3 分鐘免 Git 行業投稿表單
```

---

<a id="honest-limitations"></a>

## 誠實限制

- **屬認知與術語引導層，非數學形式驗證器。** OP Skills 能大幅拉高產出精度並消滅 AI Slop，但 Step 3 壓測是由 AI 代理執行的審查；涉及金融硬算術、不可繞過審批或真實瀏覽器幾何時，建議搭配 [A-Lang Ω](https://github.com/Lin830326/alang) 與 [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit)。
- **法務與合規模組屬結構化輔助。** `org/legal.md` 與 `biz/esg.md` 協助快速抓出紅燈風險與佐證缺口，正式簽約與查證前仍應由執業律師或第三方查證機構複核。
- **28 個領域只是 v1 起點。** 營造工地／機電監造、室內設計施工圖、生技醫療、會計稅務、冷鏈物流等仍期待各界老鳥共筆——歡迎花 3 分鐘填寫 [行業投稿表單](https://github.com/Lin830326/op-skills/issues/new/choose)。

---

<a id="ecosystem"></a>

## 關聯生態

| 專案 | 定位 |
| --- | --- |
| **OP Skills (`/op`)** *(本專案)* | `1 + 5` 漸進式揭露跨行業黑話、前端設計品味與壓測技能包（28 垂直領域＋網頁單檔版）。 |
| **[architect-skill](https://github.com/Lin830326/architect-skill)** | 經實測基準驗證的資深工程師技能（`/architect`），支援 Execute-Before-Deliver 與 A-Lang Z3 卸載。 |
| **[ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit)** | 零依賴無頭 Chromium 審計工具，自動驗證 22 項 DOM 幾何、遮擋與連點競態紅線。 |
| **[A-Lang Ω](https://github.com/Lin830326/alang)** | 形式化規則語言、Z3 驗證引擎、Merkle 結晶記憶與零依賴多目標編譯器。 |
| **[State-Loop](https://github.com/Lin830326/state-loop)** · **[Phycord](https://github.com/Lin830326/phycord)** | 執行期 AI 治理核心與零信任人類審批硬閘門 MCP 伺服器。 |

---

## 延伸閱讀

- **線上展示**：[全螢幕滿版半臉對比展示站](https://lin830326.github.io/op-skills/)（EN / 繁體中文 / 简体中文）
- **文件與實錄**：[CONTRIBUTING.md](../../CONTRIBUTING.md) · [examples/01-ot-mfg-before-after.md](../../examples/01-ot-mfg-before-after.md) · [網頁單檔 Prompt](../../dist/web-prompts/)
- **免 Git 投稿**：[3 分鐘貢獻你的行業黑話](https://github.com/Lin830326/op-skills/issues/new/choose)
- **語系**：[English](../../README.md) · **繁體中文** · [简体中文](README.zh-CN.md)

<a id="license"></a>

## License

採 [MIT License](../../LICENSE) 授權。`references/dev/ui.md` 內去 AI 味設計準則致謝並參考 Damir Sokolovsky (`@heydamir`) 之 [`unslop`](https://github.com/heydamir/unslop)（CC BY 4.0）。
