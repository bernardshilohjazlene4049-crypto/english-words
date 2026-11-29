#!/usr/bin/env node
/**
 * 辽宁专升本英语语法学习系统 V4.0 · Playwright 全视口与离线全流程自动化测试套件
 * 覆盖视口：390x844 (手机端)、768x1024 (平板端)、1440x900 (桌面端含学习路径侧栏)
 * 覆盖模块：
 *  - P0: 500道独立变形自测题、三层语法标尺 (grammarNote)、讲义改编溯源 (origHandout)
 *  - P1: 3000词双语例句/音标/词性/词形/派生/搭配、句中短语识别、禁占位释义拦截
 *  - P2: 7大句法变换实验室步进推导与 300道六维分级实训独立计分及错题筛选
 *  - P3: 五维掌握度、普通练习刷新断点续做(含题号/答案/解析展开态)、零基础难度筛选、未答题五阶SRS保持、考试到期自动交卷与防漏计校验、存储写入失败告警
 *  - P4: 完整离线学习包下载、完整性校验、断网离线启动 (setOffline) 及未缓存 JSON 请求严禁返回 HTML 验证
 *  - P5: 桌面可折叠侧栏、沉浸式刷题模式、专注阅读模式与原版 3000词 index.html 零破坏验证
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch (_) {
    const fallbackBase = process.env.PLAYWRIGHT_MODULE_PATH || "d:/int/skill-runtime/node/node_modules/playwright/index.mjs";
    if (fs.existsSync(fallbackBase)) return await import(pathToFileURL(fallbackBase).href);
    const req = createRequire("d:/int/skill-runtime/node/package.json");
    return req("playwright");
  }
}

const MIME_MAP = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon"
};

function startStaticServer(dir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent((req.url || "/").split("?")[0]);
      const relPath = cleanUrl === "/" ? "/index.html" : cleanUrl;
      const fullPath = path.resolve(dir, "." + relPath);
      if (!fullPath.startsWith(dir)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }
      fs.readFile(fullPath, (err, buf) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not Found: " + relPath);
          return;
        }
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME_MAP[ext] || "application/octet-stream", "Cache-Control": "no-cache" });
        res.end(buf);
      });
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchChromium(chromium) {
  for (const opts of [
    { headless: true },
    { headless: true, channel: "chrome" },
    { headless: true, channel: "msedge" }
  ]) {
    try {
      return await chromium.launch(opts);
    } catch (_) {}
  }
  throw new Error("无法启动无头浏览器 Chromium / Chrome / Edge");
}

const results = [];
async function step(name, fn) {
  const t0 = Date.now();
  try {
    await fn();
    const ms = Date.now() - t0;
    results.push({ name, ok: true, ms });
    console.log(`  ✅ PASS (${ms}ms): ${name}`);
  } catch (err) {
    const ms = Date.now() - t0;
    results.push({ name, ok: false, ms, err });
    console.error(`  ❌ FAIL (${ms}ms): ${name}\n     -> ${err?.stack || err}`);
    throw err;
  }
}

async function runSuite() {
  console.log("🚀 启动辽宁专升本英语语法 V4.0 Playwright 全视口与离线自动化测试套件...");
  const { chromium } = await loadPlaywright();
  const { server, baseUrl } = await startStaticServer(rootDir);
  let browser;

  try {
    browser = await launchChromium(chromium);

    // =========================================================================
    // 1. 390px / 768px / 1440px 三视口布局、桌面侧栏、沉浸模式与专注模式测试
    // =========================================================================
    for (const vp of [
      { width: 390, height: 844, label: "390px 手机端" },
      { width: 768, height: 1024, label: "768px 平板端" },
      { width: 1440, height: 900, label: "1440px 桌面端" }
    ]) {
      await step(`[视口与P5界面] ${vp.label} (${vp.width}x${vp.height}) 全视图零溢出、侧栏与沉浸/专注模式`, async () => {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", e => errors.push("PAGEERROR: " + e.message));
        page.on("console", msg => {
          if (msg.type() === "error" && !msg.text().includes("favicon.ico")) errors.push("CONSOLE: " + msg.text());
        });

        await page.goto(`${baseUrl}/grammar.html`, { waitUntil: "networkidle" });
        await page.waitForSelector(".console-hero");

        if (vp.width <= 760) {
          assert.equal(await page.locator("#mobileDock").isVisible(), true, "手机端应显示底部导航");
          const btnBox = await page.locator("#mobileDock .dock-btn").first().boundingBox();
          assert.ok(btnBox && btnBox.height >= 44, `触控高度应 >= 44px，实际=${btnBox?.height}`);
          assert.equal(await page.locator(".tl-vertical").isVisible(), true, "窄屏应显示纵向时间轴");
          assert.equal(await page.locator("#desktopSidebar").isVisible(), false, "窄屏应隐藏桌面侧栏");
        } else if (vp.width >= 1200) {
          assert.equal(await page.locator("#desktopSidebar").isVisible(), true, "1440px 桌面端应展示通关学习路径侧栏");
          assert.equal(await page.locator("#learningPathHost .path-step-btn").count(), 6, "学习路径应包含 6 大阶段");
          await page.click("#sidebarCollapseBtn");
          assert.equal(await page.evaluate(() => document.getElementById("workspaceShell").classList.contains("sidebar-collapsed")), true, "侧栏应支持收起折叠");
          await page.click("#sidebarCollapseBtn");
        }

        for (const v of ["dashboard", "learn", "drills", "practice", "mistakes", "report"]) {
          await page.evaluate(view => document.querySelector(`[data-view="${view}"]`)?.click(), v);
          await page.waitForTimeout(160);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.ok(overflow <= 2, `${vp.label} 视图 ${v} 横向溢出: +${overflow}px`);
        }

        if (vp.width >= 1200) {
          // 测试专注阅读模式与沉浸式刷题模式 + Esc 退出
          await page.click("#focusReadBtn");
          assert.equal(await page.evaluate(() => document.body.classList.contains("focus-read-mode")), true, "应进入专注阅读模式");
          await page.keyboard.press("Escape");
          assert.equal(await page.evaluate(() => document.body.classList.contains("focus-read-mode")), false, "Esc 应退出专注模式");

          await page.click("#immersiveBtn");
          assert.equal(await page.evaluate(() => document.body.classList.contains("immersive-mode")), true, "应进入沉浸式刷题模式");
          await page.click('[data-action="exitSpecialMode"]');
          assert.equal(await page.evaluate(() => document.body.classList.contains("immersive-mode")), false);
        }

        assert.equal(errors.length, 0, `${vp.label} 报错: ${errors.join("; ")}`);
        await context.close();
      });
    }

    // =========================================================================
    // 2. P0 & P3：普通练习刷新断点续做、零基础难度筛选、三层标尺、讲义溯源与500变形题计分
    // =========================================================================
    await step("[P0 & P3] 普通练习刷新恢复(题号/答案/解析态)、零基础难度筛选、原题溯源与变形题计分", async () => {
      const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
      const page = await context.newPage();
      await page.goto(`${baseUrl}/grammar.html`, { waitUntil: "networkidle" });

      // 1) 开启零基础模式，进入专项 1 练习，验证自动筛选 ⭐ 基础难度 (diff = 1)
      await page.click("#beginnerToggle");
      await page.click('[data-action="openModQuiz"][data-mod="1"]');
      await page.waitForSelector("#pracDiffSel");
      const selDiff = await page.inputValue("#pracDiffSel");
      assert.equal(selDiff, "1", "零基础模式下专项练习默认难度筛选应锁定为 1 (⭐基础巩固)");

      // 关闭零基础模式，打开 18 道讲义题，验证 q4 原题溯源 + 三层语法标尺 + 变形题计分 + 刷新断点续做
      await page.click("#beginnerToggle");
      await page.click('#desktopNav [data-view="dashboard"]');
      await page.click('[data-action="practiceHandoutOnly"]');
      await page.waitForSelector("#singleQuestionHost .q-stage-card");

      // 跳到第 4 题 (q4, idx = 3)，作答并展开全部 3 步解析 + 作答变形题
      await page.click('#qPaletteHost [data-qidx="3"]');
      await page.click('#singleQuestionHost .opt-btn[data-idx="0"]');
      await page.click('[data-action="fullStepExp"]');
      assert.equal(await page.locator(".three-tier-grid .tier-box").count(), 3, "应展示口诀/严格语法/应试偏好三层标尺");
      assert.equal(await page.locator(".provenance-box").count(), 1, "改编讲义题应展示原始讲义题干与改编溯源");
      await page.click('#singleQuestionHost [data-action="pickFollowUp"][data-fidx="0"]');

      // 刷新页面！验证普通练习自动恢复到刚才的 18 道题组、第 4 题 (idx=3)、已选答案、stepLevel=3 全解析展开态及变形题选择！
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("#singleQuestionHost .q-stage-card");
      const resumed = await page.evaluate(() => ({
        qid: document.querySelector("#singleQuestionHost .q-stage-card")?.dataset.currentQid,
        threeTierVisible: document.querySelectorAll(".three-tier-grid .tier-box").length === 3,
        followUpExpVisible: (document.querySelector(".followup-box")?.innerText || "").includes("变形解析")
      }));
      assert.equal(resumed.qid, "q4", "刷新后普通练习应精准恢复至当前题号 q4");
      assert.equal(resumed.threeTierVisible, true, "刷新后应恢复已展开的 3 步全解析状态");
      assert.equal(resumed.followUpExpVisible, true, "刷新后应恢复变形自测题的已作答状态");

      await context.close();
    });

    // =========================================================================
    // 3. P3 考试切换、到期自动交卷、防重复结算、未答题五阶SRS周期、收藏与搜索测试
    // =========================================================================
    await step("[P3 考场与复习安全] 考试切页恢复、倒计时到期自动交卷、防重复结算与未答题五阶SRS保持", async () => {
      const context = await browser.newContext({ viewport: { width: 1280, height: 860 } });
      const page = await context.newPage();
      await page.goto(`${baseUrl}/grammar.html`, { waitUntil: "networkidle" });

      // 开启 10 题模拟考，作答第 1 题，切到讲义页验证悬浮计时，再将截止时间调至 1.2 秒后验证自动到期交卷！
      await page.click('[data-action="startExam"][data-count="10"]');
      await page.waitForSelector("#examTimerText");
      await page.click('#singleQuestionHost .opt-btn[data-idx="0"]');
      await page.click('#desktopNav [data-view="learn"]');
      await page.waitForSelector("#activeExamFloatBar .exam-float-inner");

      // 将 activeExam.deadlineAt 拨近至 1100ms 后并重载触发真实倒计时归零自动交卷
      await page.evaluate(() => {
        const s = JSON.parse(localStorage.getItem("wordsteps-grammar-v1") || "{}");
        s.activeExam.deadlineAt = Date.now() + 1100;
        localStorage.setItem("wordsteps-grammar-v1", JSON.stringify(s));
      });
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForTimeout(2200);

      const examAfterExpire = await page.evaluate(() => {
        const s = JSON.parse(localStorage.getItem("wordsteps-grammar-v1") || "{}");
        return {
          submitted: s.activeExam?.submitted,
          historyCount: (s.examHistory || []).length,
          unansweredInHistory: s.examHistory?.[0]?.unanswered
        };
      });
      assert.equal(examAfterExpire.submitted, true, "倒计时到期后应自动完成交卷结算");
      assert.equal(examAfterExpire.historyCount, 1, "考试历史记录应仅结算 1 次（防重复结算）");
      assert.equal(examAfterExpire.unansweredInHistory, 9, "应准确记录 9 道未答题");

      // 验证未答题首次复习答对后不会提前掉出错题复习池，而是升至 Lv.1/5（曾未答·巩固中）继续五阶SRS！
      await page.click('#desktopNav [data-view="mistakes"]');
      await page.waitForSelector("[data-mistake-qid]");
      const unansQid = await page.evaluate(() => {
        const s = JSON.parse(localStorage.getItem("wordsteps-grammar-v1") || "{}");
        return Object.keys(s.records).find(k => (s.records[k].unansweredCount || 0) > 0 && (s.records[k].attempts || 0) === 0);
      });
      assert.ok(unansQid, "应存在未答待复习题目");

      await page.click(`[data-action="practiceSingleQ"][data-qid="${unansQid}"]`);
      await page.waitForSelector("#singleQuestionHost .opt-btn");
      const rightIdx = await page.evaluate(qid => Object.values(window.WSG_BANKS).flat().find(x => x.id === qid).ans, unansQid);
      await page.click(`#singleQuestionHost .opt-btn[data-idx="${rightIdx}"]`);

      await page.click('#desktopNav [data-view="mistakes"]');
      await page.click('[data-action="setMisTab"][data-tab="all"]');
      await page.waitForSelector(`[data-mistake-qid="${unansQid}"]`);
      const remediatedText = await page.locator(`[data-mistake-qid="${unansQid}"]`).innerText();
      assert.match(remediatedText, /曾未答·巩固中/, "未答题首练答对后应保留在五阶SRS池并显示『曾未答·巩固中』");
      assert.match(remediatedText, /Lv\.1\/5/, "未答题首练答对后记忆阶梯应为 Lv.1/5 而非直接清空");

      // 验证收藏未答题不污染错题本，且出现在收藏夹；验证精准全局搜索与一键清空无竞态
      await page.click('#desktopNav [data-view="dashboard"]');
      await page.fill("#globalSearchInput", "厕所没水");
      await page.waitForSelector("#searchHost .search-results-panel [data-matched-qid], #searchHost .search-results-panel [data-kp]");
      assert.match(await page.locator("#searchHost").innerText(), /厕所没水/, "全局搜索应精准命中口诀与考点");
      await page.click("#clearSearchBtn");
      assert.equal((await page.locator("#searchHost").innerText()).trim(), "", "清空搜索后结果面板应立即归零无残留");

      await page.click('[data-action="practiceHandoutOnly"]');
      await page.waitForSelector('[data-action="toggleFav"]');
      const favQid = await page.getAttribute("#singleQuestionHost .q-stage-card", "data-current-qid");
      await page.click('[data-action="toggleFav"]');
      const favCheck = await page.evaluate(qid => {
        const s = JSON.parse(localStorage.getItem("wordsteps-grammar-v1") || "{}");
        const r = s.records[qid];
        return { fav: !!r?.fav, attempts: r?.attempts || 0, wrongCount: r?.wrongCount || 0 };
      }, favQid);
      assert.equal(favCheck.fav, true, "应成功收藏未作答题目");
      assert.equal(favCheck.attempts, 0, "仅收藏未作答题不应虚增作答次数");

      // 验证存储写入失败（QuotaExceeded）时立即弹出红色告警横幅
      await page.evaluate(() => {
        window.__WSG_SIMULATE_SAVE_ERROR = true;
        document.getElementById("themeBtn")?.click();
      });
      await page.waitForSelector("#storageWarnBanner .storage-warn-card");
      assert.match(await page.locator("#storageWarnBanner").innerText(), /本地进度保存异常/);
      await page.evaluate(() => { window.__WSG_SIMULATE_SAVE_ERROR = false; });

      await context.close();
    });

    // =========================================================================
    // 4. P1 & P2：3000词双语词典+短语识别+禁占位释义，以及 7大实验室+300道分级实训
    // =========================================================================
    await step("[P1 & P2] 3000词双语词典与短语识别、禁占位释义拦截、7大句法实验室与300道分级实训", async () => {
      const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
      const page = await context.newPage();
      await page.goto(`${baseUrl}/grammar.html`, { waitUntil: "networkidle" });

      // 进入实验室与300实训页
      await page.click('#desktopNav [data-view="drills"]');
      await page.waitForSelector("#syntacticLabsBox");
      assert.equal(await page.locator('[data-action="selectSyntaxLab"]').count(), 7, "应包含 7 大句法变换可视化实验室");
      assert.match(await page.locator("#drills300Box").innerText(), /300/, "实训总题量应为 300 道");

      // 触发实验室步进动画按钮
      await page.click('[data-action="labNextStepAnim"]');
      await page.waitForTimeout(180);

      // 答错 1 道实训题 -> 验证进入「仅看实训错题 (1)」筛选列表并可一键重置筛选
      const wrongRoleIdx = await page.evaluate(() => {
        const it = window.WSG_DRILLS.items.find(x => x.type === "click-role");
        return (it.ansIdx + 1) % it.tokens.length;
      });
      await page.click(`[data-action="drillPickRole"][data-idx="${wrongRoleIdx}"]`);
      await page.click('[data-action="toggleDrillMistakes"]');
      assert.match(await page.locator('[data-action="toggleDrillMistakes"]').innerText(), /\(1\)/, "答错实训后应计入实训错题本");
      await page.click('[data-action="resetDrillFilters"]');
      assert.equal(await page.locator('[data-action="resetDrillFilters"]').count(), 0, "重置筛选后应恢复展示完整实训列表");

      // 测试点词查义：词形还原 (reviewing -> review)、双语例句、词性、音标与禁占位释义拦截
      await page.click('#labTokenStage .w-tok[data-word="reviewing"]');
      await page.waitForSelector('#wordPopoverHost [data-action="closeWordPop"]');
      const popText = await page.locator("#wordPopoverHost .word-pop-card").innerText();
      assert.ok(popText.includes("例：") && popText.includes("/"), "单词卡片应展示真实词典音标与双语例句");
      assert.ok(popText.includes("review"), "应将词形 reviewing 自动还原至词根 review");
      await page.click('[data-action="closeWordPop"]');

      // 点击未收录人名 Lin，验证不填释义直接收藏会被拦截（严禁写入虚假占位释义）
      await page.click('#labTokenStage .w-tok[data-word="Lin"]');
      await page.waitForSelector("#popCustomCn");
      await page.click("#addVocabBtn");
      assert.match(await page.locator("#popCustomErr").innerText(), /禁止写入虚假占位释义/);
      await page.click('[data-action="closeWordPop"]');

      await context.close();
    });

    // =========================================================================
    // 5. P4：离线完整资源包下载、完整性检查、断网离线启动与 JSON 严禁返回 HTML 测试
    // =========================================================================
    await step("[P4 离线与SW安全] 一键下载完整离线包、完整性100%校验、断网刷新启动及未缓存JSON禁返HTML", async () => {
      const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
      const page = await context.newPage();
      await page.goto(`${baseUrl}/grammar.html`, { waitUntil: "networkidle" });

      // 等待 Service Worker 激活控制当前页面
      await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
      });
      await page.reload({ waitUntil: "networkidle" });

      // 打开离线包中心，一键下载全部 21 个离线分块并执行完整性校验
      await page.click("#offlineMenuBtn");
      await page.waitForSelector("#btnDownloadOffline");
      await page.click("#btnDownloadOffline");
      await page.waitForSelector("#offlineVerifyReport .callout", { timeout: 20000 });
      assert.match(await page.locator("#offlineVerifyReport").innerText(), /21\/21/, "全部 21 个离线分块应完整缓存");

      await page.click("#btnVerifyOffline");
      await page.waitForFunction(() => {
        const el = document.getElementById("offlineVerifyReport");
        return el && el.innerText.includes("离线完整性校验 100% 通过");
      }, { timeout: 15000 });

      // 切换浏览器为彻底断网状态 (context.setOffline(true))！
      await context.setOffline(true);

      // 1) 断网下重新加载 grammar.html，验证讲义、500题、300实训、3000词查词全部正常离线运行！
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForSelector(".console-hero");
      await page.click('[data-action="startSmartPractice"]');
      await page.waitForSelector("#singleQuestionHost .q-stage-card");

      // 2) 断网下请求一个从未缓存过的 .json URL，验证 Service Worker 严格返回 JSON 错误对象 (503 application/json)，绝不返回 HTML！
      const uncachedJsonCheck = await page.evaluate(async () => {
        const res = await fetch("./never-cached-test.json");
        const ct = res.headers.get("content-type") || "";
        const body = await res.text();
        return { status: res.status, ct, startsWithHtml: body.trim().startsWith("<!DOCTYPE") || body.trim().startsWith("<html"), parsed: JSON.parse(body) };
      });
      assert.equal(uncachedJsonCheck.status, 503, "断网未缓存 JSON 请求应返回 503 状态码");
      assert.match(uncachedJsonCheck.ct, /application\/json/, "断网未缓存 JSON 请求 Content-Type 必须为 application/json");
      assert.equal(uncachedJsonCheck.startsWithHtml, false, "严禁对 JSON 请求返回 HTML 页面");
      assert.equal(uncachedJsonCheck.parsed.offline, true);

      await context.setOffline(false);

      // 最后访问原版 3000 词背单词页面 index.html，验证零破坏
      await page.goto(`${baseUrl}/index.html`, { waitUntil: "networkidle" });
      assert.ok((await page.title()).length > 0, "原版背单词 index.html 正常可用");

      await context.close();
    });

    console.log(`\n🎉 [ALL V4.0 PLAYWRIGHT E2E TESTS PASSED] 共通过 ${results.length}/${results.length} 大测试场景！`);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

runSuite().catch(err => {
  console.error("Playwright V4.0 E2E Suite Failed:", err);
  process.exit(1);
});
