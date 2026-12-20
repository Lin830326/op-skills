<p align="center"><img src="../assets/op-skills-wordmark.svg" width="268" alt="OP Skills /op"></p>

<p align="center"><strong>跨行业「大白话 → 内行黑话（Domain Precision）＋ 破坏性压测」AI Agent 技能包。</strong></p>

<p align="center">
  <a href="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml"><img src="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml/badge.svg" alt="Validate OP Skills"></a>
  <a href="https://lin830326.github.io/op-skills/"><img src="https://img.shields.io/badge/showcase-full--bleed%20half--face-c84b14" alt="在线满版半脸展示站"></a>
  <a href="#progressive-disclosure-architecture"><img src="https://img.shields.io/badge/architecture-1%2B5%20%C2%B7%2028%20modules-0b7285" alt="1+5 渐进式架构 · 28 个模块"></a>
  <a href="../../package.json"><img src="https://img.shields.io/badge/deps-0%20runtime%20deps-14643d" alt="零外部运行依赖"></a>
  <a href="../../dist/web-prompts/"><img src="https://img.shields.io/badge/web%20AI-single--file%20prompts-4b5563" alt="网页 AI 单文件版"></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-MIT-16181d" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="#get-started-in-30-seconds"><b>30 秒上手</b></a> ·
  <a href="#see-the-difference">半脸对比图</a> ·
  <a href="#cross-industry-mixing">跨行业黑话混搭</a> ·
  <a href="#progressive-disclosure-architecture">1+5 架构</a> ·
  <a href="#where-it-fits">定位与分工</a> ·
  <a href="#honest-limitations">诚实限制</a> ·
  <a href="#ecosystem">关联生态</a>
</p>

<div align="center">

[English](../../README.md) · [繁體中文](README.zh-TW.md) · **简体中文**

</div>

---

> **100% 本地运行 · 零外部运行依赖 · 核心单一英文维护 · 自动跟随你的语种回复。** 同时支持 Antigravity (AGY)、Claude Code、Cursor、Codex，以及给非工程师直接复制贴进 ChatGPT / Gemini / Claude / DeepSeek 网页版的单文件 Prompt 套件。

**别再让 AI 用廉价紫蓝渐变模板、直连 PLC 的危险架构、或毫无杀伤力的合同客套话敷衍你。**

**OP Skills (`/op`)** 是一套采用 `1 + 5` 渐进式披露设计的跨行业技能包：把各行各业老鸟的**精准专业术语（Domain Precision — 绝非「赋能、抓手」职场废话）**、**Anti-Slop 禁止项**与**交卷前破坏性压测清单**浓缩成 25 行标准卡——让你照样讲大白话，逼 AI 交出内行水准。

- **零菜单膨胀（外层永远 `1 + 5` 个指令，内层挂载 `28` 个垂直模块）。** 斜线菜单永远只出现 6 个入口（`/op` ＋ 五大类），背后 28 张 25 行卡片按需读取，并支持单次任务跨大类混搭 1–3 个模块（例如 `/op-dev + /op-growth` 打造精品营销页，或 `/op-dev + /op-biz` 设计 Purdue 隔离的工厂 OT 战情室）。
- **显性翻译 ＋ Anti-Slop 红线。** 开工前先用 3 行内亮出「帮你翻成了哪些内行黑话（如 `Purdue L3.5 DMZ`、`Deemed Acceptance`、`Quiet Chrome`、`Idempotency-Key`）」以及明确禁止的 AI Slop 雷点。
- **自适应三路赛马 ＋ 强制自虐压测。** 中小型任务先做 A/B/C 三路对比取舍后直接交付最优成品；大型高成本任务先出 1 题 3 秒点菜卡锁定方向；交卷前逐条跑完该领域破坏性压测并当场修补。
- **同时照顾开发者与各行各业非工程师。** 工程师可直接装 Plugin 或 `SKILL.md`；现场主管、采购、法务、设计师可直接复制 [`dist/web-prompts/`](../../dist/web-prompts/) 贴进网页 AI，并通过 [3 分钟免 Git 投稿表单](https://github.com/Lin830326/op-skills/issues/new/choose) 一起补齐各行各业黑话。

<p align="center">
  <img src="../assets/op-workflow.svg" width="100%" alt="OP Skills 1+5 渐进式披露工作流">
</p>

---

<a id="see-the-difference"></a>

## 满版半脸前后对照

同一句大白话需求，左半脸是裸跑 AI 产出的典型模板（`Without skill`），右半脸是 **OP Skills 跨行业技能混搭** 产出的实际成品。点击任一张图即可前往 **[在线满版半脸互动展示站](https://lin830326.github.io/op-skills/)** 亲手拖动全部 6 个品牌网站（支持 EN / 繁體中文 / 简体中文）：

| 01 · Kiri 雾山茶（`/op-dev` + `/op-growth`） | 02 · Kanso 简素建筑（`/op-dev` + `/op-growth`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-kiri-tea.jpg" width="100%" alt="Kiri 雾山茶半脸对比图：紫粉 AI 模板 vs. 暖纸晨光摄影"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-kanso-arch.jpg" width="100%" alt="Kanso 简素建筑半脸对比图：Emoji 建商模板 vs. 单色钴蓝建筑铜版画"></a> |

| 03 · Monolith OT（`/op-dev` + `/op-biz` + `/op-growth`） | 04 · Aegis 法务（`/op-dev` + `/op-org` + `/op-biz`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-monolith-ot.jpg" width="100%" alt="Monolith OT 半脸对比图：霓虹 SaaS 模板 vs. 深黑 CNC 光学棱镜棚拍"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-aegis-legal.jpg" width="100%" alt="Aegis 法务半脸对比图：AI 律师模板 vs. 墨绿大理石与黄铜棉纸静物"></a> |

| 05 · Verdant 碳盘查（`/op-dev` + `/op-data` + `/op-biz`） | 06 · Meridien 财务 BI（`/op-dev` + `/op-biz` + `/op-data`） |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-verdant-esg.jpg" width="100%" alt="Verdant ESG 半脸对比图：荧光漂绿模板 vs. 北欧玻璃罩蕨类标本"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="../assets/compare-meridien-fin.jpg" width="100%" alt="Meridien 财务 BI 半脸对比图：紫粉暴富模板 vs. 瑞士雾黑钛金财务静物"></a> |

| 用户大白话 | 裸跑 AI 常见翻车（没用 Skill） | 挂上 `/op` 自动唤醒的内行黑话＋压测 |
| --- | --- | --- |
| 「帮高山冷萃茶／建筑事务所／光学传感器做一个高级首页」 | 紫蓝渐变、发光球、`New ✨` 药丸、800 粗体咆哮标题、假万人好评 | `World-Tinted Neutral Ramp`、`Quiet Chrome`、`One Bright Hero Moment`、`Weights 400–500`、`Template Swap Test` |
| 「工厂机台数据想上云看良率，但别影响产线」 | 建议机台直接打云端 HTTP API → **安全与断网丢数灾难** | `Purdue L3.5 DMZ`、`OPC UA Read-Only`、`Edge Store-and-Forward` → **断网 30 分钟压测零丢数（PLC 干扰 `0ms`）** |
| 「这份外包合同明天要签，帮我看有没有坑」 | 笼统提醒「请留意付款与保密条款」 | `Deemed Acceptance`、`Limitation of Liability`、`Background IP` → **直接产出红线修订条文与最坏财损** |
| 「把 ERP 跟电商订单合起来做看板，数字别再打架」 | 每天全表倒进 MySQL → **回补重复计算、部门口径打架** | 自动混搭 `etl` + `lake` + `bi`（`Medallion`、`CDC`、`语义层`）→ **重跑 3 次零误差** |

完整可复现文字实录请见：[examples/01-ot-mfg-before-after.md](../../examples/01-ot-mfg-before-after.md)。

---

<a id="cross-industry-mixing"></a>

## 跨行业黑话混搭：结合起来更出色（`1 + 1 > 3`）

单一领域的 Skill 很快会撞到天花板，因为**真实世界的高价值任务几乎都是跨领域复合题**。OP Skills 从底层设计就鼓励一次同时挂载 **2–3 个不同行业的黑话模块**，让各领域的内行标准与压测清单叠加共振：

| 跨行业混搭组合 | 自动同时挂载的模块 | 为什么结合起来比单一技能强得多？ |
| --- | --- | --- |
| **`/op-dev` + `/op-growth`** | `dev/ui` + `growth/art` + `growth/copy` + `growth/brand` | 只懂前端 CSS 写出来的页面还是满口空洞 AI 文案与廉价图；结合美术构图光影、品牌语气与转化文案，才能产出上面 3 张完全不像 AI 做的精品官网。 |
| **`/op-dev` + `/op-biz`** | `dev/ui` + `dev/sec` + `biz/ot-mfg` | 避免做出「界面很帅、一上线却直连打挂 PLC」的工厂战情室——同时守住前端 60fps/对比度、API 权限，以及 `Purdue L3.5 DMZ` 与 `OEE/Cpk`。 |
| **`/op-biz` + `/op-org`** | `biz/ppt` + `biz/fin` + `org/legal` | 写大型预算或并购提案时，一次结合结论先行（`SCQA`）、6 折敏感度财务压测，并预先堵死「视为验收」与赔偿无上限条款，同时过关 CEO、CFO 与法务。 |
| **`/op-data` + `/op-biz`** | `data/etl` + `data/lake` + `biz/esg` | 把碳盘查从人工贴 Excel 升级为幂等 `Medallion` 数据管线＋完整 `ISO 14064-1` 原始凭证佐证链，第三方查证官一键溯源零重复计算。 |

---

<a id="progressive-disclosure-architecture"></a>

## `1 + 5` 渐进式披露架构

| 外层指令（`skills/`） | 适用时机 | 幕后按需挂载的 28 个模块（`references/`） |
| --- | --- | --- |
| **`/op`** | 万能总控 — 懒得分类、跨大类混搭直接丢大白话 | 自动路由全部 28 个模块（超出范围也会自适应抽取术语与压测） |
| **`/op-dev`** | 前端设计工艺、后端 API、系统架构、SRE/K8s、AI Agent、安全、游戏 | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC 管线、数据湖、SQL 调优、BI 看板、数据分析 | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRD、高管汇报、财务估值、运营 SOP、**制造业 OT**、**ESG 碳盘查** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | 文案转化、短视频、电商、品牌公关、美术指导、B2B 销售、客诉拆弹 | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | 合同审阅红线、HR 招聘评分卡、企业内训教案 | `legal`, `hr`, `edu` |

所有入口均内置 **Language Matching** 规则：`references/` 维持单一英文来源以消除翻译同步债并节省 Token，当你用简体中文提问时，AI 会自然以简体中文交付并保留关键专业术语。

---

<a id="where-it-fits"></a>

## 定位与分工

| 层级 | 项目 | 主要职责 |
| --- | --- | --- |
| **跨行业术语与设计品味层** | **OP Skills** *(本项目)* | 把 **28 个技术与实体产业** 的模糊大白话转成内行关键字、去 AI 味规范与领域压测清单。 |
| **高难度系统工程实战层** | [architect-skill](https://github.com/Lin830326/architect-skill) | 经盲测验证的资深工程师单一角色技能（`/architect`），强制 Execute-Before-Deliver 与并发压测。 |
| **无头浏览器 UI 几何验证层** | [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit) | 零依赖无头 Chromium 审计器，实测 22 条 DOM 几何、遮挡、对比度、重载持久与连点竞态红线。 |
| **数学形式证明与执行内核层** | [A-Lang Ω](https://github.com/Lin830326/alang) · [State-Loop](https://github.com/Lin830326/state-loop) · [Phycord](https://github.com/Lin830326/phycord) | Z3 SMT 数学证明、128-bit 定点计价、Merkle 结晶记忆、Ed25519 人类审批闸门与 1 秒回滚内核。 |

---

<a id="get-started-in-30-seconds"></a>

## 30 秒快速上手

### 方式 A — Antigravity (AGY) 插件（推荐）

```bash
git clone https://github.com/Lin830326/op-skills.git ~/.gemini/config/plugins/op-skills
```

### 方式 B — Claude Code / Cursor / Codex

```bash
npx skills add Lin830326/op-skills
```

### 方式 C — 网页版 AI（ChatGPT / Gemini / Claude / DeepSeek）免装工具

直接打开 [`dist/web-prompts/`](../../dist/web-prompts/) 中对应大类文件（如 `op-dev-web-prompt.md`、`op-biz-web-prompt.md`），整份复制贴进 **Claude Project / Gemini Gem / Custom GPT** 或首轮对话即可。

### 本地检查与展示站预览

```bash
npm run lint      # 检查全部 28 个模块三段式结构、行数与路由零缺漏
npm run build     # 重新产出 dist/web-prompts/、dist/claude-commands/ 与清册
npm run preview   # 于 http://127.0.0.1:4173 打开满版半脸对比展示站
```

---

<a id="repository-layout"></a>

## 目录结构

```text
op-skills/
├── plugin.json                    Antigravity 插件配置文件（含专属 Logo 与 6 个外层入口）
├── assets/logo.svg                极简矢量插件图标
├── skills/                        外层 1+5 总控与分类入口（永远只维持 6 个指令）
├── references/                    28 个垂直领域 25 行标准黑话与压测弹药库
├── dist/web-prompts/              给非工程师一贴即用的单文件网页 Prompt 版
├── docs/                          GitHub Pages 满版半脸展示站（零依赖、英/繁/简）
├── examples/                      可自行复现的前后对比完整实录
├── scripts/                       零依赖 Node >= 24 检核、打包与预览脚本
└── .github/                       CI 自动品管 ＋ 3 分钟免 Git 行业投稿表单
```

---

<a id="honest-limitations"></a>

## 诚实限制

- **属认知与术语引导层，非数学形式验证器。** OP Skills 能大幅拉高产出精度并消灭 AI Slop，但 Step 3 压测是由 AI 代理执行的审查；涉及金融硬算术、不可绕过审批或真实浏览器几何时，建议搭配 [A-Lang Ω](https://github.com/Lin830326/alang) 与 [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit)。
- **法务与合规模块属结构化辅助。** `org/legal.md` 与 `biz/esg.md` 协助快速抓出红灯风险与佐证缺口，正式签约与查证前仍应由执业律师或第三方查证机构复核。
- **28 个领域只是 v1 起点。** 建筑施工／机电监造、室内设计施工图、生技医疗、财税审计、冷链物流等仍期待各界老鸟共笔——欢迎花 3 分钟填写 [行业投稿表单](https://github.com/Lin830326/op-skills/issues/new/choose)。

---

<a id="ecosystem"></a>

## 关联生态

| 项目 | 定位 |
| --- | --- |
| **OP Skills (`/op`)** *(本项目)* | `1 + 5` 渐进式披露跨行业黑话、前端设计品味与压测技能包（28 垂直领域＋网页单文件版）。 |
| **[architect-skill](https://github.com/Lin830326/architect-skill)** | 经实测基准验证的资深工程师技能（`/architect`），支持 Execute-Before-Deliver 与 A-Lang Z3 卸载。 |
| **[ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit)** | 零依赖无头 Chromium 审计工具，自动验证 22 项 DOM 几何、遮挡与连点竞态红线。 |
| **[A-Lang Ω](https://github.com/Lin830326/alang)** | 形式化规则语言、Z3 验证引擎、Merkle 结晶记忆与零依赖多目标编译器。 |
| **[State-Loop](https://github.com/Lin830326/state-loop)** · **[Phycord](https://github.com/Lin830326/phycord)** | 运行期 AI 治理内核与零信任人类审批硬闸门 MCP 服务器。 |

---

## 延伸阅读

- **在线展示**：[全屏满版半脸对比展示站](https://lin830326.github.io/op-skills/)（EN / 繁體中文 / 简体中文）
- **文档与实录**：[CONTRIBUTING.md](../../CONTRIBUTING.md) · [examples/01-ot-mfg-before-after.md](../../examples/01-ot-mfg-before-after.md) · [网页单文件 Prompt](../../dist/web-prompts/)
- **免 Git 投稿**：[3 分钟贡献你的行业黑话](https://github.com/Lin830326/op-skills/issues/new/choose)
- **语种**：[English](../../README.md) · [繁體中文](README.zh-TW.md) · **简体中文**

<a id="license"></a>

## License

采用 [MIT License](../../LICENSE) 授权。`references/dev/ui.md` 内去 AI 味设计准则致谢并参考 Damir Sokolovsky (`@heydamir`) 之 [`unslop`](https://github.com/heydamir/unslop)（CC BY 4.0）。
