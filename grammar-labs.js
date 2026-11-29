// 辽宁专升本英语语法 V4.0 · 七大句法变换与可视化推导实验室 (grammar-labs.js)
// 包含：时态演化、主动被动语态重排、虚拟退时态与倒装、从句压缩非谓语、三大从句合成与语序还原、主谓一致天平、句型转换（倒装/强调）
window.WSG_LABS = [
  {
    id: "lab-tense",
    name: "1. 时态体貌演化实验室",
    short: "时态实验室",
    kp: "kp-1-1",
    summary: "拖动或切换时间锚点，实时观察谓语动词如何随“时间坐标 + 体貌（进行/完成）”发生屈折变形。",
    svgMode: "timeline-span",
    cases: [
      {
        title: "同一动作在 5 大高频时态间的坐标迁移",
        steps: [
          {
            stage: "一般现在时（经常性/客观规律）",
            span: [48, 52], anchorX: 50, color: "#059669",
            tokens: [
              { k: "s", t: "Lin", role: "主语(三单)" },
              { k: "v", t: "reviews", role: "谓语(do→does)", hi: true },
              { k: "o", t: "fifty words", role: "宾语" },
              { k: "adv", t: "every morning.", role: "频率时间词", sig: true }
            ],
            formula: "主语(三单) + V-s/es",
            note: "every morning 表周期性习惯，主语 Lin 为第三人称单数，动词加 -s。"
          },
          {
            stage: "现在进行时（说话此刻正在持续）",
            span: [46, 54], anchorX: 50, color: "#0284c7",
            tokens: [
              { k: "sig0", t: "Look!", role: "情境信号", sig: true },
              { k: "s", t: "Lin", role: "主语" },
              { k: "v", t: "is reviewing", role: "be + doing", hi: true },
              { k: "o", t: "fifty words", role: "宾语" },
              { k: "adv", t: "right now.", role: "当前时刻", sig: true }
            ],
            formula: "am / is / are + V-ing",
            note: "Look! 与 right now 锁定说话瞬间动作正在进行，谓语展开为助动词 is + 现在分词 reviewing。"
          },
          {
            stage: "现在完成时（过去延续至今/影响现在）",
            span: [24, 50], anchorX: 50, color: "#10b981",
            tokens: [
              { k: "s", t: "Lin", role: "主语" },
              { k: "v", t: "has reviewed", role: "have/has + done", hi: true },
              { k: "o", t: "300 words", role: "量化成果" },
              { k: "adv", t: "since Monday.", role: "起点→现在", sig: true }
            ],
            formula: "have / has + 过去分词 done",
            note: "since + 过去起点连接“过去→现在”时间跨度，谓语升级为现在完成时 has reviewed。"
          },
          {
            stage: "过去完成时（过去的过去：by + 过去时间）",
            span: [10, 28], anchorX: 28, color: "#6366f1",
            tokens: [
              { k: "adv", t: "By 9 p.m. last night,", role: "过去截止点", sig: true },
              { k: "s", t: "Lin", role: "主语" },
              { k: "v", t: "had reviewed", role: "had + done", hi: true },
              { k: "o", t: "all five chapters.", role: "宾语" }
            ],
            formula: "had + 过去分词 done",
            note: "以昨晚 9 点（过去）为基准再往前推，构成“过去的过去”，必须用 had reviewed。"
          },
          {
            stage: "将来完成时（by + 将来时间截止完成）",
            span: [50, 86], anchorX: 86, color: "#7c3aed",
            tokens: [
              { k: "adv", t: "By next June,", role: "将来截止点", sig: true },
              { k: "s", t: "Lin", role: "主语" },
              { k: "v", t: "will have reviewed", role: "will have + done", hi: true },
              { k: "o", t: "3,000 exam words.", role: "宾语" }
            ],
            formula: "will have + 过去分词 done",
            note: "By + 将来时间点（明年六月前），锁定将来某刻前已完成的累积动作 will have reviewed。"
          }
        ]
      },
      {
        title: "非延续（瞬间）动词配 for + 时段的合法化改造",
        steps: [
          {
            stage: "过去时点（瞬间动词可直接用过去式）",
            span: [26, 28], anchorX: 27, color: "#0284c7",
            tokens: [
              { k: "s", t: "My brother", role: "主语" },
              { k: "v", t: "joined", role: "瞬间动词过去式", hi: true },
              { k: "o", t: "the army", role: "宾语" },
              { k: "adv", t: "three years ago.", role: "过去时点", sig: true }
            ],
            formula: "瞬间动词 + 时间段 + ago（合法）",
            note: "join（参军）是瞬间完成的终止性动作，配 three years ago（过去某一点）完全正确。"
          },
          {
            stage: "❌ 典型病句陷阱（瞬间完成体 + for 时段冲突）",
            span: [27, 50], anchorX: 50, color: "#e11d48",
            tokens: [
              { k: "s", t: "My brother", role: "主语" },
              { k: "v", t: "✗ has joined", role: "瞬间动词冲突!", bad: true },
              { k: "o", t: "the army", role: "宾语" },
              { k: "adv", t: "for three years.", role: "持续时段", sig: true }
            ],
            formula: "✗ 肯定句中瞬间动词不可直接配 for + 时间段",
            note: "“参军”这一动作只发生一瞬间，无法“连续参军三年”，肯定句中与 for three years 语义冲突！"
          },
          {
            stage: "✓ 转化为延续性系表状态（考场标准解）",
            span: [27, 50], anchorX: 50, color: "#059669",
            tokens: [
              { k: "s", t: "My brother", role: "主语" },
              { k: "v", t: "has been in", role: "延续性状态!", hi: true },
              { k: "o", t: "the army", role: "场所/组织" },
              { k: "adv", t: "for three years.", role: "持续时段", sig: true }
            ],
            formula: "join → be in / be a member of + for 时段",
            note: "将瞬间动作 join 转化为延续状态 be in the army（服役状态可持续三年），完美匹配现在完成时！"
          }
        ]
      }
    ]
  },
  {
    id: "lab-voice",
    name: "2. 主动⇄被动语态重排实验室",
    short: "语态实验室",
    kp: "kp-1-4",
    summary: "可视化演示施事主语与受事宾语的交叉换位、“be + 过去分词”裂变过程，以及不及物/中动句的防错拦截。",
    svgMode: "voice-swap",
    cases: [
      {
        title: "及物动词标准被动转换（主宾交叉移位 + 时态承接）",
        steps: [
          {
            stage: "原句（主动语态 S + V + O）",
            swapActive: false,
            tokens: [
              { k: "agent", t: "Local engineers", role: "施事主语 S" },
              { k: "verb", t: "designed", role: "一般过去时谓语 V", hi: true },
              { k: "patient", t: "this sea-crossing bridge", role: "受事宾语 O", sig: true },
              { k: "time", t: "in 2022.", role: "时间状语" }
            ],
            formula: "S(施事) + V(过去式) + O(受事)",
            note: "主动句中 Local engineers 发出动作，this sea-crossing bridge 承受动作，动词为过去式 designed。"
          },
          {
            stage: "转换后（被动语态 O → 新主语 + was/were done + by S）",
            swapActive: true,
            tokens: [
              { k: "patient", t: "This sea-crossing bridge", role: "受事升为主语 S'", sig: true },
              { k: "verb", t: "was designed", role: "be承接过去时 + done", hi: true },
              { k: "by", t: "by", role: "引出施事介词" },
              { k: "agent", t: "local engineers", role: "原主语降为介宾" },
              { k: "time", t: "in 2022.", role: "时间状语" }
            ],
            formula: "新主语(单数) + was(承接过去时) + designed(过去分词) + by 施事者",
            note: "受事宾语前移作主语（单数），助动词 be 承接原句过去时变为 was，实义动词变为过去分词 designed。"
          }
        ]
      },
      {
        title: "使役动词 make 被动转换必须“还原 to”",
        steps: [
          {
            stage: "主动语态：make sb. do sth.（省略 to 的裸不定式）",
            swapActive: false,
            tokens: [
              { k: "agent", t: "The strict coach", role: "主语 S" },
              { k: "verb", t: "made", role: "使役动词", hi: true },
              { k: "patient", t: "the players", role: "宾语 O", sig: true },
              { k: "comp", t: "repeat the drill.", role: "裸不定式宾补(省to)", hi: true }
            ],
            formula: "make + sb. + do（主动省 to）",
            note: "主动结构中使役动词 make/let/have 后接省略 to 的裸不定式作宾语补足语。"
          },
          {
            stage: "被动语态：sb. be made to do sth.（强制还原 to!）",
            swapActive: true,
            tokens: [
              { k: "patient", t: "The players", role: "新主语(复数)", sig: true },
              { k: "verb", t: "were made", role: "被动谓语", hi: true },
              { k: "comp", t: "to repeat the drill", role: "主补(必须带to!)", hi: true },
              { k: "agent", t: "by the strict coach.", role: "by 短语" }
            ],
            formula: "be made + to do（被动必还原 to）",
            note: "一旦变为被动语态，原来的裸不定式 repeat 必须补回不定式符号 to，变为 to repeat！"
          }
        ]
      },
      {
        title: "防坑拦截：不及物短语 break out / happen 严禁变被动",
        steps: [
          {
            stage: "✓ 唯一合法形式（不及物动词主动结构）",
            swapActive: false,
            tokens: [
              { k: "s", t: "A heated debate", role: "主语" },
              { k: "v", t: "broke out", role: "不及物短语(无宾语)", hi: true },
              { k: "loc", t: "during the seminar.", role: "状语" }
            ],
            formula: "break out / happen / occur / take place / belong to → 100% 主动",
            note: "break out（爆发）是不及物动词短语，后面根本没有受事宾语可供前移！"
          },
          {
            stage: "✗ 考场高频错项拦截（伪造 was broken out）",
            swapActive: false,
            tokens: [
              { k: "s", t: "A heated debate", role: "主语" },
              { k: "v", t: "✗ was broken out", role: "语法非法!", bad: true },
              { k: "loc", t: "during the seminar.", role: "状语" }
            ],
            formula: "✗ 看到 was happened / was broken out / is belonged to 立即排除",
            note: "受中文“被爆发/被发生”干扰极易误选被动，切记英语不及物动词绝无被动语态！"
          }
        ]
      }
    ]
  },
  {
    id: "lab-subjunctive",
    name: "3. 虚拟语气退时态与倒装实验室",
    short: "虚拟语气实验室",
    kp: "kp-2-2",
    summary: "直观演示“真实事实 → 虚拟往过去退一步 → 省略 if 助动词前移部分倒装”的三阶句法变形。",
    svgMode: "tense-backshift",
    cases: [
      {
        title: "过去非真实条件句：退时态 + 省略 if 倒装全过程",
        steps: [
          {
            stage: "步骤 1：客观过去事实（陈述语气一般过去时）",
            shiftLevel: 0,
            tokens: [
              { k: "conj", t: "Because", role: "原因连词" },
              { k: "s", t: "she", role: "主语" },
              { k: "aux", t: "didn't back up", role: "真实过去否定", sig: true },
              { k: "o", t: "the thesis,", role: "宾语" },
              { k: "m", t: "she lost the data.", role: "真实过去结果" }
            ],
            formula: "真实过去：didn't do → lost",
            note: "真实发生过的遗憾事实：当时没备份（过去式），所以丢了数据（过去式）。"
          },
          {
            stage: "步骤 2：反向虚拟假设（时态再往过去退一步 → had done）",
            shiftLevel: 1,
            tokens: [
              { k: "conj", t: "If", role: "虚拟连词", sig: true },
              { k: "s", t: "she", role: "主语" },
              { k: "aux", t: "had", role: "过去完成助动词", hi: true },
              { k: "vp", t: "backed up", role: "过去分词", hi: true },
              { k: "o", t: "the thesis,", role: "宾语" },
              { k: "m", t: "she wouldn't have lost the data.", role: "would have done", hi: true }
            ],
            formula: "对过去虚拟：If + S + had done, S + would/could/might/should have done",
            note: "与过去事实相反，从句由过去式再退一步变为过去完成时 had backed up，主句变为 wouldn't have lost。"
          },
          {
            stage: "步骤 3：省略 If 部分倒装（助动词 Had 越过主语移至句首）",
            shiftLevel: 2,
            tokens: [
              { k: "aux", t: "Had", role: "助动词提至句首!", hi: true },
              { k: "s", t: "she", role: "主语后移", sig: true },
              { k: "vp", t: "backed up", role: "过去分词保留原位" },
              { k: "o", t: "the thesis,", role: "宾语" },
              { k: "m", t: "she wouldn't have lost the data.", role: "主句不变" }
            ],
            formula: "省略 If 倒装：Had / Were / Should + 主语 + (not) + 谓语余部",
            note: "删去 If 后，只把助动词 Had 提到主语 she 前面（若有否定 not 必须留在主语后面：Had she not...）！"
          }
        ]
      }
    ]
  },
  {
    id: "lab-nonfinite",
    name: "4. 从句压缩为非谓语实验室",
    short: "非谓语实验室",
    kp: "kp-3-2",
    summary: "揭秘非谓语动词的本质——如何把状语从句/定语从句一步步“去连词、比主语、压动词”浓缩为分词或不定式。",
    svgMode: "compress-clause",
    cases: [
      {
        title: "原因状语从句（被动）→ 过去分词作状语（Done, S + V）",
        steps: [
          {
            stage: "完整状语从句（2 个谓语 + 1 个连词，满足一主一谓）",
            tokens: [
              { k: "conj", t: "Because", role: "从属连词", sig: true },
              { k: "s1", t: "the library", role: "从句主语" },
              { k: "be", t: "was", role: "限定系动词" },
              { k: "v1", t: "designed", role: "过去分词", hi: true },
              { k: "by", t: "by a master,", role: "状语" },
              { k: "main", t: "the library attracts many visitors.", role: "主句(同主语)" }
            ],
            formula: "连词 Because + 从句谓语 was designed , 主句谓语 attracts",
            note: "连词 Because 合法承载了第一个限定谓语 was designed，全句共 1 连词 + 2 谓语。"
          },
          {
            stage: "去连词 & 删重复主语与系动词 → 过去分词短语作状语",
            tokens: [
              { k: "v1", t: "Designed", role: "过去分词表被动完成!", hi: true },
              { k: "by", t: "by a master,", role: "保留修饰语" },
              { k: "main", t: "the library attracts many visitors.", role: "主句主语承受design", sig: true }
            ],
            formula: "Done..., 主语(受事) + 主句谓语（0 连词 → 只能留 1 个真谓语!）",
            note: "去掉 Because 后全句无连词，必须压缩掉限定词 was；因主句主语 the library 是“被设计”，直接保留过去分词 Designed！"
          }
        ]
      },
      {
        title: "定语从句三态压缩 → 后置定语 to be done / being done / done",
        steps: [
          {
            stage: "将来被动定语：which will be held → to be held",
            tokens: [
              { k: "np", t: "The summit", role: "先行词(受事)" },
              { k: "mod", t: "to be held", role: "将来被动不定式", hi: true },
              { k: "time", t: "next month", role: "将来标志", sig: true },
              { k: "vp", t: "is crucial.", role: "主句真谓语" }
            ],
            formula: "名词 + to be done（将来被动定语）",
            note: "next month 表将来，峰会“将被举办”，压缩 which will be held 得到 to be held。"
          },
          {
            stage: "正在被动定语：which is being held → being held",
            tokens: [
              { k: "np", t: "The summit", role: "先行词(受事)" },
              { k: "mod", t: "being held", role: "正在被动分词", hi: true },
              { k: "time", t: "right now", role: "现在进行标志", sig: true },
              { k: "vp", t: "is crucial.", role: "主句真谓语" }
            ],
            formula: "名词 + being done（正在被……）",
            note: "right now 表此刻正在进行，峰会“正在被举办”，压缩为 being held。"
          },
          {
            stage: "已完成被动定语：which was held → held",
            tokens: [
              { k: "np", t: "The summit", role: "先行词(受事)" },
              { k: "mod", t: "held", role: "过去分词表已发生被动", hi: true },
              { k: "time", t: "last week", role: "过去完成标志", sig: true },
              { k: "vp", t: "was crucial.", role: "主句真谓语" }
            ],
            formula: "名词 + done（已完成被动定语）",
            note: "last week 表过去已发生，峰会“已被举办”，单个过去分词 held 即可表被动兼完成。"
          }
        ]
      }
    ]
  },
  {
    id: "lab-clauses",
    name: "5. 三大从句辨析与语序还原实验室",
    short: "从句实验室",
    kp: "kp-4-1",
    summary: "对比同一先行词后“定从缺宾语 vs 定从缺状语 vs 同位语从句”，并演示特殊疑问句并入宾从时的陈述语序还原。",
    svgMode: "clause-compare",
    cases: [
      {
        title: "先行词同为 the museum：为啥有时选 which/that，有时选 where？",
        steps: [
          {
            stage: "从句及物动词缺宾语 → 选关系代词 that / which",
            tokens: [
              { k: "pre", t: "This is the museum", role: "先行词(地点名词)" },
              { k: "rel", t: "that / which", role: "关系代词作visited宾语!", hi: true },
              { k: "cl", t: "we visited [缺宾语] last summer.", role: "及物动词visited缺宾语", sig: true }
            ],
            formula: "先行词(地点) + that/which + 主语 + 及物动词(缺宾语)",
            note: "把 the museum 还原进从句：we visited the museum（直接作宾语，无需加 in），缺宾语必选关系代词 that/which！"
          },
          {
            stage: "从句主干完整缺地点状语 → 选关系副词 where (= in which)",
            tokens: [
              { k: "pre", t: "This is the museum", role: "先行词(地点名词)" },
              { k: "rel", t: "where (= in which)", role: "关系副词作地点状语!", hi: true },
              { k: "cl", t: "my sister works [主谓完整].", role: "不及物动词works不缺宾语", sig: true }
            ],
            formula: "先行词(地点) + where + 完整主谓宾句（缺地点状语）",
            note: "把 the museum 还原进从句：my sister works in the museum（作地点状语），主干完整必选关系副词 where！"
          }
        ]
      },
      {
        title: "疑问句并入宾语从句：助动词归位还原陈述语序",
        steps: [
          {
            stage: "独立特殊疑问句（助动词 would 位于主语前倒装）",
            tokens: [
              { k: "wh", t: "What", role: "疑问词" },
              { k: "aux", t: "would", role: "情态助动词提前", sig: true },
              { k: "sub", t: "his wife's reaction", role: "主语" },
              { k: "v", t: "be?", role: "系动词原形" }
            ],
            formula: "独立疑问句：疑问词 + 助动词/系动词 + 主语 + 实义动词?",
            note: "单独提问时，情态动词 would 必须放在主语 his wife's reaction 之前。"
          },
          {
            stage: "并入 He wondered 宾语从句（would 跨过主语归位!）",
            tokens: [
              { k: "main", t: "He wondered", role: "主句谓语" },
              { k: "wh", t: "what", role: "连接代词" },
              { k: "sub", t: "his wife's reaction", role: "从句主语在前!", sig: true },
              { k: "aux", t: "would", role: "助动词归位主语后!", hi: true },
              { k: "v", t: "be.", role: "系动词" }
            ],
            formula: "名词性从句铁律：连接词 + 主语 + 谓语（陈述语序）",
            note: "进入宾语从句后严禁保留疑问倒装！would 必须移回主语 his wife's reaction 之后（对应讲义补充题 2）。"
          }
        ]
      }
    ]
  },
  {
    id: "lab-agreement",
    name: "6. 主谓一致语法天平实验室",
    short: "主谓一致实验室",
    kp: "kp-5-3",
    summary: "用交互式主语聚光灯与单复数天平，秒破“就远 vs 就近”、“a/the number of”及“冠词合并指代”陷阱。",
    svgMode: "agreement-scale",
    cases: [
      {
        title: "就远原则 vs 就近原则：谓语单复数到底听谁的？",
        steps: [
          {
            stage: "就远原则（together with / as well as）：只看最前面的核心主语",
            scaleSide: "singular",
            tokens: [
              { k: "s1", t: "The professor,", role: "真主语(单数)★决定权", hi: true },
              { k: "link", t: "together with twenty students,", role: "插入修饰语(忽略不计)", sig: true },
              { k: "v", t: "is conducting", role: "单数谓语 is!", hi: true },
              { k: "o", t: "the experiment.", role: "宾语" }
            ],
            formula: "A + with / together with / as well as / rather than + B → 谓语永远跟 A 一致",
            note: "together with 引出的只是伴随修饰成分，真正的核心主语是单数 The professor，故谓语用单数 is！"
          },
          {
            stage: "就近原则（neither...nor / either...or）：谁离谓语近听谁的",
            scaleSide: "plural",
            tokens: [
              { k: "s1", t: "Neither the professor", role: "远端主语(单数)" },
              { k: "s2", t: "nor the twenty students", role: "近端主语(复数)★决定权", hi: true },
              { k: "v", t: "are conducting", role: "复数谓语 are!", hi: true },
              { k: "o", t: "the experiment.", role: "宾语" }
            ],
            formula: "Neither A nor B / Either A or B / Not only A but also B → 谓语跟靠近它的 B 一致",
            note: "对等并列结构采用就近原则：靠近谓语的 twenty students 为复数，故谓语变为复数 are！"
          }
        ]
      },
      {
        title: "a number of（许多）vs the number of（……的数量）",
        steps: [
          {
            stage: "a number of + 复数名词 = 许多……（中心词是复数名词 → 复数谓语）",
            scaleSide: "plural",
            tokens: [
              { k: "det", t: "A number of", role: "量词(= many)", sig: true },
              { k: "head", t: "graduates", role: "中心词(复数)★", hi: true },
              { k: "v", t: "have applied", role: "复数谓语 have!", hi: true },
              { k: "tail", t: "for the position.", role: "状语" }
            ],
            formula: "a number of + 复数名词 + 复数谓语",
            note: "a number of 相当于 many，修饰复数名词 graduates，说的是“许多毕业生已申请”，谓语用复数 have。"
          },
          {
            stage: "the number of + 复数名词 = ……的数量（中心词是单数 number → 单数谓语）",
            scaleSide: "singular",
            tokens: [
              { k: "head", t: "The number", role: "核心主语(单数数字)★", hi: true },
              { k: "mod", t: "of graduates", role: "后置介宾定语", sig: true },
              { k: "v", t: "has risen", role: "单数谓语 has!", hi: true },
              { k: "tail", t: "sharply this year.", role: "状语" }
            ],
            formula: "the number of + 复数名词 + 单数谓语",
            note: "真正的主语是抽象单数名词 The number（这一个数字上升了），of graduates 只是定语，谓语必用单数 has！"
          }
        ]
      }
    ]
  },
  {
    id: "lab-transform",
    name: "7. 句型转换实验室（倒装与强调句）",
    short: "句型转换实验室",
    kp: "kp-4-3",
    summary: "动态演示“否定词/Only+状语置于句首触发部分倒装”以及“It is/was...that 强调句剥离还原检验法”。",
    svgMode: "inversion-leap",
    cases: [
      {
        title: "Only + 状语置于句首：助动词跨越主语实现部分倒装",
        steps: [
          {
            stage: "正常陈述语序（主语 we 在情态动词 can 之前）",
            inverted: false,
            tokens: [
              { k: "s", t: "We", role: "主语" },
              { k: "aux", t: "can", role: "情态助动词", hi: true },
              { k: "vp", t: "solve the problem", role: "动词原形短语" },
              { k: "only", t: "only in this way.", role: "Only+方式状语", sig: true }
            ],
            formula: "正常语序：主语 + 助动词/情态动词 + 实义动词 + only 状语",
            note: "当 only in this way 位于句末时，句子保持正常“主语 + 谓语”陈述语序。"
          },
          {
            stage: "Only + 状语提至句首 → 情态助动词 can 跃至主语 We 之前！",
            inverted: true,
            tokens: [
              { k: "only", t: "Only in this way", role: "Only+状语居句首!", sig: true },
              { k: "aux", t: "can", role: "助动词提前倒装!", hi: true },
              { k: "s", t: "we", role: "主语后移" },
              { k: "vp", t: "solve the problem.", role: "实义动词留原位" }
            ],
            formula: "部分倒装：Only + 状语(副词/介词短语/状从) + 助动词/情态动词/be + 主语 + 实义动词",
            note: "注意：Only 修饰状语放句首才倒装；若 Only 修饰主语本身（Only she knows it），绝对不倒装！"
          }
        ]
      },
      {
        title: "It is/was ... that 强调句“剥壳还原检验法”",
        steps: [
          {
            stage: "原句：包含时间状语与地点状语的完整简单句",
            inverted: false,
            tokens: [
              { k: "s", t: "I", role: "主语" },
              { k: "v", t: "met", role: "谓语" },
              { k: "o", t: "my old friend", role: "宾语" },
              { k: "time", t: "not until midnight.", role: "被强调时间状语", sig: true }
            ],
            formula: "基础陈述句（not...until 正常形态）",
            note: "现在我们要用强调句型专门聚焦强调 not until midnight 这一时间部分。"
          },
          {
            stage: "套入强调句框架：It was not until ... that + 陈述语序！（删掉壳仍成完整句）",
            inverted: false,
            tokens: [
              { k: "it", t: "It was", role: "强调框架前壳", hi: true },
              { k: "time", t: "not until midnight", role: "被强调成分(not合并前移)", sig: true },
              { k: "that", t: "that", role: "强调连接词(禁用when!)", hi: true },
              { k: "s", t: "I", role: "主语(不倒装!)" },
              { k: "v", t: "met", role: "肯定过去式" },
              { k: "o", t: "my old friend.", role: "宾语" }
            ],
            formula: "固定公式：It was not until + 时间/从句 + that + 主语 + 过去式（陈述语序，不倒装!）",
            note: "剥壳验证：去掉 It was 与 that 后，剩下的 I met my old friend not until midnight 语法成分完整，故连接词必选 that 而非 when，且 that 后绝不倒装！"
          }
        ]
      }
    ]
  }
];
