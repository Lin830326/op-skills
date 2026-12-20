<p>
  <img src="./assets/logo.svg" alt="OP Skills Logo" width="56" height="56" />
</p>

# OP Skills — 跨行業「大白話 → 內行黑話＋硬標準壓測」AI 技能包

**[English](./README.md)** ｜ **繁體中文** ｜ **[简体中文](./README.zh-CN.md)** ｜ **[線上滿版半臉展示站](https://lin830326.github.io/op-skills/)** ｜ **[貢獻指南](./CONTRIBUTING.md)**

> **這不是「賦能、抓手、閉環」那種大廠廢話生成器。**
> OP Skills 把各行各業老鳥才知道的**精準專業術語（Domain Precision）**、**Anti-Slop 防雷清單**與**破壞性壓測標準**濃縮成 25 行標準卡——讓你用大白話提問，逼 AI 交出內行水準的實戰成品。

---

## 直接看「半臉化妝式」真實前後對比

執行 `npm run preview` 開啟**全螢幕滿版半臉對照展示台**（支援 **EN / 繁體中文 / 简体中文** 一鍵切換）：
- **3 個風格迥異的滿版精品行銷頁（`/op-dev + /op-growth` 混搭）**：直接拉動全高 `⇄` 拉桿（或切換 `看素顏 / 半臉對照 / 看完妝 / 播放`），對比 **Kiri 霧山冷萃**（暖紙自然光攝影）、**Kanso 簡素建築**（單色鈷藍建築銅版畫）與 **Monolith OT**（深黑精密光學棚拍），一眼看見「沒用 Skill 的 AI 模板」與「套用 OP Skills 後的精品官網」落差。

---

## `1 + 5` 漸進式揭露架構（核心單一英文來源，自動跟隨你的語系回覆）

- **外層 `skills/` 永遠只留 6 個入口**：`/op`（萬用總控）＋ 五大類（`/op-dev`、`/op-data`、`/op-biz`、`/op-growth`、`/op-org`），零記憶負擔。
- **內層 `references/` 共 28 個垂直領域模組**：採單一英文標準格式維護以確保全球協作零翻譯債，並內建 **Language Matching** 規則——**你用繁體中文提問，AI 就會用道地繁體中文交付並保留關鍵專業術語**。

| 外層指令 | 適用情境 | 幕後自動掛載的 28 個模組 |
| :--- | :--- | :--- |
| **`/op`** | 懶得分類、跨大類混搭直接丟大白話 | 自動路由全部 28 個模組（支援跨大類混搭 1–3 個） |
| **`/op-dev`** | 前後端 UI、API 併發、系統架構、SRE/K8s、AI Agent、資安、遊戲 | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC、資料湖、SQL 調校、BI 看板、數據分析 | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRD、高管簡報、財務估值、SOP、**製造業 OT**、**ESG 碳盤查** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | 行銷文案、短影音、電商、品牌公關、美術生圖、B2B 銷售、客訴拆彈 | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | 合約審閱紅線、人資招募評分卡、企業內訓 | `legal`, `hr`, `edu` |

---

## 安裝與使用

- **網頁版 AI（ChatGPT / Gemini / Claude）免裝工具**：直接開啟 [`dist/web-prompts/`](./dist/web-prompts/) 內對應大類的單檔 Prompt，複製貼進 Claude Project / Gemini Gem / Custom GPT 即可。
- **Antigravity / Claude Code / Cursor / Codex**：直接將本專案作為 Plugin 或把 `skills/` 與 `references/` 一起放入技能目錄；舊版 `.claude/commands/` 使用者可執行 `npm run build` 後取用 `dist/claude-commands/`。

---

## 歡迎各行各業老鳥一起補齊！

不需要會寫程式或用 Git：點進 **[GitHub Issue 投稿表單](../../issues/new/choose)** 花 3 分鐘填完 3 個白話問題（外行常說什麼／內行術語是什麼／菜鳥最容易踩什麼雷），我們會幫你整理上架並署名。

## License

[MIT License](./LICENSE)
