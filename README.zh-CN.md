<p>
  <img src="./assets/logo.svg" alt="OP Skills Logo" width="56" height="56" />
</p>

# OP Skills — 跨行业「大白话 → 内行黑话＋硬标准压测」AI 技能包

**[English](./README.md)** ｜ **[繁體中文](./README.zh-TW.md)** ｜ **简体中文** ｜ **[在线满版半脸展示站](https://lin830326.github.io/op-skills/)** ｜ **[贡献指南](./CONTRIBUTING.md)**

> **这不是「赋能、抓手、闭环」那种大厂废话生成器。**
> OP Skills 把各行各业老鸟才知道的**精准专业术语（Domain Precision）**、**Anti-Slop 防雷清单**与**破坏性压测标准**浓缩成 25 行标准卡——让你用大白话提问，逼 AI 交出内行水准的实战成品。

---

## 直接看「半脸化妆式」真实前后对比

运行 `npm run preview` 打开**全屏满版半脸对照展示台**（支持 **EN / 繁體中文 / 简体中文** 一键切换）：
- **3 个风格迥异的满版精品营销页（`/op-dev + /op-growth` 混搭）**：直接拖动全高 `⇄` 拉杆（或切换 `看素颜 / 半脸对照 / 看完妆 / 播放`），对比 **Kiri 雾山冷萃**（暖纸自然光摄影）、**Kanso 简素建筑**（单色钴蓝建筑铜版画）与 **Monolith OT**（深黑精密光学棚拍），一眼看见「没用 Skill 的 AI 模板」与「套用 OP Skills 后的精品官网」落差。

---

## `1 + 5` 渐进式披露架构（核心单一英文来源，自动跟随你的语种回复）

- **外层 `skills/` 永远只留 6 个入口**：`/op`（万能总控）＋ 五大类（`/op-dev`、`/op-data`、`/op-biz`、`/op-growth`、`/op-org`），零记忆负担。
- **内层 `references/` 共 28 个垂直领域模块**：采用单一英文标准格式维护，确保全球协作零翻译同步债，并内置 **Language Matching** 规则——**你用简体中文提问，AI 就会用地道简体中文交付并保留关键专业术语**。

| 外层指令 | 适用场景 | 幕后自动挂载的 28 个模块 |
| :--- | :--- | :--- |
| **`/op`** | 懒得分类、跨大类混搭直接丢大白话 | 自动路由全部 28 个模块（支持跨大类混搭 1–3 个） |
| **`/op-dev`** | 前后端 UI、API 并发、系统架构、SRE/K8s、AI Agent、安全、游戏 | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC、数据湖、SQL 调优、BI 看板、数据分析 | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRD、高管汇报、财务估值、SOP、**制造业 OT**、**ESG 碳盘查** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | 营销文案、短视频、电商、品牌公关、美术生图、B2B 销售、客诉拆弹 | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | 合同审阅红线、HR 招聘评分卡、企业内训 | `legal`, `hr`, `edu` |

---

## 安装与使用

- **网页版 AI（ChatGPT / Gemini / Claude / DeepSeek）免装工具**：直接打开 [`dist/web-prompts/`](./dist/web-prompts/) 中对应大类的单文件 Prompt，复制贴进 Claude Project / Gemini Gem / Custom GPT 或首轮对话即可使用。
- **Antigravity / Claude Code / Cursor / Codex**：直接将本项目作为 Plugin 或把 `skills/` 与 `references/` 一起放入技能目录；旧版 `.claude/commands/` 用户可运行 `npm run build` 后取用 `dist/claude-commands/`。

---

## 欢迎各行各业老鸟一起补齐！

不需要会写代码或用 Git：点进 **[GitHub Issue 投稿表单](../../issues/new/choose)** 花 3 分钟填完 3 个大白话问题（外行常说什么／内行术语是什么／菜鸟最容易踩什么雷），我们会帮你整理成 25 行标准卡上架并署名。

## License

[MIT License](./LICENSE)
