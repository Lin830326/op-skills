#!/usr/bin/env node
/**
 * OP Skills 模組品質自動檢查腳本（CI / PR Gate 用）
 *
 * 檢查項目：
 * 1. 所有 references/<category>/*.md 必須包含 Step 1 / Step 2 / Step 3 標準三段式結構
 * 2. 每個模組維持精簡（12–65 行），避免長篇廢話膨脹 Context
 * 3. Step 1 映射表至少 3 條「大白話 → 黑話 → Anti-Slop 禁止項」
 * 4. 所有 skills/op*.md 引用的 references 路徑必須真實存在，且無未被路由到的孤兒模組
 * 5. plugin.json 僅包含官方允許的頂層鍵值
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REFS_DIR = path.join(ROOT, 'references');
const SKILLS_DIR = path.join(ROOT, 'skills');

const ALLOWED_PLUGIN_KEYS = new Set([
  'name',
  'displayName',
  'version',
  'logo',
  'description',
  'author',
  'license',
  'homepage',
  'repository',
  'keywords',
  'suggestedPrompts',
  'skills',
  'agents',
  'rules',
  'hooks',
  'mcpServers'
]);

const errors = [];
const warnings = [];

/** 遞迴列出指定副檔名檔案 */
function walkMarkdown(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

// 1. 檢查所有垂直領域模組品質
const refFiles = walkMarkdown(REFS_DIR);
const allRefRelPaths = new Set();

for (const file of refFiles) {
  const rel = path.relative(REFS_DIR, file).replace(/\\/g, '/');
  allRefRelPaths.add(rel);

  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);

  if (lines.length < 12) {
    errors.push(`[${rel}] 內容過短（僅 ${lines.length} 行），請補齊三段式規範。`);
  }
  if (lines.length > 65) {
    warnings.push(`[${rel}] 超過建議長度（${lines.length} 行 > 65 行），建議維持精簡以節省 Agent Context。`);
  }

  for (const requiredHeading of ['## Step 1', '## Step 2', '## Step 3']) {
    if (!text.includes(requiredHeading)) {
      errors.push(`[${rel}] 缺少必要章節：${requiredHeading}`);
    }
  }

  // 計算映射表資料列數（同時相容英文與中文表頭）
  const tableRows = lines.filter(
    (l) =>
      l.startsWith('|') &&
      !l.includes('---') &&
      !l.includes('Plain Language Request') &&
      !l.includes('使用者大白話')
  );
  if (tableRows.length < 3) {
    errors.push(`[${rel}] Step 1 映射表至少需 3 條實戰對照（目前僅 ${tableRows.length} 條）。`);
  }
}

// 2. 檢查 skills/op/SKILL.md 與五大類路由完整性
const opRootText = fs.readFileSync(path.join(SKILLS_DIR, 'op', 'SKILL.md'), 'utf8');
const routedInRoot = new Set();
for (const match of opRootText.matchAll(/`([a-z]+\/[a-z0-9-]+\.md)`/g)) {
  const target = match[1];
  routedInRoot.add(target);
  if (!allRefRelPaths.has(target)) {
    errors.push(`[skills/op/SKILL.md] 路由指向不存在的檔案：references/${target}`);
  }
}

for (const rel of allRefRelPaths) {
  if (!routedInRoot.has(rel)) {
    errors.push(`[orphan] references/${rel} 尚未登錄於 skills/op/SKILL.md 總控路由中！`);
  }
}

// 3. 檢查各子分類 SKILL.md 的相對路徑有效性
for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'op') continue;
  const skillPath = path.join(SKILLS_DIR, entry.name, 'SKILL.md');
  if (!fs.existsSync(skillPath)) continue;
  const text = fs.readFileSync(skillPath, 'utf8');
  for (const match of text.matchAll(/\.\.\/\.\.\/references\/([a-z]+\/[a-z0-9-]+\.md)/g)) {
    const target = match[1];
    if (!allRefRelPaths.has(target)) {
      errors.push(`[skills/${entry.name}/SKILL.md] 引用了不存在的模組：references/${target}`);
    }
  }
}

// 4. 檢查 plugin.json 結構
const pluginPath = path.join(ROOT, 'plugin.json');
if (fs.existsSync(pluginPath)) {
  const plugin = JSON.parse(fs.readFileSync(pluginPath, 'utf8'));
  for (const key of Object.keys(plugin)) {
    if (!ALLOWED_PLUGIN_KEYS.has(key)) {
      errors.push(`[plugin.json] 包含未列於規範的頂層鍵值：${key}`);
    }
  }
}

// 輸出檢查報告
if (warnings.length > 0) {
  console.warn(`\n⚠️ 警告（${warnings.length} 項）：`);
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\n❌ 檢查未通過（${errors.length} 項錯誤）：`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`✅ OP Skills 品質檢查通過！共驗證 ${allRefRelPaths.size} 個垂直模組，全數符合三段式規範且路由零缺漏。`);
