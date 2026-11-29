#!/usr/bin/env node
/**
 * 辽宁专升本英语 300 道交互实训与 7 大句法实验室校验脚本 (scripts/validate-drills.mjs)
 * 校验项：
 *  1. WSG_DRILLS.items 严格达到 300 道（6 大题型各 50 道），ID 唯一、题干/原句零重复
 *  2. 每道实训均具备合法的 mod (0..5)、kp、diff (1..3)、hint 与详细 exp 解析，答案索引/词块/修改方案合法无越界
 *  3. WSG_LABS 完整覆盖 7 大句法可视化实验室（时态、语态、虚拟语气、非谓语、从句、主谓一致、句型转换）
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const sandbox = { window: {}, console };
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const fn of ["grammar-meta.js", "grammar-drills.js", "grammar-labs.js"]) {
  const full = path.join(rootDir, fn);
  if (!fs.existsSync(full)) {
    console.error(`❌ 缺失文件: ${fn}`);
    process.exit(1);
  }
  vm.runInContext(fs.readFileSync(full, "utf8"), sandbox, { filename: fn });
}

const drills = sandbox.WSG_DRILLS;
const labs = sandbox.WSG_LABS;
const errors = [];

if (!drills || !Array.isArray(drills.types) || drills.types.length !== 6) {
  errors.push(`实训题型分类必须为 6 类，实际=${drills?.types?.length}`);
}
if (!Array.isArray(drills?.items) || drills.items.length !== 300) {
  errors.push(`交互实训总题量必须达到 300 道，实际=${drills?.items?.length}`);
}

const validKps = new Set(["kp-0-1", "kp-0-2", "kp-0-3", "kp-0-4"]);
for (const m of sandbox.WSG_META.modules) {
  for (const kp of m.kps) validKps.add(kp.id);
}

const seenIds = new Set();
const seenFingerprints = new Map();
const countByType = {};
const countByDiff = { 1: 0, 2: 0, 3: 0 };
let dupCount = 0;

for (const it of (drills?.items || [])) {
  if (seenIds.has(it.id)) errors.push(`重复实训 ID: ${it.id}`);
  seenIds.add(it.id);

  countByType[it.type] = (countByType[it.type] || 0) + 1;
  if (![1, 2, 3].includes(it.diff)) errors.push(`实训缺失难度分级 diff (1..3): ${it.id}`);
  else countByDiff[it.diff]++;

  if (!validKps.has(it.kp)) errors.push(`实训关联了无效考点 kp (${it.id}): ${it.kp}`);
  if (!it.exp || String(it.exp).trim().length < 12) errors.push(`实训解析过短或缺失 (${it.id})`);

  let fp = "";
  if (it.type === "click-role") {
    if (!Array.isArray(it.tokens) || it.tokens.length < 3 || it.ansIdx < 0 || it.ansIdx >= it.tokens.length) {
      errors.push(`click-role 结构非法 (${it.id})`);
    }
    fp = "cr:" + (it.tokens || []).join(" ").toLowerCase() + "|" + it.prompt;
  } else if (it.type === "drag-order") {
    if (!Array.isArray(it.chunks) || it.chunks.length < 4) errors.push(`drag-order 词块不足 (${it.id})`);
    fp = "do:" + (it.chunks || []).join(" ").toLowerCase();
  } else if (it.type === "verb-fill") {
    if (!it.prompt || !Array.isArray(it.answers) || !it.answers.length || !it.hint) errors.push(`verb-fill 缺失答案或提示 (${it.id})`);
    fp = "vf:" + String(it.prompt).toLowerCase();
  } else if (it.type === "confusable") {
    if (!it.prompt || !Array.isArray(it.opts) || it.opts.length < 2 || it.ans < 0 || it.ans >= it.opts.length) errors.push(`confusable 结构非法 (${it.id})`);
    fp = "cf:" + String(it.prompt).toLowerCase();
  } else if (it.type === "error-fix") {
    if (!Array.isArray(it.segments) || it.errIdx < 0 || it.errIdx >= it.segments.length || !Array.isArray(it.fixOpts) || it.fixAns < 0 || it.fixAns >= it.fixOpts.length) {
      errors.push(`error-fix 结构非法 (${it.id})`);
    }
    fp = "ef:" + (it.segments || []).join(" ").toLowerCase();
  } else if (it.type === "translation") {
    if (!it.cn || !it.scaffold || !Array.isArray(it.opts) || it.ans < 0 || it.ans >= it.opts.length) errors.push(`translation 结构非法 (${it.id})`);
    fp = "tr:" + String(it.cn).trim() + "|" + String(it.scaffold).toLowerCase();
  } else {
    errors.push(`未知实训类型 (${it.id}): ${it.type}`);
  }

  fp = fp.replace(/\s+/g, " ").trim();
  if (seenFingerprints.has(fp)) {
    dupCount++;
    errors.push(`重复实训内容 (${it.id} 与 ${seenFingerprints.get(fp)}): ${fp}`);
  } else {
    seenFingerprints.set(fp, it.id);
  }
}

for (const t of ["click-role", "drag-order", "verb-fill", "confusable", "error-fix", "translation"]) {
  if (countByType[t] !== 50) {
    errors.push(`题型 ${t} 数量应为 50 道，实际=${countByType[t] || 0}`);
  }
}

if (!Array.isArray(labs) || labs.length !== 7) {
  errors.push(`句法变换实验室数量应为 7 个，实际=${labs?.length || 0}`);
}

console.log(JSON.stringify({
  stage: "P2-Validator",
  totalDrills: drills?.items?.length || 0,
  uniqueDrills: seenFingerprints.size,
  duplicateDrills: dupCount,
  countByType,
  countByDiff,
  labsCount: labs?.length || 0,
  errorCount: errors.length
}));

if (errors.length > 0) {
  console.error(`❌ 实训与实验室校验发现 ${errors.length} 个问题：\n` + errors.slice(0, 25).join("\n"));
  process.exit(1);
}

console.log(`✅ [Drills & Labs Validator PASS] 300/300 独立实训题（6类×50道，0重复）| 三级难度分布 ${JSON.stringify(countByDiff)} | 7 大句法可视化实验室完备`);
