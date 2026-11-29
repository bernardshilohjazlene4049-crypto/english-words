#!/usr/bin/env node
/**
 * 辽宁专升本 3000 核心词库与短语词典完整性校验脚本 (scripts/validate-vocab-dict.mjs)
 * 校验项：
 *  1. 完整保留全部 3000 个考纲词条及原始稳定 ID（w1..w3000），0 丢失、0 重复 ID
 *  2. 3000/3000 词条均具备音标 (ipa)、词性 (pos)、真实中文释义 (cn)、双语例句 (ex + tr)、固定搭配 (colloc)，以及词形变化 (forms)、派生词 (deriv)、语法标签 (gTags) 字段
 *  3. 严禁使用占位释义（如“语法练习积累生词”、“待补充”、“暂无释义”）或低质机械模板句冒充词典内容
 *  4. 校验多词短语库 WS_VOCAB_PHRASES 与语法题拓展词表 WS_GRAMMAR_SUPP_DICT 的结构完整性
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

const dictPath = path.join(rootDir, "vocab-dict.js");
if (!fs.existsSync(dictPath)) {
  console.error("❌ 缺失词典文件 vocab-dict.js");
  process.exit(1);
}
vm.runInContext(fs.readFileSync(dictPath, "utf8"), sandbox, { filename: "vocab-dict.js" });

const list = sandbox.WS_VOCAB_LIST;
const phrases = sandbox.WS_VOCAB_PHRASES || [];
const supp = sandbox.WS_GRAMMAR_SUPP_DICT || {};

if (!Array.isArray(list) || list.length !== 3000) {
  console.error(`❌ 考纲词条数量异常：期望 3000 条，实际 ${list?.length}`);
  process.exit(1);
}

const PLACEHOLDER_RE = /(语法练习积累生词|暂无释义|待补充|未知词义|占位释义|placeholder|TODO)/i;
const BANNED_TEMPLATE_RE = /^(This is a |I see a |I have a word |The word is )/i;

const seenIds = new Set();
const seenExamples = new Set();
let missingEx = 0, missingTr = 0, missingIpa = 0, missingPos = 0, missingColloc = 0, rawEspeakR = 0;
let withForms = 0, withDeriv = 0, withGTags = 0, dupEx = 0;
const errors = [];

for (let i = 0; i < list.length; i++) {
  const item = list[i];
  const expectedId = "w" + (i + 1);
  if (item.id !== expectedId) {
    errors.push(`第 ${i + 1} 项稳定 ID 被改动：期望 ${expectedId}，实际 ${item.id}`);
  }
  if (seenIds.has(item.id)) errors.push(`重复词条 ID: ${item.id}`);
  seenIds.add(item.id);

  if (!item.w || !item.cn || PLACEHOLDER_RE.test(item.cn)) {
    errors.push(`词条释义缺失或含占位词 (${item.id} ${item.w}): ${item.cn}`);
  }
  if (!item.ipa || !String(item.ipa).trim()) {
    missingIpa++;
    errors.push(`缺失音标 (${item.id} ${item.w})`);
  } else if (String(item.ipa).includes("ɹ")) {
    rawEspeakR++;
    errors.push(`音标含未校对的原始 eSpeak 符号 ɹ (${item.id} ${item.w}): ${item.ipa}`);
  }
  if (!item.pos || !String(item.pos).trim()) {
    missingPos++;
    errors.push(`缺失词性 pos (${item.id} ${item.w})`);
  }
  if (!item.ex || !String(item.ex).trim() || BANNED_TEMPLATE_RE.test(item.ex.trim())) {
    missingEx++;
    errors.push(`缺失英文例句或命中禁用模板 (${item.id} ${item.w}): ${item.ex}`);
  } else {
    const normEx = item.ex.trim().toLowerCase();
    if (seenExamples.has(normEx)) {
      dupEx++;
      errors.push(`重复英文例句 (${item.id} ${item.w}): ${item.ex}`);
    }
    seenExamples.add(normEx);
  }
  if (!item.tr || !String(item.tr).trim() || PLACEHOLDER_RE.test(item.tr)) {
    missingTr++;
    errors.push(`缺失中文例句翻译 (${item.id} ${item.w})`);
  }
  if (!Array.isArray(item.colloc) || item.colloc.length === 0) {
    missingColloc++;
    errors.push(`缺失固定搭配 colloc (${item.id} ${item.w})`);
  }
  if (!Array.isArray(item.forms)) errors.push(`forms 字段必须为数组 (${item.id})`);
  else if (item.forms.length > 0) withForms++;

  if (!Array.isArray(item.deriv)) errors.push(`deriv 字段必须为数组 (${item.id})`);
  else if (item.deriv.length > 0) withDeriv++;

  if (!Array.isArray(item.gTags)) errors.push(`gTags 字段必须为数组 (${item.id})`);
  else if (item.gTags.length > 0) withGTags++;
}

if (!Array.isArray(phrases) || phrases.length < 80) {
  errors.push(`短语识别库 WS_VOCAB_PHRASES 数量不足：实际 ${phrases?.length || 0} 条（期望 >= 80 条）`);
} else {
  for (const p of phrases) {
    if (!p.phrase || !p.cn || !p.ex || !p.tr || PLACEHOLDER_RE.test(p.cn)) {
      errors.push(`短语词条不完整: ${JSON.stringify(p)}`);
    }
  }
}

const suppEntries = Object.entries(supp);
for (const [k, v] of suppEntries) {
  if (!v.cn || !v.pos || !v.ipa || !v.ex || !v.tr || PLACEHOLDER_RE.test(v.cn)) {
    errors.push(`拓展学术/语法词条不完整 (${k})`);
  }
}

console.log(JSON.stringify({
  stage: "P1-Validator",
  totalWords: list.length,
  stableIdsVerified: seenIds.size,
  missingEx,
  missingTr,
  missingIpa,
  missingPos,
  missingColloc,
  duplicateExamples: dupEx,
  wordsWithForms: withForms,
  wordsWithDerivatives: withDeriv,
  wordsWithGrammarTags: withGTags,
  phraseEntries: phrases.length,
  supplementalGrammarWords: suppEntries.length,
  errorCount: errors.length
}));

if (errors.length > 0) {
  console.error(`❌ 词库校验发现 ${errors.length} 个问题：\n` + errors.slice(0, 25).join("\n"));
  process.exit(1);
}

console.log(`✅ [Vocab Dict Validator PASS] 3000/3000 稳定ID | 3000 双语独立例句 (0缺失/0重复) | 3000 校对音标与词性搭配 | ${phrases.length} 条高频短语 | ${suppEntries.length} 个题库拓展词`);
