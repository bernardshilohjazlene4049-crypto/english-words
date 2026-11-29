// 辽宁专升本英语语法 V4.0 · 300 道六维分级交互实训题库（保留原 36 题 + 新增 264 题 · 6 类各 50 道）
window.WSG_DRILLS = {
  "types": [
    {
      "id": "click-role",
      "name": "🔍 句子成分点击识别",
      "desc": "点击句中扮演指定语法角色的那一个词块，练就一眼看穿句子主干的火眼金睛。"
    },
    {
      "id": "drag-order",
      "name": "🧩 语序连词拖拽排序",
      "desc": "拖拽或点击词块按正确英语语法语序成句（强化宾从陈述语序、倒装句与倍数公式）。"
    },
    {
      "id": "verb-fill",
      "name": "✍️ 动词形态精准填空",
      "desc": "根据语境与括号内动词原形，亲手敲出完整准确的时态、被动、虚拟或非谓语形式。"
    },
    {
      "id": "confusable",
      "name": "⚖️ 易混词与结构辨析",
      "desc": "成对攻克专升本最高频易混词组（lie/lay、rise/raise、a/the number of、used to 等）。"
    },
    {
      "id": "error-fix",
      "name": "🩺 高频病句语法改错",
      "desc": "先点击揪出句中藏有语法错误的词块，再选出标准修正方案。"
    },
    {
      "id": "translation",
      "name": "🌐 核心句型拆解翻译",
      "desc": "运用五大专项核心语法骨架，分步拼搭标准地道的专升本高分译句。"
    }
  ],
  "items": [
    {
      "id": "d1",
      "type": "click-role",
      "prompt": "请点击选出本句中决定谓语单复数的【真正核心主语】：",
      "tokens": [
        "The experienced surgeon",
        ", together with two nurses,",
        "is reviewing",
        "the patient's chart",
        "carefully."
      ],
      "ansIdx": 0,
      "exp": "together with two nurses 是伴随介词短语（就远原则），真正核心主语是最前面的单数 The experienced surgeon，故谓语用 is reviewing。",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 1,
      "hint": "注意逗号隔开的 together with 属于伴随修饰语，不影响核心主语。"
    },
    {
      "id": "d2",
      "type": "click-role",
      "prompt": "请点击选出本句中的【后置非谓语定语】（修饰主语而非真谓语）：",
      "tokens": [
        "The high-speed railway",
        "built across the mountains",
        "has shortened",
        "our travel time",
        "dramatically."
      ],
      "ansIdx": 1,
      "exp": "built across the mountains 是过去分词短语作后置定语（“被修建在群山间的高铁”）；整句真正的谓语动词是 has shortened！",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "hint": "区分过去分词后置定语与含助动词 has 的真谓语。"
    },
    {
      "id": "d3",
      "type": "click-role",
      "prompt": "请点击选出双宾语（TAG是SB）结构中的【直接宾语（宾语从句）】：",
      "tokens": [
        "Our professor",
        "told",
        "all the freshmen",
        "that grammar builds clear thinking."
      ],
      "ansIdx": 3,
      "exp": "told 是双宾动词，all the freshmen 是间接宾语（人），后面的 that 从句整体充当直接宾语（告知的具体内容）。",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 1,
      "hint": "双宾结构为“动词 + 间接宾语(人) + 直接宾语(内容)”。"
    },
    {
      "id": "d4",
      "type": "click-role",
      "prompt": "请点击选出本句中说明宾语状态的【宾语补足语（OC）】：",
      "tokens": [
        "Regular morning exercise",
        "keeps",
        "college students",
        "energetic and focused",
        "all day."
      ],
      "ansIdx": 3,
      "exp": "keeps + 宾语 college students + 形容词短语 energetic and focused 作宾语补足语（逻辑上 students are energetic）。",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "hint": "宾语补足语紧跟宾语之后，用来补充说明宾语的状态。"
    },
    {
      "id": "d5",
      "type": "click-role",
      "prompt": "请点击选出复合句中的【主句真正谓语动词（V2 切分点）】：",
      "tokens": [
        "The reference book",
        "that I borrowed yesterday",
        "contains",
        "hundreds of clear examples."
      ],
      "ansIdx": 2,
      "exp": "borrowed 是定语从句内部的谓语（V1），到第二个谓语 contains 处定语从句结束，contains 才是整句主干的真谓语！",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "hint": "跳过 that 引导的定语从句内部谓语 V1，找第二个谓语 V2。"
    },
    {
      "id": "d6",
      "type": "click-role",
      "prompt": "请点击选出句首充当整句【主语】的成分：",
      "tokens": [
        "Reading classic English essays aloud",
        "improves",
        "both pronunciation",
        "and writing style."
      ],
      "ansIdx": 0,
      "exp": "动名词短语 Reading classic English essays aloud 整体充当单数主语，因此谓语动词使用第三人称单数 improves。",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 1,
      "hint": "位于谓语动词 improves 之前的整个动名词短语充当主语。"
    },
    {
      "id": "d7",
      "type": "drag-order",
      "prompt": "将下列词块排成语法正确的【宾语从句（注意陈述语序）】：「我想知道下一班校车什么时候发车。」",
      "chunks": [
        "I want to know",
        "when",
        "the next campus bus",
        "will leave."
      ],
      "exp": "宾语从句严禁用疑问倒装 will the next campus bus leave，必须保持“连接词 when + 主语 the next campus bus + 谓语 will leave”。",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 1,
      "hint": "宾语从句必须保持“连接词 + 主语 + 谓语”陈述语序。"
    },
    {
      "id": "d8",
      "type": "drag-order",
      "prompt": "将下列词块排成正确的【No sooner 句首部分倒装句】：「我们刚到体育馆，大雨就倾盆而下。」",
      "chunks": [
        "No sooner",
        "had we reached",
        "the stadium",
        "than heavy rain poured down."
      ],
      "exp": "No sooner 置于句首时，前句用过去完成时且须将助动词 had 提到主语 we 前面（had we reached），后句搭配 than + 一般过去时。",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 2,
      "hint": "No sooner 置句首时紧跟 had + 主语 + 过去分词，后接 than。"
    },
    {
      "id": "d9",
      "type": "drag-order",
      "prompt": "将下列词块排成标准的【倍数同级比较句】：「新图书馆的规模是旧馆的三倍大。」",
      "chunks": [
        "The new library is",
        "three times",
        "as large as",
        "the old one."
      ],
      "exp": "倍数永远放在比较结构最前面：倍数（three times）+ as + 形容词原级（large）+ as + 比较对象。",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 1,
      "hint": "倍数词永远放在 as + 原级 + as 之前。"
    },
    {
      "id": "d10",
      "type": "drag-order",
      "prompt": "将下列词块排成【原因定从 + 表从黄金句】：「他迟到的原因是闹钟没响。」",
      "chunks": [
        "The reason",
        "why he was late",
        "is",
        "that his alarm didn't go off."
      ],
      "exp": "固定句式 The reason why ... is that ...，表语从句必须用 that 引导，切勿误用 because。",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "hint": "The reason why... 后接 is that... 表语从句。"
    },
    {
      "id": "d11",
      "type": "drag-order",
      "prompt": "将下列词块排成正确的【省略 if 虚拟倒装句】：「要是昨天知道实情，我就帮你了。」",
      "chunks": [
        "Had I known",
        "the truth yesterday,",
        "I would have",
        "helped you."
      ],
      "exp": "If I had known 省略 if 后将 Had 提至主语 I 之前，主句对过去虚拟用 would have helped。",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 3,
      "hint": "省略 if 后将助动词 Had 提至主语前。"
    },
    {
      "id": "d12",
      "type": "drag-order",
      "prompt": "将下列词块排成正确的【as 让步部分倒装句】：「尽管他还是个孩子，却懂得很多急救知识。」",
      "chunks": [
        "Child",
        "as he is,",
        "he knows a lot",
        "about first aid."
      ],
      "exp": "as 引导让步状语从句倒装时，单数可数名词提前作表语必须省略冠词 a（Child as he is）。",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "hint": "零冠词单数名词置句首 + as + 主语 + 系动词。"
    },
    {
      "id": "d13",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（注意时间状语与主被动）：\nLook at the sign! The pedestrian bridge ____ (repair) right now, so please take the underpass.",
      "answers": [
        "is being repaired"
      ],
      "hint": "“此刻正在被维修”——现在进行时的被动语态（3个单词）。",
      "exp": "right now 锁定现在进行时，天桥是“被维修”，故填 am/is/are + being + done ➔ is being repaired。",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2
    },
    {
      "id": "d14",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（注意时间段与瞬间动词转化）：\nMy grandfather's old comrade ____ (die) for twelve years, yet his stories still inspire us.",
      "answers": [
        "has been dead"
      ],
      "hint": "die 是瞬间动词，搭配 for twelve years 延续至今必须转化为系表状态！",
      "exp": "for twelve years + inspire（现在时）要求现在完成时的延续性状态，die 转化为 be dead ➔ has been dead。",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2
    },
    {
      "id": "d15",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（混合虚拟语气）：\nIf she ____ (take) the doctor's advice last week, she wouldn't have a sore throat now.",
      "answers": [
        "had taken"
      ],
      "hint": "从句时间是 last week（对过去事实相反的虚拟）。",
      "exp": "混合虚拟语气中从句带 last week 表对过去的相反假设，if 从句使用过去完成时 had taken。",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2
    },
    {
      "id": "d16",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（“贱命重要”被动虚拟）：\nIt is essential that every piece of lab equipment ____ (check) before the test begins.",
      "answers": [
        "be checked",
        "should be checked"
      ],
      "hint": "It is essential that... 从句使用 (should) + 被动原形。",
      "exp": "essential 触发主语从句虚拟语气，设备是“被检查”，故填 (should) be checked。",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2
    },
    {
      "id": "d17",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（使役动词被动还原 to）：\nThe young intern was made ____ (rewrite) the entire data summary twice.",
      "answers": [
        "to rewrite"
      ],
      "hint": "make sb. do 变为被动语态 was made 时，原本省略的符号必须补回！",
      "exp": "使役动词 make 在被动语态中必须还原不定式符号 to：be made to do ➔ to rewrite。",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2
    },
    {
      "id": "d18",
      "type": "verb-fill",
      "prompt": "用括号内动词的正确形式填空（主谓一致就远原则 + 现在完成）：\nA box of rare books, along with several old maps, ____ (donate) to our college library recently.",
      "answers": [
        "has been donated"
      ],
      "hint": "核心主语是单数 A box，recently 提示现在完成时，且书籍是“被捐赠”。",
      "exp": "along with 遵循就远原则，单数主语 A box + recently 现在完成时被动 ➔ has been donated。",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3
    },
    {
      "id": "d19",
      "type": "confusable",
      "prompt": "辨析易混动词 lie（躺/位于）与 lay（放置/下蛋）：\nExhausted from work, he ____ on the bed right after he ____ his briefcase on the chair.",
      "opts": [
        "A. lay; laid",
        "B. laid; lay",
        "C. lied; laid",
        "D. lay; lain"
      ],
      "ans": 0,
      "exp": "第一空“躺在床上”无宾语，用 lie 的过去式 lay；第二空“把公文包放在椅子上”有宾语 briefcase，用及物动词 lay 的过去式 laid！",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 2,
      "hint": "无宾语“躺”用 lie-lay-lain；有宾语“放置”用 lay-laid-laid。"
    },
    {
      "id": "d20",
      "type": "confusable",
      "prompt": "辨析 rise（不及物升起/上涨）与 raise（及物举起/提高/筹集）：\nWhen the national flag ____ slowly, all the students ____ their right hands to salute.",
      "opts": [
        "A. raised; rose",
        "B. rose; raised",
        "C. risen; raised",
        "D. rose; risen"
      ],
      "ans": 1,
      "exp": "第一空国旗“升起”无宾语，用 rise 的过去式 rose；第二空“举起右手”有宾语 hands，用及物动词 raise 的过去式 raised。",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 1,
      "hint": "国旗升起无宾语用 rise(rose)；举手有宾语用 raise(raised)。"
    },
    {
      "id": "d21",
      "type": "confusable",
      "prompt": "辨析 used to do 与 be used to doing / be used to do：\nBamboo used to ____ only as building material here, but now locals are used to ____ handicrafts with it.",
      "opts": [
        "A. be used; making",
        "B. use; make",
        "C. being used; making",
        "D. be used; make"
      ],
      "ans": 0,
      "exp": "第一空 used to do（过去常常）+ 竹子被用作材料 ➔ used to be used；第二空 are used to（习惯于，to 为介词）+ doing ➔ making！",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "hint": "used to do 表过去常做；be used to doing 表习惯于做。"
    },
    {
      "id": "d22",
      "type": "confusable",
      "prompt": "辨析 a number of（许多）与 the number of（……的数量）：\n____ wild swans fly here every spring, and ____ them ____ exceeded two thousand this year.",
      "opts": [
        "A. The number of; a number of; has",
        "B. A number of; the number of; has",
        "C. A number of; the number of; have",
        "D. The number of; a number of; have"
      ],
      "ans": 1,
      "exp": "“许多天鹅飞来”用 A number of；“它们的数量已突破两千”用 the number of，中心词是单数 number，谓语用单数 has！",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "hint": "a number of 表许多(复数)；the number of 表数量(单数)。"
    },
    {
      "id": "d23",
      "type": "confusable",
      "prompt": "辨析名词性从句中的 that 与 what：\n____ impressed the judges most was ____ the team stayed calm under extreme pressure.",
      "opts": [
        "A. That; what",
        "B. What; that",
        "C. What; what",
        "D. That; that"
      ],
      "ans": 1,
      "exp": "第一空主语从句缺主语（最打动评委的事）用 What；第二空表语从句主谓状齐全、句意完整，用连接词 that。",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "hint": "第一空缺主语填 What，第二空成分完整填 that。"
    },
    {
      "id": "d24",
      "type": "confusable",
      "prompt": "辨析非限定性定语从句中的 As 与 which：\n____ we had expected, she won first place, ____ brought great honor to our department.",
      "opts": [
        "A. Which; as",
        "B. As; that",
        "C. As; which",
        "D. It; which"
      ],
      "ans": 2,
      "exp": "第一空位于句首表“正如我们所料”只能用 As；第二空位于主句后表顺承结果“这一点给系里带来了荣誉”用 which（逗号后禁选 that）。",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "hint": "句首“正如”用 As，逗号后顺承指代整句用 which。"
    },
    {
      "id": "d25",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "Although the task",
        "was extremely urgent,",
        "but every member",
        "checked the data carefully."
      ],
      "errIdx": 2,
      "fixOpts": [
        "去掉 but（改为 every member 或 yet every member）",
        "把 Although 改为 Despite",
        "把 checked 改为 checking"
      ],
      "fixAns": 0,
      "exp": "英汉差异核心铁律：从属连词 Although/Though 与并列连词 but 绝不能在同一个复合句中重复并存（可去掉 but 或改用副词 yet）。",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 1,
      "hint": "检查从属连词 Although 是否与并列连词重复使用。"
    },
    {
      "id": "d26",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "Great changes",
        "have been taken place",
        "in my hometown",
        "since 2018."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 have taken place（不及物短语无被动）",
        "改为 were taken place",
        "改为 had taken place"
      ],
      "fixAns": 0,
      "exp": "take place / happen / occur / break out / belong to 属于不及物动词（短语），绝对不能使用被动语态，应改为 have taken place！",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "hint": "检查不及物动词短语 take place 是否被误用为被动语态。"
    },
    {
      "id": "d27",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "Our career advisor",
        "warmly suggested",
        "us to gain",
        "practical experience early."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 gaining（或 that we (should) gain）",
        "改为 us gaining to",
        "改为 us gain"
      ],
      "fixAns": 0,
      "exp": "英语中绝对没有 suggest sb. to do sth. 结构！只能用 suggest doing sth. 或 suggest (that) sb. (should) do sth.（advise 才可接 sb. to do）。",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "hint": "suggest 不能接 sb. to do sth. 结构。"
    },
    {
      "id": "d28",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "Hardly had the bell",
        "rung for class",
        "than the teacher",
        "stepped into the room."
      ],
      "errIdx": 2,
      "fixOpts": [
        "把 than 改为 when（或 before）",
        "把 Hardly 改为 As soon as",
        "把 stepped 改为 had stepped"
      ],
      "fixAns": 0,
      "exp": "固定搭配混淆：No sooner 搭配 than，而 Hardly / Scarcely 必须搭配 when（或 before）！",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 2,
      "hint": "核对 Hardly 与后半句连词的固定配对。"
    },
    {
      "id": "d29",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "Neither the twins",
        "nor their mother",
        "know the password",
        "to the tablet."
      ],
      "errIdx": 2,
      "fixOpts": [
        "把 know 改为 knows（就近原则看单数 mother）",
        "把 nor 改为 or",
        "把 know 改为 knowing"
      ],
      "fixAns": 0,
      "exp": "neither...nor... 遵循就近原则，离谓语最近的主语是单数 their mother，一般现在时谓语必须用三单 knows！",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "hint": "neither...nor 遵循就近原则，观察靠近谓语的主语单复数。"
    },
    {
      "id": "d30",
      "type": "error-fix",
      "prompt": "点击找出句中有语法错误的一处并修正：",
      "segments": [
        "The exciting news",
        "which our paper",
        "was accepted",
        "made everyone cheer."
      ],
      "errIdx": 1,
      "fixOpts": [
        "把 which 改为 that（同位语从句不缺成分）",
        "把 which 改为 what",
        "把 was accepted 改为 accepted"
      ],
      "fixAns": 0,
      "exp": "our paper was accepted 是完整被动句，不缺任何成分，用来解释抽象名词 news 的具体内容，属于同位语从句，连接词只能用 that，不能用 which！",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 3,
      "hint": "news 后的从句成分完整，属于同位语从句而非定语从句。"
    },
    {
      "id": "d31",
      "type": "translation",
      "cn": "如果明天下雪，我们就把户外迎新活动改到体育馆里举行。（条件状语从句 · 主将从现）",
      "scaffold": "语法骨架：If + 一般现在时从句, 主句 + will do",
      "opts": [
        "A. If it snows tomorrow, we will move the outdoor orientation to the gymnasium.",
        "B. If it will snow tomorrow, we will move the outdoor orientation to the gymnasium.",
        "C. If it snowed tomorrow, we will move the outdoor orientation to the gymnasium."
      ],
      "ans": 0,
      "exp": "真实条件状语从句表将来遵循“主将从现”：从句用一般现在时 snows，主句用一般将来时 will move。",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 1,
      "hint": "真实条件句遵循主将从现。"
    },
    {
      "id": "d32",
      "type": "translation",
      "cn": "我们早就该采取切实措施来保护视力了。（It is high time + 虚拟语气）",
      "scaffold": "语法骨架：It is high time that + 主语 + 一般过去时 did / should do（should 不可省）",
      "opts": [
        "A. It is high time that we take practical steps to protect our eyesight.",
        "B. It is high time that we took practical steps to protect our eyesight.",
        "C. It is high time that we have taken practical steps to protect our eyesight."
      ],
      "ans": 1,
      "exp": "It is high time that 从句必须使用一般过去时 took（或 should take，不能单用原形 take）。",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "hint": "It is high time that 后接过去式或 should do（不可省 should）。"
    },
    {
      "id": "d33",
      "type": "translation",
      "cn": "如果天气允许的话，志愿者们这周六将去清理海滩。（独立主格结构）",
      "scaffold": "语法骨架：名词(Weather) + 现在分词(permitting), 主句（注意两句间无连词 if！）",
      "opts": [
        "A. Weather permits, the volunteers will clean up the beach this Saturday.",
        "B. Weather permitted, the volunteers will clean up the beach this Saturday.",
        "C. Weather permitting, the volunteers will clean up the beach this Saturday."
      ],
      "ans": 2,
      "exp": "两分句仅用逗号隔开且无连词 if，须用独立主格 Weather permitting（若有 If 则写 If weather permits）。",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "hint": "逗号连接且无连词 if，须用独立主格结构。"
    },
    {
      "id": "d34",
      "type": "translation",
      "cn": "面对确凿的数据，他别无选择，只能修改原先的结论。（前无 do 后有 to）",
      "scaffold": "语法骨架：have no choice / option but + to do sth.",
      "opts": [
        "A. Faced with solid data, he had no choice but revise his original conclusion.",
        "B. Faced with solid data, he had no choice but to revise his original conclusion.",
        "C. Facing with solid data, he had no choice but to revise his original conclusion."
      ],
      "ans": 1,
      "exp": "① be faced with 作状语用过去分词 Faced with；② had no choice but 前无动词 do，后面必须带不定式 to revise！",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "hint": "前无实义动词 do，but 后须带不定式 to。"
    },
    {
      "id": "d35",
      "type": "translation",
      "cn": "我永远不会忘记我们一起为专升本考试奋斗的那些日子。（定语从句关系词甄别）",
      "scaffold": "语法骨架：先看从句谓语 struggled / spent 是否缺宾语！",
      "opts": [
        "A. I will never forget the days when we worked hard together for the ZSB exam.",
        "B. I will never forget the days which we worked hard together for the ZSB exam.",
        "C. I will never forget the days when we spent together for the ZSB exam."
      ],
      "ans": 0,
      "exp": "worked hard 是不及物结构，从句主干完整缺时间状语，故用 when（而 C 中 spent 及物缺宾语却误用了 when）！",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "hint": "根据定语从句谓语是否缺宾语选择 when 或 which/that。"
    },
    {
      "id": "d36",
      "type": "translation",
      "cn": "这所乡村小学目前最需要的是有耐心的英语老师。（what 主语从句 + 主谓一致）",
      "scaffold": "语法骨架：What + 从句（作主语）+ 系动词（随复数表语 teachers 用 are）",
      "opts": [
        "A. That this rural school needs most is patient English teachers.",
        "B. What this rural school needs most are patient English teachers.",
        "C. Which this rural school needs most are patient English teachers."
      ],
      "ans": 1,
      "exp": "从句 needs 缺宾语用 What 引导主语从句；整句为主系表结构且表语是复数名词 teachers，系动词用复数 are。",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 3,
      "hint": "主语从句缺宾语选 What，表语为复数名词时系动词用 are。"
    },
    {
      "id": "d37",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 1,
      "prompt": "请点击选出决定谓语单复数的【真正核心主语】：",
      "tokens": [
        "The chief librarian",
        ", along with three interns,",
        "has cataloged",
        "five hundred journals",
        "this week."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "along with 引导伴随状语（就远原则），真正核心主语是单数 The chief librarian，故谓语用单数 has cataloged。"
    },
    {
      "id": "d38",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 1,
      "prompt": "请点击选出就近原则下决定谓语形式的【近端核心主语】：",
      "tokens": [
        "Neither the coach",
        "nor the young players",
        "were discouraged",
        "by the sudden rainstorm."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "neither...nor 遵循就近原则，离谓语最近的主语是复数 the young players，因此系动词用复数 were。"
    },
    {
      "id": "d39",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "请点击选出本句中真正充当单数【核心主语】的名词词块：",
      "tokens": [
        "The number",
        "of electric vehicles",
        "in coastal cities",
        "is growing",
        "rapidly."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "the number of 结构中核心主语是单数名词 The number（数量），of electric vehicles 只是后置介宾定语，故谓语用单数 is growing。"
    },
    {
      "id": "d40",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "请点击选出句中充当【复数中心主语】的名词词块：",
      "tokens": [
        "A large number of",
        "medical volunteers",
        "have arrived",
        "at the mountain village",
        "already."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "a large number of 相当于 many，修饰复数可数名词 medical volunteers，后者才是决定复数谓语 have arrived 的核心主语。"
    },
    {
      "id": "d41",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "请点击选出 rather than 结构中决定谓语的【远端核心主语】：",
      "tokens": [
        "The project leader",
        ", rather than his assistants,",
        "is responsible",
        "for the final safety check."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "rather than 连接并列对比成分作主语时遵循“就远原则”，谓语 is 由最前面的单数 The project leader 决定。"
    },
    {
      "id": "d42",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "请点击选出 there be 倒装句中的【近端真实主语】：",
      "tokens": [
        "There is",
        "a notebook",
        "and three fountain pens",
        "on the wooden desk."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "there be 句型遵循就近原则，紧挨着系动词 is 的单数名词 a notebook 决定了系动词用单数 is。"
    },
    {
      "id": "d43",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "请点击选出本句中承受动作的【直接宾语（DO）】：",
      "tokens": [
        "Our chemistry teacher",
        "showed",
        "the whole class",
        "a fascinating color reaction."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "showed 后接双宾语：the whole class 为间接宾语（人），a fascinating color reaction 为直接宾语（物）。"
    },
    {
      "id": "d44",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "请点击选出双宾结构中的【间接宾语（IO，表示动作接收者）】：",
      "tokens": [
        "The scholarship committee",
        "awarded",
        "the diligent sophomore",
        "a gold medal."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "award sb. sth. 为双宾句型（SVOO），the diligent sophomore 是接收奖牌的人（间接宾语），a gold medal 是直接宾语。"
    },
    {
      "id": "d45",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "请点击选出整句主干的【主句真正谓语（V2）】：",
      "tokens": [
        "The ancient bridge",
        "which survived three floods",
        "attracts",
        "architects worldwide",
        "every summer."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "survived 是 which 定语从句内部的谓语（V1），第二个谓语 attracts 才是整句主语 The ancient bridge 的主句真谓语（V2）！"
    },
    {
      "id": "d46",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "请点击选出本句中的【定语从句部分】：",
      "tokens": [
        "Anyone",
        "who violates lab safety rules",
        "will lose",
        "access privileges",
        "immediately."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "who violates lab safety rules 是修饰不定代词先行词 Anyone 的限定性定语从句，will lose 为主句谓语。"
    },
    {
      "id": "d47",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "请点击选出句中表示“将来被动”的【非谓语后置定语】：",
      "tokens": [
        "The international forum",
        "to be held next month",
        "will focus on",
        "clean energy storage."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "to be held next month 是不定式被动式作后置定语修饰 forum（表将来被动）；will focus on 才是真谓语。"
    },
    {
      "id": "d48",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "请点击选出句中表示“正在被动”的【非谓语后置定语】：",
      "tokens": [
        "The subway line",
        "being constructed opposite our gate",
        "will open",
        "next autumn."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "being constructed... 是现在分词被动式作后置定语（“正在被修建的地铁线”），真谓语是 will open。"
    },
    {
      "id": "d49",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 1,
      "prompt": "请点击选出句首表示目的的【不定式目的状语】：",
      "tokens": [
        "To catch the first train,",
        "my roommate",
        "set two alarms",
        "before going to bed."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "To catch the first train 位于句首表目的（“为了赶上首班火车”），逗号后的 set 才是主句谓语动词。"
    },
    {
      "id": "d50",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "请点击选出句首表示逻辑被动的【过去分词原因状语】：",
      "tokens": [
        "Moved by the volunteer's story,",
        "many students",
        "signed up for",
        "the rural reading program."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "Moved by the volunteer's story 是过去分词短语作原因状语（主语 many students“被感动”），signed up for 是主句谓语。"
    },
    {
      "id": "d51",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "prompt": "请点击选出句中的【独立主格结构】（自带逻辑主语的非谓语分句）：",
      "tokens": [
        "All flights canceled due to fog,",
        "the delegates",
        "took the overnight train",
        "instead."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "All flights canceled due to fog 拥有独立于主句 delegates 之外的名词 All flights + 过去分词 canceled，构成独立主格作原因状语。"
    },
    {
      "id": "d52",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "prompt": "请点击选出句末的【with 伴随复合结构】：",
      "tokens": [
        "The old professor",
        "walked into the seminar room",
        "with a stack of journals",
        "under his arm."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "with a stack of journals（连同后面的介词短语宾补 under his arm）构成 with 复合结构作伴随状语。"
    },
    {
      "id": "d53",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "请点击选出主系表（SVP）结构中的【表语（Predicative）】：",
      "tokens": [
        "Under standard pressure,",
        "pure water",
        "remains",
        "liquid between 0°C and 100°C."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "remains 是持续系动词，后面的形容词短语 liquid between 0°C and 100°C 充当表语说明主语状态。"
    },
    {
      "id": "d54",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "请点击选出感官系动词后的【形容词表语】：",
      "tokens": [
        "Your proposal for the book club",
        "sounds",
        "both practical and inspiring",
        "to beginners."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "sounds 是感官系动词（听起来），后接形容词并列短语 both practical and inspiring 作表语（绝不可用副词）。"
    },
    {
      "id": "d55",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "请点击选出本句中由 it 占位的【真正主语从句】：",
      "tokens": [
        "It",
        "is obvious",
        "that steady effort leads to mastery",
        "in language learning."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "句首 It 为形式主语，that steady effort leads to mastery 是后置的真正主语从句。"
    },
    {
      "id": "d56",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 3,
      "prompt": "请点击选出 find + it + 宾补 结构中的【真正宾语】：",
      "tokens": [
        "Many freshmen",
        "find",
        "it",
        "helpful",
        "to build a personal mistake notebook."
      ],
      "ansIdx": 4,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "it 是形式宾语，helpful 是宾语补足语，末尾的不定式短语 to build a personal mistake notebook 才是真正的宾语！"
    },
    {
      "id": "d57",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 3,
      "prompt": "请点击选出解释抽象名词 fact 具体内容的【同位语从句】：",
      "tokens": [
        "No one can ignore",
        "the fact",
        "that coastal wetlands purify seawater",
        "naturally."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "that coastal wetlands purify seawater 不缺任何主宾成分，用来完整揭示抽象名词 the fact 的内容，是同位语从句。"
    },
    {
      "id": "d58",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "请点击选出系动词 was 之后的【表语从句】：",
      "tokens": [
        "The biggest surprise",
        "at the ceremony",
        "was",
        "what the youngest inventor demonstrated."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "位于系动词 was 之后的从句 what the youngest inventor demonstrated 充当表语从句。"
    },
    {
      "id": "d59",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "请点击选出句首充当整句主语的【主语从句】：",
      "tokens": [
        "Whether the outdoor concert will proceed",
        "depends on",
        "tomorrow's weather forecast."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "Whether the outdoor concert will proceed 整体位于主句谓语 depends on 之前，充当主语从句。"
    },
    {
      "id": "d60",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "请点击选出 make 使役结构中的【裸不定式宾语补足语】：",
      "tokens": [
        "The humorous example",
        "made",
        "every sleepy student",
        "laugh out loud."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "made 是使役动词，every sleepy student 是宾语，省略了 to 的裸不定式短语 laugh out loud 充当宾语补足语。"
    },
    {
      "id": "d61",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "请点击选出感官动词 saw 后的【现在分词宾语补足语】：",
      "tokens": [
        "Walking past the music hall,",
        "I saw",
        "her",
        "practicing the cello attentively."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "saw + 宾语 her + 现在分词短语 practicing the cello attentively 作宾语补足语，强调当时正在练习。"
    },
    {
      "id": "d62",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "请点击选出本句中的【非限定性定语从句】：",
      "tokens": [
        "Our robotics team won the championship",
        ", which",
        "inspired every freshman",
        "in our college."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "逗号后的 which（连同 inspired every freshman）构成非限定性定语从句，指代前面整个主句事件（此处点击关系引导词块 , which）。"
    },
    {
      "id": "d63",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "请点击选出句中的【让步状语从句】：",
      "tokens": [
        "Although the mountain trail was steep,",
        "all thirty hikers",
        "reached the summit",
        "before noon."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "Although the mountain trail was steep 是让步状语从句，后面 all thirty hikers reached... 是主句。"
    },
    {
      "id": "d64",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "请点击选出句中的【条件状语从句】：",
      "tokens": [
        "We will postpone the field survey",
        "unless the heavy fog clears",
        "by nine o'clock."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "unless（除非 = if...not）引导条件状语从句 unless the heavy fog clears，遵循主将从现。"
    },
    {
      "id": "d65",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "请点击选出强调句 It was ... that 中【被强调的时间状语部分】：",
      "tokens": [
        "It was",
        "not until midnight",
        "that",
        "the engineers fixed the server bug."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "去掉强调句框架 It was 与 that 后，not until midnight 是原句中被特意聚焦强调的时间状语。"
    },
    {
      "id": "d66",
      "type": "click-role",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 3,
      "prompt": "请点击选出句首倒装结构中【提前到主语前的助动词】：",
      "tokens": [
        "Hardly",
        "had",
        "the speaker finished",
        "when the audience applauded warmly."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "Hardly 置于句首触发部分倒装，过去完成时的助动词 had 被提到了主语 the speaker 之前。"
    },
    {
      "id": "d67",
      "type": "click-role",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 3,
      "prompt": "请点击选出省略 if 虚拟条件句中【提至句首倒装的词块】：",
      "tokens": [
        "Were",
        "I in your shoes,",
        "I would accept",
        "the research assistantship."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "原从句 If I were in your shoes 省略 If 后，系动词 Were 提至句首构成虚拟部分倒装。"
    },
    {
      "id": "d68",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-1",
      "diff": 1,
      "prompt": "请点击选出句中修饰实义动词 answered 的【方式状语副词】：",
      "tokens": [
        "The candidate",
        "answered",
        "every tricky question",
        "calmly and accurately."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "副词短语 calmly and accurately 作方式状语，用来修饰谓语动词 answered 的方式状态。"
    },
    {
      "id": "d69",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 1,
      "prompt": "请点击选出被动句中完整的【谓语动词短语（助动词+过去分词）】：",
      "tokens": [
        "All confidential reports",
        "must be locked",
        "in the steel cabinet",
        "overnight."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "情态动词 must + 被动助动词 be + 过去分词 locked 共同构成完整的被动谓语动词短语。"
    },
    {
      "id": "d70",
      "type": "click-role",
      "mod": "1",
      "kp": "kp-1-1",
      "diff": 1,
      "prompt": "请点击选出决定本句必须用现在完成时的【时间标志状语】：",
      "tokens": [
        "Electric public buses",
        "have reduced",
        "urban noise significantly",
        "over the past decade."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "over the past decade（在过去十年里）连接过去与现在，是锁定现在完成时 have reduced 的关键时间状语。"
    },
    {
      "id": "d71",
      "type": "click-role",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "请点击选出决定本句必须用过去完成时的【过去截止时间状语】：",
      "tokens": [
        "By the end of last semester,",
        "she",
        "had mastered",
        "two thousand core words."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "By the end of last semester（到上学期末为止）表示“过去的过去”截止点，锁定过去完成时 had mastered。"
    },
    {
      "id": "d72",
      "type": "click-role",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "请点击选出决定本句必须用将来完成时的【将来截止时间状语】：",
      "tokens": [
        "The construction crew",
        "will have completed",
        "the tunnel",
        "by next December."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "by next December（到明年十二月为止）为将来截止点，锁定将来完成时 will have completed。"
    },
    {
      "id": "d73",
      "type": "click-role",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "请点击选出句中相当于“要不是（if it hadn't been for）”的【含蓄虚拟介词短语】：",
      "tokens": [
        "Without your detailed map,",
        "we",
        "would have got lost",
        "in the forest yesterday."
      ],
      "ansIdx": 0,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "Without your detailed map 是含蓄虚拟条件介词短语，暗含与昨天过去事实相反的假设。"
    },
    {
      "id": "d74",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "请点击选出接在介词 to 之后的【动名词宾语】：",
      "tokens": [
        "Dr. Lin",
        "has devoted",
        "his entire career to",
        "protecting alpine wetlands."
      ],
      "ansIdx": 3,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "devote...to 中的 to 是介词，后面的 protecting alpine wetlands 是动名词短语充当介词宾语！"
    },
    {
      "id": "d75",
      "type": "click-role",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 3,
      "prompt": "请点击选出表示“出乎意料结果”的【不定式结果状语】：",
      "tokens": [
        "He rushed to the ticket window,",
        "only to be told",
        "that all seats were sold out."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "only to be told 是不定式被动式作结果状语，专门表示意料之外、令人遗憾的结果。"
    },
    {
      "id": "d76",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "请点击选出定语从句所修饰的【先行词（Antecedent）】：",
      "tokens": [
        "Do you remember",
        "the peaceful coastal village",
        "where we sketched lighthouses",
        "last July?"
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "关系副词 where 引导的定语从句紧跟在名词短语 the peaceful coastal village 之后对其进行限定修饰，后者即先行词。"
    },
    {
      "id": "d77",
      "type": "click-role",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 3,
      "prompt": "请点击选出本句中的【“介词 + 关系代词”定从引导结构】：",
      "tokens": [
        "The optical instrument",
        "with which",
        "we measured the wavelength",
        "was made in Shenyang."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "with which（= with the optical instrument）是“介词 + 关系代词”结构引导定语从句，介词后指物只能用 which。"
    },
    {
      "id": "d78",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "请点击选出介词 on 之后的【宾语从句】：",
      "tokens": [
        "Final approval",
        "depends on",
        "whether the prototype passes the stress test",
        "tomorrow."
      ],
      "ansIdx": 2,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "介词 on 后接 whether 引导的名词性宾语从句（注意介词后表“是否”禁用 if）。"
    },
    {
      "id": "d79",
      "type": "click-role",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3,
      "prompt": "请点击选出 the only one of 结构中定语从句真正的【单数先行词】：",
      "tokens": [
        "She is",
        "the only one",
        "of the applicants",
        "who speaks three foreign languages."
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "当 one 前有 the only 修饰时，定语从句 who speaks... 唯一修饰单数先行词 the only one，故谓语用单数 speaks！"
    },
    {
      "id": "d80",
      "type": "click-role",
      "mod": "0",
      "kp": "kp-0-4",
      "diff": 1,
      "prompt": "请点击选出特殊疑问句中置于主语前的【助动词】：",
      "tokens": [
        "Why",
        "did",
        "the ancient civilization",
        "abandon this fertile valley?"
      ],
      "ansIdx": 1,
      "hint": "先找句中连词与助动词/时态词尾，切分主干与修饰成分。",
      "exp": "特殊疑问句采用部分倒装，助动词 did 置于主语 the ancient civilization 之前承载过去时态，实义动词还原为原形 abandon。"
    },
    {
      "id": "d81",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 1,
      "prompt": "排成正确的【宾语从句陈述语序】：「请告诉我校园医务室在哪里。」",
      "chunks": [
        "Please tell me",
        "where",
        "the campus clinic",
        "is located."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "宾语从句连接词 where 后必须接“主语 the campus clinic + 谓语 is located”，不可倒装为 where is the campus clinic。"
    },
    {
      "id": "d82",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "排成正确的【过去时宾语从句】：「考官询问她为什么选择了医学专业。」",
      "chunks": [
        "The examiner asked her",
        "why",
        "she had chosen",
        "medical science."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "asked 为过去时，宾语从句既要用陈述语序（she had chosen），又要遵循时态呼应由过去退为过去完成时。"
    },
    {
      "id": "d83",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "排成正确的【Whether 句首主语从句】：「运动会是否推迟取决于明天的天气。」",
      "chunks": [
        "Whether the sports meet",
        "will be postponed",
        "depends on",
        "tomorrow's weather."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "句首主语从句表“是否”只能用 Whether（禁用 If），且整句主语从句视为单数，主句谓语用 depends on。"
    },
    {
      "id": "d84",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "排成正确的【What 主语从句】：「我们最需要的是可靠的实验证据。」",
      "chunks": [
        "What we need most",
        "at this stage",
        "is reliable",
        "experimental evidence."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "need 缺宾语用 What 引导主语从句；表语 evidence 为不可数名词，系动词用单数 is。"
    },
    {
      "id": "d85",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【Only + 状语置于句首倒装句】：「只有通过反复练习，你才能掌握非谓语动词。」",
      "chunks": [
        "Only through",
        "repeated practice",
        "can you master",
        "non-finite verbs."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "Only + 介词短语置于句首时，主句须将情态动词 can 提至主语 you 之前构成部分倒装（can you master）。"
    },
    {
      "id": "d86",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【Only + 状语从句句首倒装句】：「直到失去健康，人们才意识到它的宝贵。」",
      "chunks": [
        "Only when people",
        "lose their health",
        "do they realize",
        "its true value."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "注意倒装位置：when 从句内部保持正常语序（people lose），主句才部分倒装（do they realize）！"
    },
    {
      "id": "d87",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【Not until 句首部分倒装句】：「直到午夜，技术员才排查出网络故障。」",
      "chunks": [
        "Not until midnight",
        "did the technicians",
        "locate",
        "the network fault."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "Not until 置于句首触发主句部分倒装：过去时实义动词须借助 did 提至主语前，后面还原动词原形 locate。"
    },
    {
      "id": "d88",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【It was not until...that 强调句】：「直到导师点拨，我才看懂这道虚拟语气题。」",
      "chunks": [
        "It was not until",
        "my tutor explained it",
        "that I understood",
        "this subjunctive item."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "套入 It was not until ... that 强调句框架后，that 后的主句恢复正常陈述语序（I understood），绝不倒装！"
    },
    {
      "id": "d89",
      "type": "drag-order",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 2,
      "prompt": "排成正确的【Hardly...when 句首倒装句】：「演出刚一开始，全场就安静了下来。」",
      "chunks": [
        "Hardly had",
        "the performance begun",
        "when the hall",
        "fell completely silent."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "Hardly 置于句首搭配过去完成时倒装（Hardly had + 主语 + done），后半句连词固定用 when。"
    },
    {
      "id": "d90",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【否定副词 Seldom 句首倒装句】：「我很少见到如此敬业的年轻工匠。」",
      "chunks": [
        "Seldom have I",
        "met such a",
        "dedicated young",
        "craftsman before."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "否定词 Seldom / Never / Little 置于句首时，主句须将助动词 have 提到主语 I 之前（Seldom have I met）。"
    },
    {
      "id": "d91",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【Little 句首倒装句】：「他几乎没料到这条建议会改变他的一生。」",
      "chunks": [
        "Little did he",
        "expect that",
        "this advice would",
        "change his life."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "否定副词 Little 置于句首表“毫不/几乎不”，主句部分倒装为 Little did he expect。"
    },
    {
      "id": "d92",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2,
      "prompt": "排成正确的【Were 省略 if 虚拟倒装句】：「要是明天下大雨，户外展览就改期。」",
      "chunks": [
        "Were it to",
        "rain heavily tomorrow,",
        "the outdoor show",
        "would be rescheduled."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "If it were to rain 省略 If 后将系动词 Were 提至主语 it 之前（Were it to rain）。"
    },
    {
      "id": "d93",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2,
      "prompt": "排成正确的【Should 省略 if 万一倒装句】：「万一仪器出现异常，请立即按下红色按钮。」",
      "chunks": [
        "Should the device",
        "behave abnormally,",
        "press the red",
        "button immediately."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "If the device should behave... 省略 If 后将 Should 提至句首，从句动词用原形 behave。"
    },
    {
      "id": "d94",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 3,
      "prompt": "排成正确的【省略 if 否定虚拟倒装句】：「要不是安全带保护，司机当时就受重伤了。」",
      "chunks": [
        "Had it not",
        "been for the seatbelt,",
        "the driver would",
        "have been badly hurt."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "省略 if 否定倒装铁律：not 必须留在主语 it 之后（Had it not been for），严禁写成 Hadn't it been！"
    },
    {
      "id": "d95",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【倍数 + 比较级 + than 句式】：「这条新隧道比旧隧道长两倍（即是旧隧道三倍长）。」",
      "chunks": [
        "This new tunnel",
        "is three times",
        "longer than",
        "the old one."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "倍数异级比较语序：倍数词（three times）+ 形容词比较级（longer）+ than + 比较对象。"
    },
    {
      "id": "d96",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【倍数 + the + 名词 + of 句式】：「这座水库的蓄水量是十年前的四倍。」",
      "chunks": [
        "The reservoir holds",
        "four times",
        "the water capacity",
        "of ten years ago."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "倍数名词结构：倍数词（four times）+ the + 度量名词（water capacity / size / length）+ of。"
    },
    {
      "id": "d97",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【The + 比较级..., the + 比较级... 句式】：「你词汇基础越扎实，阅读速度就越快。」",
      "chunks": [
        "The stronger your",
        "vocabulary foundation is,",
        "the faster",
        "you will read."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "“越……就越……”固定结构：前后两分句各自以 The + 形容词/副词比较级 开头，后接陈述语序。"
    },
    {
      "id": "d98",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【so + adj. + a + 单数名词 + that 句式】：「那是一场如此精彩的讲座，以至于座无虚席。」",
      "chunks": [
        "It was",
        "so inspiring a lecture",
        "that every seat",
        "was occupied."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "注意冠词位置对比：so + 形容词 + a/an + 单数名词（so inspiring a lecture）= such an inspiring lecture！"
    },
    {
      "id": "d99",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【such + a + adj. + 单数名词 + that 句式】：「他是个如此细心的编辑，连标点错误都不放过。」",
      "chunks": [
        "He is",
        "such a careful editor",
        "that no typo",
        "escapes his eyes."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "such 修饰单数可数名词语序为：such + a/an + 形容词 + 单数名词 + that 结果从句。"
    },
    {
      "id": "d100",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【So + 形容词句首部分倒装句】：「问题如此复杂，我们讨论了整整三个小时。」",
      "chunks": [
        "So complex was",
        "the problem",
        "that we discussed it",
        "for three hours."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "So + 形容词/副词提至句首时，主句须部分倒装（So complex was the problem），that 结果从句不倒装。"
    },
    {
      "id": "d101",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "排成正确的【介词 + which + 不定式紧缩或从句结构】：「这就是我们赖以测量水质的精密传感器。」",
      "chunks": [
        "This is the sensor",
        "with which",
        "we measure",
        "water quality accurately."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "“用该传感器测量”还原为 measure with the sensor，介词提前构成 with which + 主语 we + 谓语 measure。"
    },
    {
      "id": "d102",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "排成正确的【whose + 名词定语从句】：「我们采访了那位作品获国际大奖的青年画家。」",
      "chunks": [
        "We interviewed",
        "the young painter",
        "whose artwork won",
        "the international prize."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "whose 后紧接无冠词名词 artwork 作定语从句主语（whose artwork won）。"
    },
    {
      "id": "d103",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "排成正确的【As 句首非限定性定语从句】：「正如图表清楚显示的那样，清洁能源占比大幅上升。」",
      "chunks": [
        "As is clearly",
        "shown in the chart,",
        "clean energy share",
        "has risen sharply."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "置于句首表“正如……所示”固定使用 As is shown in...（禁用 Which 或 That）。"
    },
    {
      "id": "d104",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "排成正确的【find + it + adj. + to do 形式宾语句】：「许多初学者觉得画时间轴对学时态很有用。」",
      "chunks": [
        "Many beginners",
        "find it useful",
        "to draw timelines",
        "for learning tenses."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "find + 形式宾语 it + 形容词宾补 useful + 真正不定式宾语 to draw timelines。"
    },
    {
      "id": "d105",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-1",
      "diff": 1,
      "prompt": "排成正确的【不定式否定宾补句】：「护士叮嘱病人服药后不要开车。」",
      "chunks": [
        "The nurse advised",
        "the patient",
        "not to drive",
        "after taking medicine."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "advise sb. not to do sth.：否定词 not 必须放在不定式符号 to 之前。"
    },
    {
      "id": "d106",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "排成正确的【现在分词完成式作状语句】：「完成所有安全检查后，机长准时起飞。」",
      "chunks": [
        "Having completed",
        "all safety checks,",
        "the captain took off",
        "right on schedule."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "“完成检查”先于“起飞”发生且机长主动发出，句首用 Having completed 作时间状语。"
    },
    {
      "id": "d107",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "排成正确的【would rather do than do 平行句】：「我宁愿自己做饭，也不愿天天点外卖。」",
      "chunks": [
        "I would rather",
        "cook meals myself",
        "than order",
        "takeout every day."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "would rather + 动词原形（cook）+ than + 动词原形（order），前后均用裸不定式。"
    },
    {
      "id": "d108",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "prompt": "排成正确的【prefer to do rather than do 句式】：「她宁愿早起背单词，也不愿熬夜刷手机。」",
      "chunks": [
        "She prefers",
        "to rise early",
        "rather than stay up",
        "scrolling on her phone."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "prefer to do A rather than do B（对比 prefer doing A to doing B）。"
    },
    {
      "id": "d109",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "prompt": "排成正确的【suggest 虚拟宾语从句】：「牙医建议儿童每天刷两次牙。」",
      "chunks": [
        "The dentist suggested",
        "that children",
        "brush their teeth",
        "twice a day."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "suggest 表“建议”时，that 宾语从句谓语使用 (should) + 动词原形 brush。"
    },
    {
      "id": "d110",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "排成正确的【lest 防备状语从句】：「请把重要文件锁进抽屉，以免丢失。」",
      "chunks": [
        "Lock important files",
        "in the drawer",
        "lest they should",
        "get lost."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "lest（唯恐/以免）引导状语从句，谓语用 (should) + 动词原形 get lost。"
    },
    {
      "id": "d111",
      "type": "drag-order",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "排成正确的【It is the first time that 句式】：「这是我第一次独立在学术会议上发言。」",
      "chunks": [
        "It is the first time",
        "that I have spoken",
        "independently at",
        "an academic conference."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "It/This is the first time that... 从句固定搭配现在完成时 have/has done。"
    },
    {
      "id": "d112",
      "type": "drag-order",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "排成正确的【since + 过去时从句，主句现在完成时】：「自从搬来大连，他已经学会了游泳。」",
      "chunks": [
        "He has learned",
        "how to swim",
        "since he moved",
        "to Dalian."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "since 从句用一般过去时 moved 表起点，主句用现在完成时 has learned 表至今成果。"
    },
    {
      "id": "d113",
      "type": "drag-order",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "prompt": "排成正确的【中动结构主动表被动句】：「这种速干棉衬衫很容易洗。」",
      "chunks": [
        "This quick-dry",
        "cotton shirt",
        "washes very",
        "easily by hand."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "主语衣物配副词 easily 描述内在属性时，wash 用主动形式 washes 表被动含义。"
    },
    {
      "id": "d114",
      "type": "drag-order",
      "mod": "0",
      "kp": "kp-0-4",
      "diff": 1,
      "prompt": "排成正确的【感叹句 What + a + adj. + n.】：「今天下午的语法实训课真有收获啊！」",
      "chunks": [
        "What a rewarding",
        "grammar workshop",
        "we had",
        "this afternoon!"
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "中心词是单数可数名词 workshop，用 What + a + 形容词 + 单数名词 + 主语 + 谓语！"
    },
    {
      "id": "d115",
      "type": "drag-order",
      "mod": "0",
      "kp": "kp-0-4",
      "diff": 1,
      "prompt": "排成正确的【感叹句 How + adj. + 主 + 谓】：「这位年轻工程师解释得多清晰啊！」",
      "chunks": [
        "How clearly",
        "the young engineer",
        "explained",
        "the circuit diagram!"
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "中心词是副词 clearly，用 How + 副词/形容词 + 主语 + 谓语！"
    },
    {
      "id": "d116",
      "type": "drag-order",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "排成正确的【多定语修饰语序】：「阅览室里有一张漂亮的圆形木桌。。」",
      "chunks": [
        "There is a",
        "beautiful round",
        "wooden table",
        "in the reading room."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "多个形容词作定语顺序：观点评价（beautiful）→ 形状（round）→ 材质（wooden）+ 名词。"
    },
    {
      "id": "d117",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "排成正确的【as 引导形容词提前让步倒装句】：「尽管任务艰巨，团队还是提前完成了。」",
      "chunks": [
        "Difficult as",
        "the mission was,",
        "the team finished it",
        "ahead of schedule."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "形容词表语 Difficult 提至 as 之前构成让步倒装（Difficult as the mission was）。"
    },
    {
      "id": "d118",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【Much as 句首让步倒装句】：「尽管我很钦佩他的勇气，但我不同意他的计划。」",
      "chunks": [
        "Much as I",
        "admire his courage,",
        "I cannot agree",
        "with his plan."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "状语副词 Much 置于 as 前引导让步从句（Much as I admire... = Although I admire... very much）。"
    },
    {
      "id": "d119",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "排成正确的【not only...but also 句首倒装+就近句】：「不仅学生们，连老师也被这部电影打动了。」",
      "chunks": [
        "Not only the students",
        "but also their teacher",
        "was deeply moved",
        "by the film."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "not only A but also B 连接主语时不倒装且遵循就近原则，靠近谓语的单数 teacher 决定用 was。"
    },
    {
      "id": "d120",
      "type": "drag-order",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "排成正确的【Not only 修饰分句置于句首倒装句】：「它不仅节省能源，而且降低了噪音。」",
      "chunks": [
        "Not only does",
        "it save energy,",
        "but it also",
        "reduces noise."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "Not only 连接两个分句且置于句首时，“前倒后不倒”：前分句倒装为 Not only does it save，后分句保持陈述语序！"
    },
    {
      "id": "d121",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "排成正确的【spend time (in) doing 句式】：「她每天花半小时朗读英语新闻。」",
      "chunks": [
        "She spends",
        "half an hour",
        "reading English news",
        "aloud every day."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "spend + 时间/金钱 + (in) doing sth.，动词必须使用动名词 reading。"
    },
    {
      "id": "d122",
      "type": "drag-order",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "排成正确的【too...to do 结果结构】：「箱子太重了，小男孩自己搬不动。」",
      "chunks": [
        "The wooden box",
        "is too heavy",
        "for the little boy",
        "to lift alone."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "too + 形容词（heavy）+ for sb.（不定式逻辑主语）+ to do sth.。"
    },
    {
      "id": "d123",
      "type": "drag-order",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "排成正确的【There is no doubt that 同位语句】：「毫无疑问，规律作息能提高学习效率。」",
      "chunks": [
        "There is no doubt",
        "that regular sleep",
        "boosts daily",
        "learning efficiency."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "否定结构 There is no doubt 后表确定事实，同位语从句连词固定用 that。"
    },
    {
      "id": "d124",
      "type": "drag-order",
      "mod": "2",
      "kp": "kp-2-1",
      "diff": 2,
      "prompt": "排成正确的【without + would have done 含蓄虚拟句】：「没有志愿者们的协助，书展不可能如此顺利。」",
      "chunks": [
        "Without the volunteers' help,",
        "the book fair",
        "couldn't have run",
        "so smoothly."
      ],
      "hint": "先定位连词/倒装助动词与主语的相对位置，再衔接谓语与宾状成分。",
      "exp": "Without 短语替代过去虚拟条件，主句用 couldn't have run（过去分词 run）。"
    },
    {
      "id": "d125",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-1",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nListen! The choir members ____ (rehearse) the graduation song in the hall right now.",
      "answers": [
        "are rehearsing"
      ],
      "hint": "Listen! + right now 锁定复数现在进行时。",
      "exp": "主语 members 为复数且动作此刻正在进行，填 are rehearsing。"
    },
    {
      "id": "d126",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-1",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nI ____ (take) a hot shower at 9:30 last night, so I missed your voice call.",
      "answers": [
        "was taking"
      ],
      "hint": "昨晚 9:30 精确时刻正在持续的动作。",
      "exp": "过去具体时刻正在进行且导致没接到电话，用单数过去进行时 was taking。"
    },
    {
      "id": "d127",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nIn primary school we learned that light ____ (travel) much faster than sound.",
      "answers": [
        "travels"
      ],
      "hint": "客观科学真理不受主句过去时影响。",
      "exp": "光速快于声速为永恒客观真理，主语 light 单数，填一般现在时 travels。"
    },
    {
      "id": "d128",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nWe will start the outdoor orienteering game unless it ____ (rain) heavily tomorrow.",
      "answers": [
        "rains"
      ],
      "hint": "unless 条件状语从句遵循主将从现。",
      "exp": "unless 引导条件从句用一般现在时表将来，it 配三单 rains。"
    },
    {
      "id": "d129",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 3,
      "prompt": "用括号内动词的正确形式填空：\nNo sooner ____ (have) the tickets gone on sale than they were snapped up.",
      "answers": [
        "had"
      ],
      "hint": "No sooner 置于句首触发过去完成时助动词提前。",
      "exp": "No sooner had + 主语 + done ... than ...，空格处填助动词 had。"
    },
    {
      "id": "d130",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThis is the second time that our robotics club ____ (win) the provincial gold medal.",
      "answers": [
        "has won"
      ],
      "hint": "This is the + 序数词 + time that 配现在完成时。",
      "exp": "单数集体名词 club 强调整体获奖配 has + win 的过去分词 won ➔ has won。"
    },
    {
      "id": "d131",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nIt was the first time that the young pilot ____ (fly) solo at night.",
      "answers": [
        "had flown"
      ],
      "hint": "It was the first time that 配过去完成时（注意 fly 的过去分词）。",
      "exp": "主句系动词为过去式 was，从句须用过去完成时 had + flown。"
    },
    {
      "id": "d132",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nBy the end of next month, the editors ____ (proofread) all three thousand entries.",
      "answers": [
        "will have proofread"
      ],
      "hint": "By + 将来时间点锁定将来完成时（proofread 三态同形）。",
      "exp": "By the end of next month 要求将来完成时 will have + 过去分词 proofread。"
    },
    {
      "id": "d133",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nBy the time the fire engines arrived, the warehouse ____ (burn) down already.",
      "answers": [
        "had burned",
        "had burnt",
        "had been burned",
        "had been burnt"
      ],
      "hint": "arrived 为过去时，在此之前已烧毁用过去完成时。",
      "exp": "“过去的过去”用过去完成时 had burned / had burnt（或被动 had been burned）。"
    },
    {
      "id": "d134",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 3,
      "prompt": "用括号内动词的正确形式填空：\nYour brother ____ (keep) this borrowed library book for a month.",
      "answers": [
        "has kept"
      ],
      "hint": "for a month + 延续动词 keep 用现在完成时。",
      "exp": "borrow 已转化为延续动词 keep，单数主语 Your brother 配 has kept。"
    },
    {
      "id": "d135",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe documentary ____ (be) on for fifteen minutes, so let's enter quietly.",
      "answers": [
        "has been"
      ],
      "hint": "电影已开演 15 分钟（begin 转延续系表 be on）。",
      "exp": "for fifteen minutes 连接过去与现在，单数主语配 has been。"
    },
    {
      "id": "d136",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nA sudden thunderstorm ____ (break) out just before the marathon finished yesterday.",
      "answers": [
        "broke"
      ],
      "hint": "break out 为不及物短语无被动，yesterday 用一般过去时。",
      "exp": "break out 绝无被动语态，yesterday 锁定过去式 broke。"
    },
    {
      "id": "d137",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nThis pocket dictionary ____ (belong) to our monitor; her name is on the cover.",
      "answers": [
        "belongs"
      ],
      "hint": "belong to 无被动且无进行时，当前归属用三单。",
      "exp": "静态短语 belong to 不用被动和进行时，单数主语配 belongs。"
    },
    {
      "id": "d138",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThis kind of microfiber cloth ____ (wash) easily and dries within an hour.",
      "answers": [
        "washes"
      ],
      "hint": "主语布料配副词 easily 主动形式表内在属性。",
      "exp": "wash easily 属于中动结构主动表被动，单数主语配三单 washes。"
    },
    {
      "id": "d139",
      "type": "verb-fill",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nAll mobile phones must ____ (switch) off before candidates enter the test hall.",
      "answers": [
        "be switched"
      ],
      "hint": "情态动词 must + 被动原形 be done。",
      "exp": "手机是“被关机”，情态动词 must 后接 be switched。"
    },
    {
      "id": "d140",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-1",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nIf I ____ (be) you, I would summarize the 18 grammar points on flashcards.",
      "answers": [
        "were"
      ],
      "hint": "if 虚拟条件句与现在相反，be 动词统一用 were。",
      "exp": "虚拟语气中与现在事实相反，if I 后规范填 were。"
    },
    {
      "id": "d141",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-1",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nIf we had booked the train tickets earlier, we ____ (not miss) the opening keynote yesterday.",
      "answers": [
        "would not have missed",
        "wouldn't have missed"
      ],
      "hint": "对过去事实相反的主句否定形式。",
      "exp": "从句 had booked 对过去虚拟，主句用 would not have + 过去分词 missed。"
    },
    {
      "id": "d142",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nI really wish I ____ (pay) closer attention to irregular verbs in high school.",
      "answers": [
        "had paid"
      ],
      "hint": "wish 宾语从句对过去（in high school）的后悔用过去完成时。",
      "exp": "wish 对过去遗憾往后退为过去完成时 had paid。"
    },
    {
      "id": "d143",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe instructor would rather we ____ (hand) in our drafts tonight than tomorrow morning.",
      "answers": [
        "handed"
      ],
      "hint": "would rather 后接从句对今晚（现在/将来）虚拟用一般过去时。",
      "exp": "would rather + 从句表现在/将来愿望时，谓语填过去式 handed。"
    },
    {
      "id": "d144",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe safety supervisor insisted that the faulty wire ____ (replace) at once.",
      "answers": [
        "be replaced",
        "should be replaced"
      ],
      "hint": "insist 表“坚持要求”触发 (should) be done 被动虚拟。",
      "exp": "电线是“被更换”，填 be replaced 或 should be replaced。"
    },
    {
      "id": "d145",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 3,
      "prompt": "用括号内动词的正确形式填空：\nHer calm smile suggested that she ____ (pass) the interview smoothly that morning.",
      "answers": [
        "had passed"
      ],
      "hint": "反套路题！微笑无法发出“建议”，此处 suggest 表“表明/暗示”！",
      "exp": "suggested 表“暗示”用陈述语气；“通过面试”发生在過去微笑之前，填过去完成时 had passed。"
    },
    {
      "id": "d146",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nIt is high time that local factories ____ (stop) discharging untreated water.",
      "answers": [
        "stopped",
        "should stop"
      ],
      "hint": "It is high time that 后接过去式或 should + 原形。",
      "exp": "stop 过去式双写 p 为 stopped（或填 should stop）。"
    },
    {
      "id": "d147",
      "type": "verb-fill",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nWrite down the Wi-Fi password lest you ____ (forget) it later.",
      "answers": [
        "forget",
        "should forget"
      ],
      "hint": "lest 引导状语从句用 (should) + 动词原形。",
      "exp": "lest 从句触发虚拟语气，填 forget 或 should forget。"
    },
    {
      "id": "d148",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-1",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nMy mentor advised me ____ (not skip) morning reading even on busy days.",
      "answers": [
        "not to skip"
      ],
      "hint": "advise sb. not to do：不定式否定词 not 置于 to 前。",
      "exp": "不定式否定结构固定为 not to + 动词原形 ➔ not to skip。"
    },
    {
      "id": "d149",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\n____ (strengthen) campus security, new smart gates were installed last week.",
      "answers": [
        "To strengthen"
      ],
      "hint": "置于句首表“为了加强……”，注意句首首字母大写。",
      "exp": "表目的状语置于句首用不定式 To strengthen。"
    },
    {
      "id": "d150",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\n____ (see) from the top of the tower, the coastal highway looks like a silver ribbon.",
      "answers": [
        "Seen"
      ],
      "hint": "拿主句主语 highway 比对 see：公路是“被看”！",
      "exp": "highway 与 see 为逻辑被动关系，句首填过去分词 Seen。"
    },
    {
      "id": "d151",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\n____ (finish) all his lab experiments, Lin went to play basketball with roommates.",
      "answers": [
        "Having finished"
      ],
      "hint": "“做完实验”明显先于“去打球”且为主动关系。",
      "exp": "先于主句谓语发生的主动非谓语状语，用现在分词完成式 Having finished。"
    },
    {
      "id": "d152",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe documentary about polar bears was deeply ____ (move) for all viewers.",
      "answers": [
        "moving"
      ],
      "hint": "修饰事物 documentary（令人感动的）用 -ing 分词形容词。",
      "exp": "物作主语表“令人……的”填 moving（人感到感动才用 moved）。"
    },
    {
      "id": "d153",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nWould you mind ____ (turn) down the music a bit while I'm taking an online quiz?",
      "answers": [
        "turning"
      ],
      "hint": "mind 后固定接动名词 doing。",
      "exp": "mind doing sth. 为高频必背搭配，填 turning。"
    },
    {
      "id": "d154",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nAll seniors are looking forward to ____ (attend) the graduation gala next week.",
      "answers": [
        "attending"
      ],
      "hint": "look forward to 中的 to 是介词，后接动名词！",
      "exp": "介词 to 后必须接动名词 attending，切勿受 to 迷惑填原形。"
    },
    {
      "id": "d155",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe old wooden chairs in the reading room urgently need ____ (mend).",
      "answers": [
        "mending",
        "to be mended"
      ],
      "hint": "物作主语时 need + doing（主动形式表被动）或 to be done。",
      "exp": "need mending 等价于 need to be mended，两者皆正确。"
    },
    {
      "id": "d156",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nI clearly remember ____ (lock) the laboratory door before leaving, so it must be shut.",
      "answers": [
        "locking"
      ],
      "hint": "后文说“门肯定关着”，说明“记得已经锁过了”。",
      "exp": "remember doing 表示记得做过某事（已发生），填 locking。"
    },
    {
      "id": "d157",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nDon't forget ____ (bring) your ID card and 2B pencils tomorrow morning.",
      "answers": [
        "to bring"
      ],
      "hint": "提醒明天别忘了“去带”（动作尚未发生）。",
      "exp": "forget to do 表示忘记去做某事（未发生），填 to bring。"
    },
    {
      "id": "d158",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe academic symposium ____ (hold) in Dalian next Friday will be livestreamed.",
      "answers": [
        "to be held"
      ],
      "hint": "next Friday 表将来，会议与 hold 为被动关系，作后置定语。",
      "exp": "将来被动后置定语使用不定式被动式 to be held。"
    },
    {
      "id": "d159",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe bridge ____ (build) across the river right now will link the two campuses.",
      "answers": [
        "being built"
      ],
      "hint": "right now 表正在进行，桥正在被建，作后置定语。",
      "exp": "正在进行的被动后置定语用现在分词被动式 being built。"
    },
    {
      "id": "d160",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe essays ____ (write) by freshmen last month showed impressive creativity.",
      "answers": [
        "written"
      ],
      "hint": "last month 表过去已完成，文章被写，作后置定语。",
      "exp": "已完成的被动后置定语用单个过去分词 written。"
    },
    {
      "id": "d161",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nBecause of the blizzard, travelers could do nothing but ____ (wait) in the lounge.",
      "answers": [
        "wait"
      ],
      "hint": "“前有 do 后无 to”：could do nothing but 后省 to。",
      "exp": "前面有实义动词 do，but 后接裸不定式原形 wait。"
    },
    {
      "id": "d162",
      "type": "verb-fill",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "prompt": "用括号内动词的正确形式填空：\nTime ____ (permit), the curator will show us the underground restoration studio.",
      "answers": [
        "permitting"
      ],
      "hint": "前后主语（Time 与 curator）不同且无连词，构成独立主格。",
      "exp": "Time 与 permit 为主动关系，独立主格填 permitting。"
    },
    {
      "id": "d163",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 1,
      "prompt": "用括号内动词的正确形式填空：\nLearning grammar systematically ____ (make) long sentences much easier to read.",
      "answers": [
        "makes"
      ],
      "hint": "单个动名词短语作主语，一般现在时谓语用单数。",
      "exp": "动名词短语 Learning... 作单数主语，填三单 makes。"
    },
    {
      "id": "d164",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nThe famous novelist and playwright ____ (invite) to speak at our college yesterday.",
      "answers": [
        "was invited"
      ],
      "hint": "只有一个定冠词 The，指同一位作家兼剧作家（单数）+ 昨天被动。",
      "exp": "the A and B 指同一人，yesterday 被邀请填单数被动 was invited。"
    },
    {
      "id": "d165",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nEvery desk and every chair in the exam room ____ (inspect) before this morning.",
      "answers": [
        "had been inspected",
        "was inspected"
      ],
      "hint": "Every A and every B 作主语谓语用单数；before this morning 被检查。",
      "exp": "every...and every... 谓语必用单数，填 had been inspected（或 was inspected）。"
    },
    {
      "id": "d166",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nPhysics ____ (be) my favorite subject because it explains how the universe works.",
      "answers": [
        "is"
      ],
      "hint": "以 -ics 结尾的学科名词作主语，谓语用单数。",
      "exp": "学科名词 Physics 视为单数，一般现在时填 is。"
    },
    {
      "id": "d167",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "用括号内动词的正确形式填空：\nTwo thirds of the island ____ (cover) with dense pine forests at present.",
      "answers": [
        "is covered"
      ],
      "hint": "分数 + of + 单数名词 the island，谓语随 the island 用单数被动。",
      "exp": "be covered with 表覆盖状态，单数主语配 is covered。"
    },
    {
      "id": "d168",
      "type": "verb-fill",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3,
      "prompt": "用括号内动词的正确形式填空：\nLin Tao is the only one of the team members who ____ (pass) the level-8 test so far.",
      "answers": [
        "has passed"
      ],
      "hint": "the only one of + 复数名词后定从先行词为单数 the only one！",
      "exp": "so far 锁定现在完成时，the only one 锁定单数，填 has passed。"
    },
    {
      "id": "d169",
      "type": "confusable",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 2,
      "prompt": "辨析 arise（不及物出现/产生）与 arouse（及物唤起/激起）：\nUnexpected ethical questions ____ soon after the report ____ widespread public curiosity.",
      "opts": [
        "A. arose; aroused",
        "B. aroused; arose",
        "C. arisen; aroused",
        "D. arose; arisen"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空问题“出现”无宾语，用 arise 过去式 arose；第二空“激起好奇心”有宾语 curiosity，用 arouse 过去式 aroused。"
    },
    {
      "id": "d170",
      "type": "confusable",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 2,
      "prompt": "辨析 hang 的两组过去式/过去分词（hung 悬挂 vs hanged 绞死）：\nShe ____ her wet raincoat on the hook and admired the oil painting ____ on the wall.",
      "opts": [
        "A. hanged; hung",
        "B. hung; hung",
        "C. hung; hanged",
        "D. hanged; hanging"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "表示“悬挂”时 hang 的过去式和过去分词均为 hung（第一空过去式 hung，第二空过去分词 hung 作后置定语）。"
    },
    {
      "id": "d171",
      "type": "confusable",
      "mod": "0",
      "kp": "kp-0-2",
      "diff": 2,
      "prompt": "辨析 found（find 过去式 vs 及物动词“创立”）：\nThe university, ____ in 1949, was ____ to have preserved rare historical archives.",
      "opts": [
        "A. found; founded",
        "B. founded; found",
        "C. founding; found",
        "D. founded; founded"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空“创立于1949年”用动词 found（创立）的过去分词 founded；第二空“被发现保存了档案”用 find 的过去分词 found！"
    },
    {
      "id": "d172",
      "type": "confusable",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "辨析 has gone to（去了未归）与 has been to（去过已回）：\n— Where is Dr. Zhou? — He ____ Beijing for a medical forum, though he ____ there twice this year.",
      "opts": [
        "A. has been to; has gone to",
        "B. has gone to; has been to",
        "C. has gone in; has been to",
        "D. went to; has gone to"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "问“周博士在哪”说明人不在现场（去了北京未回），用 has gone to；后句“今年去过两次”表经历用 has been to。"
    },
    {
      "id": "d173",
      "type": "confusable",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2,
      "prompt": "辨析 consist of（主动无被动）与 be made up of（被动表组成）：\nThe rescue squad ____ twelve firefighters; in other words, it ____ three four-person teams.",
      "opts": [
        "A. is consisted of; is made up of",
        "B. consists of; is made up of",
        "C. consists of; makes up of",
        "D. is consisted of; makes up"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "consist of 只用主动形式，而 be made up of 必须用被动结构表示“由……组成”。"
    },
    {
      "id": "d174",
      "type": "confusable",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "prompt": "辨析 suggest 双重语义下的从句动词：\nHis pale face suggested that he ____ ill, so I suggested that he ____ a doctor immediately.",
      "opts": [
        "A. be; see",
        "B. was; see",
        "C. was; saw",
        "D. should be; see"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "脸色“表明”他病了（陈述事实用过去时 was）；我“建议”他看医生（虚拟语气用 (should) see）。"
    },
    {
      "id": "d175",
      "type": "confusable",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "prompt": "辨析 insist“坚称事实（陈述）”与“坚持要求（虚拟）”：\nThe witness insisted that she ____ the car clearly and insisted that her statement ____ recorded.",
      "opts": [
        "A. had seen; be",
        "B. see; be",
        "C. had seen; was",
        "D. saw; was"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空坚称昨晚“亲眼看见了”（过去之先事实用 had seen）；第二空坚持要求笔录“被记录”（虚拟用 (should) be）。"
    },
    {
      "id": "d176",
      "type": "confusable",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "辨析 in case（连词接从句）与 in case of（复合介词接名词）：\nKeep the emergency flashlight handy ____ a power cut, and charge it weekly ____ the storm hits.",
      "opts": [
        "A. in case; in case of",
        "B. in case of; in case",
        "C. in case of; in case of",
        "D. in case; in case"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空后接名词短语 a power cut 用复合介词 in case of；第二空后接主谓从句 the storm hits 用连词 in case。"
    },
    {
      "id": "d177",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 stop doing（停止正在做的事）与 stop to do（停下来去做另一件事）：\nAfter two hours of coding, she stopped ____ a break and stopped ____ at the bright screen.",
      "opts": [
        "A. taking; staring",
        "B. to take; staring",
        "C. taking; to stare",
        "D. to take; to stare"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "停下手头代码“去休息一下”（目的）用 stopped to take；停止“盯着屏幕”（终止该动作）用 stopped staring。"
    },
    {
      "id": "d178",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 regret doing（后悔做过）与 regret to do（遗憾地通知/宣布）：\nWe regret ____ you that your flight is delayed, though we never regret ____ safety first.",
      "opts": [
        "A. informing; putting",
        "B. to inform; putting",
        "C. to inform; to put",
        "D. informing; to put"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "regret to inform/say/tell 固定表“很遗憾地通知您”；regret putting 表“后悔曾把安全放第一位（never 否定）”。"
    },
    {
      "id": "d179",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 try to do（努力设法做）与 try doing（试着换种方法做）：\nIf you can't reach him by phone, try ____ an email; I'll also try ____ his lab partner.",
      "opts": [
        "A. sending; to contact",
        "B. to send; contacting",
        "C. sending; contacting",
        "D. to send; to contact"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "打不通电话“不妨试着发封邮件看看效果”用 try sending；“设法努力联系搭档”用 try to contact。"
    },
    {
      "id": "d180",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 mean to do（打算做）与 mean doing（意味着）：\nI didn't mean ____ your feelings, because missing this deadline would mean ____ the whole project.",
      "opts": [
        "A. hurting; delaying",
        "B. to hurt; delaying",
        "C. to hurt; to delay",
        "D. hurting; to delay"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "didn't mean to hurt 表“并非故意打算伤害”；mean delaying 表“错过截止期就意味着拖延整个项目”。"
    },
    {
      "id": "d181",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 can't help doing（情不自禁）与 can't help (to) do（无法帮忙做）：\nBusy with my thesis, I can't help ____ the room today, though I couldn't help ____ at your joke.",
      "opts": [
        "A. clean; laughing",
        "B. cleaning; laugh",
        "C. cleaning; laughing",
        "D. clean; to laugh"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空因忙论文“没法帮忙打扫房间”用 can't help (to) clean；第二空“忍不住笑出来”用 couldn't help laughing！"
    },
    {
      "id": "d182",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "辨析 allow doing（无宾语）与 allow sb. to do（有宾语）：\nThe museum doesn't allow ____ inside, nor does it allow visitors ____ the exhibits.",
      "opts": [
        "A. smoking; touching",
        "B. to smoke; to touch",
        "C. smoking; to touch",
        "D. to smoke; touching"
      ],
      "ans": 2,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "allow 直接跟宾语时用动名词 smoking；带有人称宾语 visitors 时必须用不定式宾补 to touch！"
    },
    {
      "id": "d183",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "辨析 do nothing but do（省 to）与 have no choice but to do（带 to）：\nTrapped by the flood, they had no choice but ____ for rescue and could do nothing but ____ calm.",
      "opts": [
        "A. wait; stay",
        "B. to wait; stay",
        "C. to wait; to stay",
        "D. wait; to stay"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "口诀“前无 do 后有 to，前有 do 后无 to”：had no choice but 后填 to wait；could do nothing but 后填原形 stay！"
    },
    {
      "id": "d184",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "prompt": "辨析独立主格（无连词）与状语从句（有连词）：\n____ no taxi available at midnight, we walked; ____ there was no wind, the walk felt pleasant.",
      "opts": [
        "A. There being; Because",
        "B. There was; Because",
        "C. There being; For",
        "D. Being; Since"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空后与 we walked 之间仅有逗号无连词，必须用独立主格 There being；第二空后接完整谓语 was，须用从属连词 Because。"
    },
    {
      "id": "d185",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "辨析分词形容词 -ing（令人……的）与 -ed（人感到……的）：\nJudging from his ____ expression, the ____ instructions on the screen confused him.",
      "opts": [
        "A. puzzling; puzzled",
        "B. puzzled; puzzling",
        "C. puzzled; puzzled",
        "D. puzzling; puzzling"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "注意反常规陷阱：修饰人的表情/眼神/声音（expression / look / voice）流露出人自身“感到困惑”时，一律用 -ed（puzzled expression）；修饰说明书“令人困惑”用 puzzling！"
    },
    {
      "id": "d186",
      "type": "confusable",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 3,
      "prompt": "辨析 only to do（意外结果）与现在分词 doing（自然结果）：\nHeavy snow fell for three days, ____ highway delays; he hurried to the station, ____ his train canceled.",
      "opts": [
        "A. causing; only to find",
        "B. only to cause; finding",
        "C. causing; finding",
        "D. to cause; only to find"
      ],
      "ans": 0,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "大雪连下三天“自然造成”高速延误用 causing；赶到车站“却意外发现”列车取消用 only to find！"
    },
    {
      "id": "d187",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "辨析同一地点先行词后 which/that（缺宾语）与 where（缺状语）：\nThe factory ____ my uncle worked for ten years is near the factory ____ we visited yesterday.",
      "opts": [
        "A. which; where",
        "B. where; that",
        "C. that; which",
        "D. where; where"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空 worked 不及物，从句主干完整缺地点状语选 where；第二空 visited 及物缺宾语，必选关系代词 that！"
    },
    {
      "id": "d188",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "辨析同一时间先行词后 when（缺状语）与 that/which（缺宾语）：\nDo you recall the winter holiday ____ snowed heavily and the evening ____ we spent making dumplings?",
      "opts": [
        "A. when; that",
        "B. that; that",
        "C. when; when",
        "D. which; when"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "仔细看第一空！____ snowed heavily 缺少从句主语（如果是 when 则缺主语 it！），故第一空缺主语填 that，第二空 spent 缺宾语也填 that！"
    },
    {
      "id": "d189",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "辨析 such...as（定从残缺）与 such...that（结果状从完整）：\nIt is such a difficult problem ____ nobody can solve, vs. It is such a difficult problem ____ nobody can solve it.",
      "opts": [
        "A. that; as",
        "B. as; that",
        "C. which; that",
        "D. as; which"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "前半句 solve 缺宾语，为定语从句选 as；后半句 solve it 主谓宾齐全，为结果状语从句选 that！"
    },
    {
      "id": "d190",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "辨析 the same...as（同类相似物）与 the same...that（同一个原物）：\nShe bought the same laptop ____ mine, and this is the very pen ____ I lent you yesterday.",
      "opts": [
        "A. that; as",
        "B. as; that",
        "C. which; that",
        "D. as; which"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "买了一台和我那台“同款（非同一台）”电脑用 the same...as；正是昨天借你那支原笔受 the very 修饰用 that。"
    },
    {
      "id": "d191",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 1,
      "prompt": "辨析 because（连词接句子）与 because of（介词短语接名词）：\nThe ferry was suspended ____ the typhoon, ____ the waves were over four meters high.",
      "opts": [
        "A. because; because of",
        "B. because of; because",
        "C. because of; despite",
        "D. due to; because of"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空接名词短语 the typhoon 用 because of；第二空接主谓表完整句 the waves were... 用连词 because。"
    },
    {
      "id": "d192",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "辨析 although/though（连词）与 despite / in spite of（介词）：\n____ the limited budget, the students built a working robot ____ they had few spare parts.",
      "opts": [
        "A. Although; despite",
        "B. Despite; although",
        "C. Despite of; though",
        "D. Though; in spite of"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空接名词短语 the limited budget 用介词 Despite（注意 despite 后绝不加 of！）；第二空接句子用 although。"
    },
    {
      "id": "d193",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "辨析 while（对比/持续动作）与 when（瞬间时间点）：\nMy sister prefers classical piano ____ I enjoy jazz; I was listening to jazz ____ the doorbell rang.",
      "opts": [
        "A. when; while",
        "B. while; when",
        "C. while; while",
        "D. whereas; while"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空表前后两者喜好对比用并列连词 while；第二空“正在做某事这时突然（was doing...when...）”固定用 when！"
    },
    {
      "id": "d194",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "辨析 until（延续动词肯定句）与 not...until（瞬间动词否定句）：\nLet's stay in the library ____ the rain stops; we ____ leave ____ the rain stops.",
      "opts": [
        "A. until; will; until",
        "B. until; won't; until",
        "C. not until; won't; until",
        "D. till; will not; when"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "stay 为延续动词直接配 until（待到雨停）；leave 为瞬间动词须配否定 won't leave until（直到雨停才离开）。"
    },
    {
      "id": "d195",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "辨析 whether 与 if 的语法分布边界：\n____ we need extra sensors is unclear, and it depends on ____ the client demands higher precision or not.",
      "opts": [
        "A. If; whether",
        "B. Whether; whether",
        "C. Whether; if",
        "D. That; whether"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空位于句首引导主语从句禁用 If；第二空位于介词 on 后且带 or not 也禁用 if，两空均唯一选 Whether！"
    },
    {
      "id": "d196",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "辨析定语从句 which/that 与同位语从句 that：\nThe suggestion ____ she put forward at the meeting ____ we start a reading club was adopted.",
      "opts": [
        "A. that; which",
        "B. which; that",
        "C. what; that",
        "D. that; what"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空 put forward 缺宾语，是修饰 suggestion 的定语从句选 which（或 that）；第二空解释建议的具体内容且不缺成分，是同位语从句唯一选 that！"
    },
    {
      "id": "d197",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "辨析 whoever（名从主语）与 no matter who（仅限让步状从）：\n____ wins the coding marathon will get an internship; ____ wins, everyone deserves applause.",
      "opts": [
        "A. No matter who; Whoever",
        "B. Whoever; No matter who",
        "C. Whomever; Whoever",
        "D. Who; Whoever"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "第一空引导主语从句（will get 的主语）只能用 Whoever，禁用 No matter who；第二空逗号隔开作让步状语从句可用 No matter who。"
    },
    {
      "id": "d198",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "辨析 This is why（后接结果）与 This is because（后接原因）：\nHe missed breakfast this morning; that was ____ he felt dizzy, and he felt dizzy ____ his blood sugar dropped.",
      "opts": [
        "A. because; why",
        "B. why; because",
        "C. why; that",
        "D. that; because"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "没吃早饭是因，头晕是果：that was why + 结果（所以头晕）；后半句解释头晕的原因用 because。"
    },
    {
      "id": "d199",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "辨析 doubt 在肯定句与否定句中的宾从连词：\nI seriously doubt ____ the rumor is true, while there is no doubt ____ verified data speaks louder.",
      "opts": [
        "A. that; whether",
        "B. whether; that",
        "C. that; that",
        "D. whether; whether"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "肯定句 doubt（怀疑不确定）后接 whether/if；否定句 no doubt（毫无疑问）后接确定连词 that！"
    },
    {
      "id": "d200",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 the A and the B（两人）与 the A and B（一人兼两职）：\nThe editor and the proofreader ____ discussing the cover, while the founder and CEO ____ abroad today.",
      "opts": [
        "A. is; are",
        "B. are; is",
        "C. are; are",
        "D. is; is"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "两个 the（The editor and the proofreader）指两个人，谓语用复数 are；一个 the（the founder and CEO）指同一人身兼两职，谓语用单数 is！"
    },
    {
      "id": "d201",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 one of + 复数名词 vs. the only one of + 复数名词 后的定从谓语：\nHe is one of the students who ____ praised, and she is the only one of the girls who ____ won full marks.",
      "opts": [
        "A. was; has",
        "B. were; has",
        "C. were; have",
        "D. was; have"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "one of + 复数名词后定从修饰复数 students 用 were；the only one of 后定从修饰单数 the only one 用 has！"
    },
    {
      "id": "d202",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 many + 复数名词 与 many a + 单数名词：\nMany students ____ joined the club, and many a freshman ____ improved spoken English there.",
      "opts": [
        "A. has; have",
        "B. have; has",
        "C. have; have",
        "D. has; has"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "Many + 复数名词配复数 have；many a + 单数可数名词虽表“许多”，语法形式上严格配单数谓语 has！"
    },
    {
      "id": "d203",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3,
      "prompt": "辨析 a large quantity of 与 large quantities of 主谓一致：\nLarge quantities of fresh water ____ wasted daily, whereas a small amount of rain ____ precious in deserts.",
      "opts": [
        "A. is; is",
        "B. are; is",
        "C. is; are",
        "D. are; are"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "quantities of 无论修饰可数或不可数名词，谓语随复数 quantities 一律用复数 are；an amount of + 不可数名词配单数 is。"
    },
    {
      "id": "d204",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 glasses / trousers 裸用与配 a pair of 时的单复数：\nMy reading glasses ____ on the desk, and this new pair of sunglasses ____ UV protection.",
      "opts": [
        "A. is; offer",
        "B. are; offers",
        "C. are; offer",
        "D. is; offers"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "成双名词 glasses 单独作主语用复数 are；前面有 this new pair of 修饰时中心词是单数 pair，谓语用三单 offers！"
    },
    {
      "id": "d205",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 the + 形容词（表一类人复数）与单个抽象概念：\nIn modern society, the elderly ____ well cared for, while the unknown always ____ curious minds.",
      "opts": [
        "A. is; attract",
        "B. are; attracts",
        "C. are; attract",
        "D. is; attracts"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "the elderly（老年人群体 = elderly people）表一类人用复数 are；the unknown（未知事物）表抽象单数概念用三单 attracts。"
    },
    {
      "id": "d206",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析 population 强调整体大小（单数）与部分比例人口（复数）：\nThe population of this town ____ fifty thousand, and sixty percent of the population ____ farmers.",
      "opts": [
        "A. are; is",
        "B. is; are",
        "C. is; is",
        "D. are; are"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "单独问人口总数 The population is... 用单数；分数/百分数修饰 population 指具体居民成员时用复数 are！"
    },
    {
      "id": "d207",
      "type": "confusable",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "辨析单复数同形名词 means（方法/手段）：\nEvery possible means ____ been tried, and all possible means ____ proved effective.",
      "opts": [
        "A. have; has",
        "B. has; have",
        "C. have; have",
        "D. has; has"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "means 单复数同形（永远带 s）：由 Every 修饰时为单数配 has；由 all 修饰时为复数配 have！"
    },
    {
      "id": "d208",
      "type": "confusable",
      "mod": "0",
      "kp": "kp-0-1",
      "diff": 1,
      "prompt": "辨析 other / the other / another / others：\nOne hand holds the test tube while ____ adjusts the burner; would you like ____ five minutes to check?",
      "opts": [
        "A. another; other",
        "B. the other; another",
        "C. others; the other",
        "D. other; another"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "两只手中的“另一只（两者中的另一个）”固定用 one...the other；“额外再多五分钟”用 another + 数字 + 复数名词。"
    },
    {
      "id": "d209",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "辨析 so that（以便/结果）与 in case（以防）：\nSpeak clearly into the microphone ____ the back row can hear, and bring notes ____ you forget key figures.",
      "opts": [
        "A. in case; so that",
        "B. so that; in case",
        "C. unless; so that",
        "D. so that; unless"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "对着话筒清楚讲话“以便后排能听见”（目的）用 so that；带讲稿“以防忘词”用 in case。"
    },
    {
      "id": "d210",
      "type": "confusable",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2,
      "prompt": "辨析 prove 作系动词（主动表结果属性）与及物实义动词：\nThe new revision strategy ____ highly effective after it ____ by three hundred students.",
      "opts": [
        "A. was proved; proved",
        "B. proved; was tested",
        "C. is proved; tested",
        "D. proved; tested"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "prove + 形容词（effective）作连系动词意为“证明是/结果是”，用主动形式 proved 不变被动；后半句被三百名学生测试用被动 was tested。"
    },
    {
      "id": "d211",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "辨析定语从句 the way 后的三种合法引导方式：\nI really admire the way ____ she organizes her vocabulary cards every evening.",
      "opts": [
        "A. which",
        "B. that",
        "C. how",
        "D. by which"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "先行词为 the way 且在从句中作方式状语时，仅限三种合法填法：in which / that / 省略（英语严禁 the way how 连用，单独用 which 也错）！"
    },
    {
      "id": "d212",
      "type": "confusable",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "辨析形容词 hard（努力的/硬的）兼副词 vs. hardly（几乎不）：\nShe works ____ every day, so one can ____ find any careless typo in her reports.",
      "opts": [
        "A. hardly; hard",
        "B. hard; hardly",
        "C. hard; hard",
        "D. hardly; hardly"
      ],
      "ans": 1,
      "hint": "对比两空的及物性、可数单复数或从句成分差异。",
      "exp": "work hard 中 hard 本身就是副词“努力地”；hardly 是频度否定副词“几乎不”，切勿把 hardly 当成“努力地”！"
    },
    {
      "id": "d213",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Because the campus bus",
        "broke down halfway,",
        "so we walked",
        "to the lecture hall."
      ],
      "errIdx": 2,
      "fixOpts": [
        "去掉 so（改为 we walked）",
        "把 broke 改为 was broken",
        "把 walked 改为 walking"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "英语复合句中从属连词 Because 与并列连词 so 绝不能同时连用，保留其一即可。"
    },
    {
      "id": "d214",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "An unexpected fire",
        "was broken out",
        "in the chemical storage",
        "late last night."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 broke out（不及物短语无被动）",
        "改为 has been broken out",
        "改为 breaking out"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "break out（爆发）是不及物短语动词，绝对没有被动语态，须改为一般过去时主动形式 broke out。"
    },
    {
      "id": "d215",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "This rare stamp album",
        "is belonged to",
        "my retired grandfather",
        "in Shenyang."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 belongs to（无被动且无进行时）",
        "改为 is belonging to",
        "改为 was belonged to"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "belong to 既不能用于被动语态，也不能用于进行时，应改为 belongs to。"
    },
    {
      "id": "d216",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "My elder cousin",
        "has joined",
        "the naval fleet",
        "for five years."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 has been in（瞬间动词转延续态）",
        "改为 joined",
        "改为 had joined"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "搭配持续时段 for five years 时，瞬间动词 join 必须转化为延续性状态 has been in（或 has been a member of）。"
    },
    {
      "id": "d217",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "This is the third time",
        "that our choir",
        "won first prize",
        "in the art festival."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 has won（This is the Nth time 配现完）",
        "改为 had won",
        "改为 wins"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "It/This is the first/second/third time that... 从句固定使用现在完成时 has won（若主句是 It was 才用 had won）。"
    },
    {
      "id": "d218",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "We will hold",
        "the picnic by the lake",
        "if it will be sunny",
        "this Sunday."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 if it is sunny（条件状从主将从现）",
        "改为 if it were sunny",
        "改为 unless it will be sunny"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "if 引导真实条件状语从句表将来时必须遵循“主将从现”，把 will be 改为一般现在时 is。"
    },
    {
      "id": "d219",
      "type": "error-fix",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "No sooner had",
        "we sat down",
        "when the lights",
        "went out suddenly."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 than the lights（No sooner 必配 than）",
        "改为 before the lights",
        "改为 as soon as the lights"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "固定搭配：No sooner...than...（Hardly/Scarcely 才配 when/before）。"
    },
    {
      "id": "d220",
      "type": "error-fix",
      "mod": "2",
      "kp": "kp-2-1",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "If I was",
        "in charge of the club,",
        "I would organize",
        "weekly English corners."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 If I were（虚拟条件 be 动词规范用 were）",
        "改为 If I am",
        "改为 If I had been"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "在专升本及正式英语语法中，与现在事实相反的 if 虚拟条件句系动词统一用 were。"
    },
    {
      "id": "d221",
      "type": "error-fix",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 3,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Hadn't the nurse",
        "spotted the allergy,",
        "the patient would have",
        "been in danger."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 Had the nurse not（倒装时 not 不可提前缩写）",
        "改为 If hadn't the nurse",
        "改为 Were the nurse not"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "省略 if 虚拟倒装铁律：否定词 not 必须留在主语之后（Had the nurse not spotted...），绝不可缩写为 Hadn't 放句首！"
    },
    {
      "id": "d222",
      "type": "error-fix",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The dean demanded",
        "that the survey report",
        "is submitted",
        "before Friday noon."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 be submitted（或 should be submitted）",
        "改为 was submitted",
        "改为 will be submitted"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "demand（要求）后的宾语从句使用虚拟语气 (should) + 原形，报告被提交应改为 (should) be submitted。"
    },
    {
      "id": "d223",
      "type": "error-fix",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 3,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "His heavy accent",
        "suggested that",
        "he come from",
        "a coastal town."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 he came from（suggest 表“暗示”用陈述语气）",
        "改为 he should come from",
        "改为 him coming from"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "口音无法发出“建议”，此处 suggested 意为“表明/暗示”，从句必须用陈述语气一般过去时 came from！"
    },
    {
      "id": "d224",
      "type": "error-fix",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "It is high time",
        "that college students",
        "develop independent",
        "critical thinking."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 developed（或 should develop，不可单用原形）",
        "改为 have developed",
        "改为 will develop"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "It is high/about time that 从句只能用一般过去时（developed）或 should develop（should 绝不可省略为原形 develop）。"
    },
    {
      "id": "d225",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-1",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The heavy rain",
        "flooded the avenue,",
        "made morning traffic",
        "extremely slow."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 making morning traffic（无连词用现在分词结果状语）",
        "改为 to make morning traffic",
        "改为 makes morning traffic"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "逗号不能直接连接两个没有连词的谓语动词（flooded 与 made 冲突）；自然造成的结果应改为现在分词 making（或加并列连词 and made）。"
    },
    {
      "id": "d226",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-1",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "My roommate promised",
        "to not play",
        "video games loudly",
        "after ten o'clock."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 not to play（否定词 not 须置于 to 之前）",
        "改为 not playing",
        "改为 don't play"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "非谓语不定式的否定形式必须把 not 放在 to 前面（not to play），避免分裂不定式错误。"
    },
    {
      "id": "d227",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Seeing from",
        "the mountain summit,",
        "the entire harbor",
        "looks breathtaking."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 Seen from（主语 harbor 是“被看”）",
        "改为 Having seen from",
        "改为 To see from"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "分词作状语其逻辑主语必须等于主句主语 the entire harbor；海港是“从山顶被看”，必须改用过去分词 Seen from！"
    },
    {
      "id": "d228",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Every weekend,",
        "she practices to speak",
        "English with",
        "international students."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 practices speaking（practice 后只接 doing）",
        "改为 practices speak",
        "改为 practiced to speak"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "动词 practice / mind / avoid / finish / enjoy / delay 后只能接动名词 doing，不能接不定式 to do。"
    },
    {
      "id": "d229",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "We all look forward",
        "to receive",
        "your constructive feedback",
        "on our draft."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 to receiving（look forward to 中 to 为介词）",
        "改为 for receiving",
        "改为 to be received"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "look forward to 中的 to 是介词而非不定式符号，其后必须接动名词 receiving！"
    },
    {
      "id": "d230",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The factory workers",
        "were made work",
        "twelve hours a day",
        "in the nineteenth century."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 were made to work（使役动词变被动必还原 to）",
        "改为 were making work",
        "改为 made to work"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "make sb. do 变为被动语态 be made 时，原本省略的不定式符号 to 必须还原为 were made to work！"
    },
    {
      "id": "d231",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The conference",
        "being held next month",
        "in Shenyang",
        "will discuss AI ethics."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 to be held next month（将来被动定语用 to be done）",
        "改为 held next month",
        "改为 holding next month"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "next month 为将来时间，being held 仅表“此刻正在被举办”，将来被动后置定语应改为 to be held。"
    },
    {
      "id": "d232",
      "type": "error-fix",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The technical article",
        "is tooabstract",
        "for freshmen",
        "to understand it."
      ],
      "errIdx": 3,
      "fixOpts": [
        "去掉末尾重复宾语 it（改为 to understand）",
        "改为 understanding it",
        "改为 to be understood it"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "在 too...to do 结构中，主语 article 已经是 understand 逻辑上的宾语，不定式后严禁再加代词宾语 it！"
    },
    {
      "id": "d233",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "I still remember",
        "the joyful afternoon",
        "when we spent together",
        "by the sea."
      ],
      "errIdx": 2,
      "fixOpts": [
        "把 when 改为 that 或 which（spent 缺直接宾语）",
        "把 spent 改为 spend",
        "把 when 改为 where"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "及物动词 spent 在定语从句中缺少宾语（spent the afternoon），缺宾语必须用关系代词 that 或 which，不能看时间词盲选 when！"
    },
    {
      "id": "d234",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Is this the museum",
        "which your sister",
        "works as",
        "a volunteer guide?"
      ],
      "errIdx": 1,
      "fixOpts": [
        "把 which 改为 where 或 in which（works 不及物缺地点状语）",
        "把 which 改为 what",
        "把 which 改为 whose"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "从句 works as a volunteer guide 主干完整不缺宾语，缺少地点状语（in the museum），须用关系副词 where 或 in which。"
    },
    {
      "id": "d235",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "She passed the test",
        "on her first attempt,",
        "that made her parents",
        "extremely proud."
      ],
      "errIdx": 2,
      "fixOpts": [
        "把 that 改为 which（逗号后非限定定从禁用 that）",
        "把 that 改为 what",
        "把 that 改为 as if"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "逗号后引导非限定性定语从句指代前文整件事时，严禁使用 that，必须改为 which！"
    },
    {
      "id": "d236",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The professor",
        "about who",
        "we talked just now",
        "teaches constitutional law."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 about whom（介词后指人必用宾格 whom）",
        "改为 about that",
        "改为 about whose"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "关系代词直接置于介词 about 之后指人时，必须使用宾格 whom（禁用 who 和 that）。"
    },
    {
      "id": "d237",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Which is known",
        "to everybody,",
        "the moon orbits",
        "the earth once a month."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 As is known（置于句首表“正如”只能用 As）",
        "改为 That is known",
        "改为 What is known"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "位于句首引导非限定性定语从句表示“正如众所周知”时，只能用 As，不能用 Which（若用主语从句则须写 What is known... is that...）。"
    },
    {
      "id": "d238",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "I admire the way",
        "how she handles",
        "unexpected questions",
        "during debates."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 that she handles 或 in which she handles（禁用 the way how）",
        "改为 which she handles",
        "改为 where she handles"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "英语定语从句先行词为 the way 时，后面只能接 that / in which / 省略，绝对不能接 how！"
    },
    {
      "id": "d239",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Despite of",
        "the freezing wind,",
        "the sanitation workers",
        "cleaned the streets early."
      ],
      "errIdx": 0,
      "fixOpts": [
        "去掉 of（改为 Despite 或改为 In spite of）",
        "改为 Although of",
        "改为 Though"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "常见搭配嫁接错误：despite 本身就是介词（不加 of），in spite of 才带 of！"
    },
    {
      "id": "d240",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The new battery",
        "lasts as three times",
        "long as",
        "the previous model."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 lasts three times as（倍数词必须放在最前面）",
        "改为 lasts three time as",
        "改为 lasts three times longer as"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "倍数同级比较固定语序为“倍数词 + as + 原级 + as”，应改为 three times as long as。"
    },
    {
      "id": "d241",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "A young intern",
        "as she is,",
        "she solved the bug",
        "within ten minutes."
      ],
      "errIdx": 0,
      "fixOpts": [
        "去掉冠词 A（改为 Young intern as she is）",
        "把 as 改为 while",
        "把 is 改为 was"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "as 引导让步状语从句将单数可数名词表语提前倒装时，名词前必须省略不定冠词 a/an！"
    },
    {
      "id": "d242",
      "type": "error-fix",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Only when you",
        "practice writing",
        "you can spot",
        "your grammar blind spots."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 can you spot（Only+状从句首触发主句部分倒装）",
        "改为 did you spot",
        "改为 you will spot"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "Only + 状语从句置于句首时，后面的主句必须部分倒装，将 can 提至 you 之前（can you spot）。"
    },
    {
      "id": "d243",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "If the flight",
        "will take off on time",
        "remains uncertain",
        "due to heavy snow."
      ],
      "errIdx": 0,
      "fixOpts": [
        "把 If 改为 Whether（句首主语从句禁用 If）",
        "把 If 改为 That",
        "把 If 改为 What"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "句首引导主语从句表示“是否”时，只能用 Whether，绝对不能用 If！"
    },
    {
      "id": "d244",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "All that",
        "she said at the forum",
        "proved what",
        "preparation is crucial."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 proved that（宾从成分完整不缺主宾，禁用 what）",
        "改为 proved which",
        "改为 proved whether"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "preparation is crucial 是完整的主系表句，不缺任何名词性成分，故 proved 后宾语从句应填连词 that 而非 what。"
    },
    {
      "id": "d245",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Could you tell me",
        "how much does",
        "this bilingual dictionary",
        "cost today?"
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 how much this bilingual dictionary costs（还原陈述语序）",
        "改为 how much did",
        "改为 what does"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "Could you tell me 后接宾语从句，必须去掉助动词 does 并将三单词尾还原给实义动词 costs，保持陈述语序！"
    },
    {
      "id": "d246",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The reason why",
        "the bridge vibrated",
        "was because",
        "strong crosswinds hit it."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 was that（The reason why...is/was 后表从禁用 because）",
        "改为 was why",
        "改为 was which"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "主语为 The reason 时，系动词 is/was 后的表语从句必须用 that 引导，避免与 reason 语义重复而禁用 because。"
    },
    {
      "id": "d247",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "No matter who",
        "breaks the traffic law",
        "should receive",
        "equal punishment."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 Whoever（引导主语从句禁用 No matter who）",
        "改为 Whomever",
        "改为 Anyone"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "No matter who 只能引导让步状语从句；此处充当整句主语（should receive 的主语），必须改为 Whoever（= Anyone who）！"
    },
    {
      "id": "d248",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "To master",
        "five hundred grammar items",
        "require patience",
        "and daily review."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 requires patience（单个不定式短语作主语谓语用单数）",
        "改为 are requiring patience",
        "改为 have required patience"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "单个不定式短语 To master... 作主语时视为单数概念，一般现在时谓语须加 -s 改为 requires。"
    },
    {
      "id": "d249",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The professor,",
        "as well as his students,",
        "were invited to",
        "the national gala."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 was invited to（as well as 就远看单数 professor）",
        "改为 have been invited to",
        "改为 are invited to"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "as well as 连接成分遵循“就远原则”，谓语单复数由最前面的单数主语 The professor 决定，应改为 was invited to。"
    },
    {
      "id": "d250",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The number of",
        "shared bicycles on campus",
        "have decreased",
        "this semester."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 has decreased（the number of 中心词为单数 number）",
        "改为 are decreasing",
        "改为 were decreased"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "the number of 意为“……的数量”，核心主语是单数名词 number，助动词必须用单数 has！"
    },
    {
      "id": "d251",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Ten thousand yuan",
        "are a generous scholarship",
        "for an undergraduate",
        "research project."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 is a generous scholarship（金钱/时间/距离作整体用单数）",
        "改为 were a generous scholarship",
        "改为 have been a generous scholarship"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "表示金额、时间、距离、重量的复数名词作主语表示一个整体数额概念时，谓语动词用单数 is。"
    },
    {
      "id": "d252",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Good news",
        "have arrived from",
        "the provincial exam board",
        "this morning."
      ],
      "errIdx": 1,
      "fixOpts": [
        "改为 has arrived from（news 为不可数名词，永用单数）",
        "改为 are arriving from",
        "改为 were arrived from"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "news 虽然以 -s 结尾，却是严格不可数名词，谓语助动词必须用单数 has！"
    },
    {
      "id": "d253",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Every teacher",
        "and every student",
        "know the fire",
        "evacuation route well."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 knows the fire（every A and every B 谓语一律单数）",
        "改为 are knowing the fire",
        "改为 have known the fire"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "由 each 或 every 修饰的并列单数名词作主语时，谓语动词严格使用第三人称单数 knows。"
    },
    {
      "id": "d254",
      "type": "error-fix",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "She is the only one",
        "of the candidates",
        "who have passed",
        "all three oral rounds."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 who has passed（the only one 锁定单数先行词）",
        "改为 whom has passed",
        "改为 which has passed"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "one 前有 the only 修饰时，定语从句修饰的是单数 the only one 而非复数 candidates，助动词须改为单数 has！"
    },
    {
      "id": "d255",
      "type": "error-fix",
      "mod": "0",
      "kp": "kp-0-1",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "Between you and I,",
        "consistent review beats",
        "last-minute cramming",
        "every single time."
      ],
      "errIdx": 0,
      "fixOpts": [
        "改为 Between you and me（介词 Between 后代词须用宾格 me）",
        "改为 Between yourself and I",
        "改为 Among you and I"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "介词 between 后的并列人称代词均为介词宾语，第一人称必须用宾格 me（Between you and me），切勿误用主格 I！"
    },
    {
      "id": "d256",
      "type": "error-fix",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "prompt": "点击找出句中有语法错误的一处并选择标准修正方案：",
      "segments": [
        "The freshly baked bread",
        "in the campus bakery",
        "smells wonderfully",
        "every morning."
      ],
      "errIdx": 2,
      "fixOpts": [
        "改为 smells wonderful（感官系动词后须接形容词作表语）",
        "改为 is smelled wonderful",
        "改为 smells wonder"
      ],
      "fixAns": 0,
      "hint": "重点排查连词冗余、无被动词、主谓单复数、非谓语主被动或从句语序。",
      "exp": "smell / taste / sound / look / feel 作感官连系动词时不用被动且后接形容词（wonderful）作表语，不能用副词 wonderfully！"
    },
    {
      "id": "d257",
      "type": "translation",
      "mod": "0",
      "kp": "kp-0-3",
      "diff": 1,
      "cn": "这套语法图解让复杂的从句变得清晰易懂。（SVOC 宾语补足语句型）",
      "scaffold": "语法骨架：主语 + make + 宾语 + 形容词宾补（切勿误用副词作宾补）",
      "opts": [
        "A. This set of grammar diagrams makes complex clauses clear and easy to grasp.",
        "B. This set of grammar diagrams make complex clauses clearly and easily to grasp.",
        "C. This set of grammar diagrams makes complex clauses clearly to grasp."
      ],
      "ans": 0,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "This set 为单数主语配 makes；make + 宾语 + 形容词宾补 clear and easy to grasp。"
    },
    {
      "id": "d258",
      "type": "translation",
      "mod": "0",
      "kp": "kp-0-4",
      "diff": 1,
      "cn": "这本双语词典里的例句多么地道实用啊！（How 感叹句）",
      "scaffold": "语法骨架：How + 形容词 + 主语 + 系动词!",
      "opts": [
        "A. What authentic and practical the examples in this bilingual dictionary are!",
        "B. How authentic and practical the examples in this bilingual dictionary are!",
        "C. How authentic and practical are the examples in this bilingual dictionary!"
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "修饰并列形容词用 How，且感叹句后半部分必须保持“主语 + 系动词 are”陈述语序！"
    },
    {
      "id": "d259",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-1",
      "diff": 1,
      "cn": "昨晚八点停电时，我正在电脑上整理错题笔记。（过去进行时 + when）",
      "scaffold": "语法骨架：I was doing sth. when + 一般过去时从句",
      "opts": [
        "A. I organized my mistake notes on the computer when the power went out at 8 last night.",
        "B. I was organizing my mistake notes on the computer when the power went out at 8 last night.",
        "C. I had organized my mistake notes on the computer when the power went out at 8 last night."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "过去具体时刻正在进行的动作被突然停电打断，主句用过去进行时 was organizing。"
    },
    {
      "id": "d260",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 1,
      "cn": "一旦你养成了晨读习惯，你的语感就会稳步提升。（once 主将从现）",
      "scaffold": "语法骨架：Once + 一般现在时从句, 主句 + will do",
      "opts": [
        "A. Once you will form the habit of morning reading, your language sense improves steadily.",
        "B. Once you form the habit of morning reading, your language sense will improve steadily.",
        "C. Once you formed the habit of morning reading, your language sense will improve steadily."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "once 引导时间/条件状语从句遵循“主将从现”：从句用一般现在时 form，主句用 will improve。"
    },
    {
      "id": "d261",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-2",
      "diff": 2,
      "cn": "他刚把实验报告交上去，就发现漏写了一个单位。（Hardly...when 倒装）",
      "scaffold": "语法骨架：Hardly had + 主语 + done ... when + 主语 + 过去式",
      "opts": [
        "A. Hardly did he hand in the lab report than he noticed a missing unit.",
        "B. Hardly had he handed in the lab report when he noticed a missing unit.",
        "C. Hardly he had handed in the lab report when he noticed a missing unit."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "Hardly 置于句首须用过去完成时部分倒装 Hardly had he handed in，并固定搭配连词 when。"
    },
    {
      "id": "d262",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "cn": "这是我们学院第三次举办全省英语演讲决赛。（This is the third time + 现完）",
      "scaffold": "语法骨架：This is the + 序数词 + time that + 主语 + has/have done",
      "opts": [
        "A. This is the third time that our college hosted the provincial English speech final.",
        "B. This is the third time that our college has hosted the provincial English speech final.",
        "C. This is the third time that our college will host the provincial English speech final."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "This is the Nth time that 从句固定搭配现在完成时 has hosted。"
    },
    {
      "id": "d263",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "cn": "到明年六月毕业时，她将已读完五十本英文原版书。（By + 将来时间 + 将完）",
      "scaffold": "语法骨架：By the time + 一般现在时表将来, 主句 + will have done",
      "opts": [
        "A. By the time she graduates next June, she will have read fifty original English books.",
        "B. By the time she will graduate next June, she will read fifty original English books.",
        "C. By the time she graduates next June, she has read fifty original English books."
      ],
      "ans": 0,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "By the time 从句用一般现在时 graduates 表将来，主句用将来完成时 will have read。"
    },
    {
      "id": "d264",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-3",
      "diff": 2,
      "cn": "这位老教授离开家乡已经三十年了，依然乡音未改。（leave 转延续状态 be away from）",
      "scaffold": "语法骨架：has been away from + 地点 + for thirty years",
      "opts": [
        "A. The old professor has left his hometown for thirty years, yet he still keeps his accent.",
        "B. The old professor has been away from his hometown for thirty years, yet he still keeps his accent.",
        "C. The old professor left his hometown for thirty years, yet he still keeps his accent."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "瞬间动词 leave 肯定完成时不能直接配 for thirty years，须转化为延续状态 has been away from。"
    },
    {
      "id": "d265",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 1,
      "cn": "这支钢笔写起来非常顺滑，很多书法爱好者都推荐它。（主动形式表被动属性）",
      "scaffold": "语法骨架：This fountain pen + writes smoothly（不用 is written）",
      "opts": [
        "A. This fountain pen is written very smoothly, so many calligraphy lovers recommend it.",
        "B. This fountain pen writes very smoothly, so many calligraphy lovers recommend it.",
        "C. This fountain pen has been written very smoothly, so many calligraphy lovers recommend it."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "write/wash/sell/lock 配副词 smoothly/easily/well 描述事物内在性能时，用主动形式表被动义。"
    },
    {
      "id": "d266",
      "type": "translation",
      "mod": "1",
      "kp": "kp-1-4",
      "diff": 2,
      "cn": "目前旧体育馆正在进行翻修，预计下个月重新开放。（现在进行时被动语态）",
      "scaffold": "语法骨架：is being renovated at present",
      "opts": [
        "A. The old gymnasium is renovating at present and is expected to reopen next month.",
        "B. The old gymnasium is being renovated at present and is expected to reopen next month.",
        "C. The old gymnasium has renovated at present and is expected to reopen next month."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "at present 表当前正在进行，体育馆是“被翻修”，用现在进行时被动语态 is being renovated。"
    },
    {
      "id": "d267",
      "type": "translation",
      "mod": "2",
      "kp": "kp-2-1",
      "diff": 2,
      "cn": "如果昨晚我提前备份了文档，今天早上就不会重敲两小时了。（错综混合虚拟语气）",
      "scaffold": "语法骨架：If + had done (昨晚过去), 主句 + wouldn't have/wouldn't be...（注意今早若已发生或此刻正在重敲：此处“今天现在就不必正在重敲”用 wouldn't be retyping now）",
      "opts": [
        "A. If I backed up the file last night, I wouldn't be retyping it for two hours right now.",
        "B. If I had backed up the file last night, I wouldn't be retyping it right now.",
        "C. If I had backed up the file last night, I won't retype it right now."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "从句 last night 对过去虚拟用 had backed up；主句 right now 对现在状态虚拟用 wouldn't be retyping。"
    },
    {
      "id": "d268",
      "type": "translation",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 3,
      "cn": "万一明早航班因大雾延误，请立刻改乘高铁。（Should 省略 if 虚拟倒装）",
      "scaffold": "语法骨架：Should + 主语 + 动词原形..., 祈使句",
      "opts": [
        "A. Should tomorrow morning's flight be delayed by fog, take the high-speed train immediately.",
        "B. Would tomorrow morning's flight be delayed by fog, take the high-speed train immediately.",
        "C. Should tomorrow morning's flight delayed by fog, take the high-speed train immediately."
      ],
      "ans": 0,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "省略 if 后将助动词 Should 提至句首，其后接被动原形 be delayed。"
    },
    {
      "id": "d269",
      "type": "translation",
      "mod": "2",
      "kp": "kp-2-3",
      "diff": 2,
      "cn": "安全规程要求所有实验人员进入无菌室前必须穿防护服。（require 被动/主动虚拟）",
      "scaffold": "语法骨架：require that + 主语 + (should) wear",
      "opts": [
        "A. Safety rules require that every researcher wears protective clothing before entering the cleanroom.",
        "B. Safety rules require that every researcher wear protective clothing before entering the cleanroom.",
        "C. Safety rules require that every researcher wore protective clothing before entering the cleanroom."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "require 后的宾语从句触发 (should) + 动词原形虚拟，单数主语 every researcher 后直接用原形 wear！"
    },
    {
      "id": "d270",
      "type": "translation",
      "mod": "2",
      "kp": "kp-2-4",
      "diff": 2,
      "cn": "要不是消防员及时赶到，那座古建筑可能已被大火烧毁。（But for 含蓄虚拟）",
      "scaffold": "语法骨架：But for + 名词短语, 主句 + might/would have been destroyed",
      "opts": [
        "A. But for the firefighters' timely arrival, the ancient building might be destroyed.",
        "B. But for the firefighters' timely arrival, the ancient building might have been destroyed.",
        "C. Without the firefighters' timely arrival, the ancient building had been destroyed."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "叙述过去已获救的事件（对过去虚拟），But for 短语后的主句须用 might have been destroyed。"
    },
    {
      "id": "d271",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "cn": "为了不打扰室友休息，他戴上耳机听英语听力。（不定式否定作目的状语）",
      "scaffold": "语法骨架：In order not to disturb / Not to disturb..., 主句",
      "opts": [
        "A. In order to not disturb his roommates, he put on headphones for listening practice.",
        "B. In order not to disturb his roommates, he put on headphones for listening practice.",
        "C. So as not to disturbing his roommates, he put on headphones for listening practice."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "in order not to do sth. 置于句首表否定目的，not 必须位于 to 之前（so as to 一般不放句首且接原形）。"
    },
    {
      "id": "d272",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "cn": "从山顶往下望，海湾里的帆船宛如点点白鸥。（过去分词 vs 现在分词逻辑主语甄别）",
      "scaffold": "语法骨架：主句主语是 sailboats（帆船是“被看”！），故句首用 Seen from...",
      "opts": [
        "A. Seeing from the hilltop, the sailboats in the bay look like white seagulls.",
        "B. Seen from the hilltop, the sailboats in the bay look like white seagulls.",
        "C. Having seen from the hilltop, the sailboats in the bay look like white seagulls."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "主句主语 the sailboats 与 see 是被动关系，必须用 Seen from the hilltop（若主语是 we 才用 Seeing）。"
    },
    {
      "id": "d273",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-2",
      "diff": 2,
      "cn": "把整本教材仔细梳理两遍之后，她胸有成竹地走进了考场。（现在分词完成式）",
      "scaffold": "语法骨架：Having reviewed..., she walked into...",
      "opts": [
        "A. Reviewed the entire textbook twice, she walked into the exam hall with confidence.",
        "B. Having reviewed the entire textbook twice, she walked into the exam hall with confidence.",
        "C. To review the entire textbook twice, she walked into the exam hall with confidence."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "“梳理完两遍”发生在“进考场”之前，且主语 she 主动发出，句首用 Having reviewed。"
    },
    {
      "id": "d274",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "cn": "许多大一新生起初不习惯全英文授课，但很快就能适应。（be used to doing）",
      "scaffold": "语法骨架：are not used to attending / being taught in...",
      "opts": [
        "A. Many freshmen are not used to attend lectures entirely in English at first, but adapt quickly.",
        "B. Many freshmen are not used to attending lectures entirely in English at first, but adapt quickly.",
        "C. Many freshmen used not to attending lectures entirely in English at first, but adapt quickly."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "be used to 表示“习惯于”，其中 to 为介词，后接动名词 attending。"
    },
    {
      "id": "d275",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "cn": "实验室的通风设备需要每周检查一次。（need doing = need to be done）",
      "scaffold": "语法骨架：物作主语 + needs checking / needs to be checked",
      "opts": [
        "A. The ventilation equipment in the laboratory needs to check once a week.",
        "B. The ventilation equipment in the laboratory needs checking once a week.",
        "C. The ventilation equipment in the laboratory need checking once a week."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "equipment 不可数配单数 needs，且物作主语配动名词 checking 主动形式表被动（或 to be checked）。"
    },
    {
      "id": "d276",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "cn": "明年将在我们校区投入使用的智慧图书馆拥有两千个座位。（将来被动后置定语）",
      "scaffold": "语法骨架：The smart library + to be put into use next year + has...",
      "opts": [
        "A. The smart library being put into use on our campus next year has 2,000 seats.",
        "B. The smart library to be put into use on our campus next year has 2,000 seats.",
        "C. The smart library put into use on our campus next year has 2,000 seats."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "next year 锁定将来且图书馆“被投入使用”，用不定式被动式 to be put into use 作后置定语。"
    },
    {
      "id": "d277",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 3,
      "cn": "由于还有三章语法没复习完，他决定今晚不去参加聚会了。（with + 宾语 + to do）",
      "scaffold": "语法骨架：With three grammar chapters + to review（待复习尚未完成）",
      "opts": [
        "A. With three grammar chapters reviewed, he decided not to go to the party tonight.",
        "B. With three grammar chapters to review, he decided not to go to the party tonight.",
        "C. With three grammar chapters reviewing, he decided not to go to the party tonight."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "“还有三章待复习（将来要做的动作）”在 with 复合结构中固定使用带 to 不定式主动式 to review！"
    },
    {
      "id": "d278",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "cn": "刚才和你握手的那位学者就是这本词典的主编。（whom/who 定语从句）",
      "scaffold": "语法骨架：The scholar + with whom you shook hands / who shook hands with you",
      "opts": [
        "A. The scholar with who you shook hands just now is the chief editor of this dictionary.",
        "B. The scholar with whom you shook hands just now is the chief editor of this dictionary.",
        "C. The scholar whom shook hands with you just now is the chief editor of this dictionary."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "介词 with 提前时，指人关系代词必须用宾格 whom（with whom you shook hands）。"
    },
    {
      "id": "d279",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-1",
      "diff": 2,
      "cn": "我们租了一间推开窗就能看到大海的阳光民宿。（whose + 名词定从）",
      "scaffold": "语法骨架：a sunny guesthouse + whose window faces the sea",
      "opts": [
        "A. We rented a sunny guesthouse which window faces the open sea.",
        "B. We rented a sunny guesthouse whose window faces the open sea.",
        "C. We rented a sunny guesthouse where window faces the open sea."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "whose 既可指人也可指物，“民宿的窗户”用 whose window（无冠词）作从句主语。"
    },
    {
      "id": "d280",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "cn": "这正是我找了整整一周的那本绝版语法参考书。（the very + 名词 + that 定从）",
      "scaffold": "语法骨架：This is the very + 名词 + that I have been looking for",
      "opts": [
        "A. This is the very out-of-print grammar book which I have been looking for all week.",
        "B. This is the very out-of-print grammar book that I have been looking for all week.",
        "C. This is the very out-of-print grammar book what I have been looking for all week."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "先行词受 the very（正是那个）修饰时，专升本定语从句标准连接词选 that（且 look for 的介词 for 不可丢）。"
    },
    {
      "id": "d281",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 2,
      "cn": "正如老师反复强调的，审题时先找时间词和连词能少踩一半坑。（As 句首非限定定从）",
      "scaffold": "语法骨架：As our teacher repeatedly emphasizes, ...",
      "opts": [
        "A. Which our teacher repeatedly emphasizes, spotting time words first avoids half the traps.",
        "B. As our teacher repeatedly emphasizes, spotting time words first avoids half the traps.",
        "C. What our teacher repeatedly emphasizes, spotting time words first avoids half the traps."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "置于句首并用逗号与主句隔开表“正如……”，唯一选关系代词 As。"
    },
    {
      "id": "d282",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-2",
      "diff": 3,
      "cn": "辩论已经到了双方都必须拿出确凿数据来支撑观点的阶段。（抽象地点 stage + where）",
      "scaffold": "语法骨架：has reached a stage + where both sides must...",
      "opts": [
        "A. The debate has reached a stage which both sides must present solid data.",
        "B. The debate has reached a stage where both sides must present solid data.",
        "C. The debate has reached a stage when both sides must present solid data."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "stage / point / situation / case 表抽象阶段或处境，从句主谓宾完整缺状语，选关系副词 where。"
    },
    {
      "id": "d283",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "cn": "这座新建高铁站候车厅的面积是老站候车厅的四倍。（倍数 + the size of）",
      "scaffold": "语法骨架：is four times + the size of...",
      "opts": [
        "A. The waiting hall of the new station is four times as the size of the old one.",
        "B. The waiting hall of the new station is four times the size of the old one.",
        "C. The waiting hall of the new station is the size four times of the old one."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "倍数名词表达公式：倍数词（four times）+ the size/area/length of + 比较对象。"
    },
    {
      "id": "d284",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "cn": "直到亲自动手做了一遍实验，学生们才真正理解这条物理定律。（Not until 句首倒装）",
      "scaffold": "语法骨架：Not until they did the experiment themselves + did the students...",
      "opts": [
        "A. Not until they did the experiment themselves the students truly understood this physical law.",
        "B. Not until they did the experiment themselves did the students truly understand this physical law.",
        "C. Not until did they do the experiment themselves the students truly understood this physical law."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "注意“主倒从不倒”：Not until 从句保持正常语序（they did），主句部分倒装（did the students truly understand）！"
    },
    {
      "id": "d285",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 3,
      "cn": "尽管她很年轻，却已经带领团队攻克了三项技术难题。（Young as she is 让步倒装）",
      "scaffold": "语法骨架：形容词 Young + as + 主语 she + 系动词 is",
      "opts": [
        "A. As young she is, she has already led the team to overcome three technical bottlenecks.",
        "B. Young as she is, she has already led the team to overcome three technical bottlenecks.",
        "C. Although young as she is, she has already led the team to overcome three technical bottlenecks."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "形容词表语 Young 提至 as 前构成让步倒装（切勿在前面再叠加 Although）。"
    },
    {
      "id": "d286",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "cn": "只有把错题按错因归类，我们才能避免犯同样的错误。（Only + by doing 句首倒装）",
      "scaffold": "语法骨架：Only by grouping mistakes by cause + can we avoid...",
      "opts": [
        "A. Only by grouping mistakes by cause we can avoid making the same errors.",
        "B. Only by grouping mistakes by cause can we avoid making the same errors.",
        "C. Only by grouping mistakes by cause can we avoid to make the same errors."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "Only + 方式状语置句首触发主句倒装 can we avoid，且 avoid 后必须接动名词 making！"
    },
    {
      "id": "d287",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "cn": "令全场观众赞叹不已的是这位盲人钢琴家精准的触键。（What 主语从句）",
      "scaffold": "语法骨架：What amazed the entire audience + was...",
      "opts": [
        "A. That amazed the entire audience was the blind pianist's precise touch.",
        "B. What amazed the entire audience was the blind pianist's precise touch.",
        "C. Which amazed the entire audience was the blind pianist's precise touch."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "句首主语从句缺少主语（什么事令观众赞叹），必须用连接代词 What。"
    },
    {
      "id": "d288",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-1",
      "diff": 2,
      "cn": "我们认为大学生掌握基本的数据分析技能很有必要。（think it + adj. + for sb. to do）",
      "scaffold": "语法骨架：We think + it + necessary + for college students to master...",
      "opts": [
        "A. We think that necessary for college students to master basic data analysis skills.",
        "B. We think it necessary for college students to master basic data analysis skills.",
        "C. We think it is necessary of college students to master basic data analysis skills."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "think + 形式宾语 it + 形容词宾补 necessary + for sb. to do sth. 真正宾语。"
    },
    {
      "id": "d289",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "cn": "你能告诉我昨晚是谁最后一个离开语音室的吗？（连接代词 who 本身作主语）",
      "scaffold": "语法骨架：who 本身就是从句主语，后面直接跟谓语 was the last...",
      "opts": [
        "A. Could you tell me who the last person was to leave the language lab last night?",
        "B. Could you tell me who was the last person to leave the language lab last night?",
        "C. Could you tell me whom was the last person to leave the language lab last night?"
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "当疑问词 who 在宾语从句中直接充当主语（谁是最后离开的人）时，语序天然就是 who + 系动词 was + 表语！"
    },
    {
      "id": "d290",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "cn": "许多初学者经常掉进这个陷阱的原因是他们只背口诀不看语境。（The reason why...is that）",
      "scaffold": "语法骨架：The reason why beginners fall into this trap + is that...",
      "opts": [
        "A. The reason why many beginners fall into this trap is because they memorize tips without context.",
        "B. The reason why many beginners fall into this trap is that they memorize tips without context.",
        "C. The reason which many beginners fall into this trap is that they memorize tips without context."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "固定黄金句式 The reason why... is that...，从句主干完整用 why，表语从句必用 that。"
    },
    {
      "id": "d291",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "cn": "我校研发的新型环保材料获奖的消息令全院师生倍感振奋。（同位语从句 that）",
      "scaffold": "语法骨架：The news + that our new eco-friendly material won the award + cheered...",
      "opts": [
        "A. The news which our new eco-friendly material won the award cheered the whole school.",
        "B. The news that our new eco-friendly material won the award cheered the whole school.",
        "C. The news what our new eco-friendly material won the award cheered the whole school."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "从句成分完整且具体揭示 news 的内容，属于同位语从句，唯一使用连词 that。"
    },
    {
      "id": "d292",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-2",
      "diff": 2,
      "cn": "凡是报名参加周末模考的同学都可以在周日晚上查看逐题解析。（Whoever 主语从句）",
      "scaffold": "语法骨架：Whoever signs up for... + can check...",
      "opts": [
        "A. No matter who signs up for the weekend mock exam can check the item-by-item key on Sunday night.",
        "B. Whoever signs up for the weekend mock exam can check the item-by-item key on Sunday night.",
        "C. Whomever signs up for the weekend mock exam can check the item-by-item key on Sunday night."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "引导主语从句且在从句中作 signs up 的主语，必须用主格 Whoever（禁用 No matter who）。"
    },
    {
      "id": "d293",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "cn": "张教授连同他的四名博士生目前正在青海考察盐湖生态。（together with 就远原则）",
      "scaffold": "语法骨架：Professor Zhang, together with..., + is investigating...",
      "opts": [
        "A. Professor Zhang, together with his four doctoral students, are investigating salt lakes in Qinghai.",
        "B. Professor Zhang, together with his four doctoral students, is investigating salt lakes in Qinghai.",
        "C. Professor Zhang, together with his four doctoral students, have investigated salt lakes in Qinghai."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "together with 遵循就远原则，单数主语 Professor Zhang 锁定单数现在进行时 is investigating。"
    },
    {
      "id": "d294",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "cn": "要么是你，要么是班长需要在五点前把考勤表送到教务处。（Either...or 就近原则）",
      "scaffold": "语法骨架：Either you or the class monitor + needs to deliver...",
      "opts": [
        "A. Either you or the class monitor need to deliver the attendance sheet before five.",
        "B. Either you or the class monitor needs to deliver the attendance sheet before five.",
        "C. Either you or the class monitor are needing to deliver the attendance sheet before five."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "either...or 遵循就近原则，靠近谓语的主语是单数 the class monitor，谓语用三单 needs。"
    },
    {
      "id": "d295",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 2,
      "cn": "近三年来，报考专升本计算机专业的学生数量显著增长。（the number of 单数）",
      "scaffold": "语法骨架：The number of students applying for... + has grown significantly",
      "opts": [
        "A. The number of students applying for computer science have grown significantly in the past three years.",
        "B. The number of students applying for computer science has grown significantly in the past three years.",
        "C. A number of students applying for computer science has grown significantly in the past three years."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "表达“学生的数量增长”必须用 The number of...，且单数核心词 number 配单数现在完成时 has grown。"
    },
    {
      "id": "d296",
      "type": "translation",
      "mod": "5",
      "kp": "kp-5-3",
      "diff": 3,
      "cn": "这是本周唯一一部获得所有评委一致满分的学生短片。（the only one of + 单数定从）",
      "scaffold": "语法骨架：one of the student short films... vs the only one of... + that has received",
      "opts": [
        "A. This is the only one of the student short films that have received full marks from all judges.",
        "B. This is the only one of the student short films that has received full marks from all judges.",
        "C. This is the only one of the student short films which have received full marks from all judges."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "the only one of + 复数名词后，定语从句受 the only 制约选 that 且谓语严格用单数 has received！"
    },
    {
      "id": "d297",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-4",
      "diff": 2,
      "cn": "正是昨天那场突如其来的降雪让整座校园银装素裹。（It was...that 强调主语）",
      "scaffold": "语法骨架：It was + the sudden snowfall yesterday + that covered...",
      "opts": [
        "A. It was the sudden snowfall yesterday which covered the entire campus in silver.",
        "B. It was the sudden snowfall yesterday that covered the entire campus in silver.",
        "C. That was the sudden snowfall yesterday that covered the entire campus in silver."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "It is/was...that 强调句型强调物（the sudden snowfall）时连接词必须用 that（不用 which）。"
    },
    {
      "id": "d298",
      "type": "translation",
      "mod": "4",
      "kp": "kp-4-3",
      "diff": 2,
      "cn": "无论语法题表面看起来多复杂，只要拆清主干就能迎刃而解。（However + adj. + 主 + 谓）",
      "scaffold": "语法骨架：However complicated a grammar item looks（切勿写 However a complicated...）",
      "opts": [
        "A. However a grammar item looks complicated, analyzing its trunk solves it.",
        "B. However complicated a grammar item looks, analyzing its trunk solves it.",
        "C. Whatever complicated a grammar item looks, analyzing its trunk solves it."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "however 引导让步状语从句修饰形容词时，必须紧贴被修饰形容词：However + adj./adv. + 主语 + 谓语！"
    },
    {
      "id": "d299",
      "type": "translation",
      "mod": "3",
      "kp": "kp-3-3",
      "diff": 2,
      "cn": "为了保护古籍纸张，档案馆禁止访客使用闪光灯拍照。（forbid sb. to do / forbid doing）",
      "scaffold": "语法骨架：forbids visitors to use flash / forbids using flash",
      "opts": [
        "A. To protect ancient pages, the archive forbids visitors using flash photography.",
        "B. To protect ancient pages, the archive forbids visitors to use flash photography.",
        "C. To protect ancient pages, the archive forbids to use flash photography."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "forbid 同 allow/advise/permit 规则完全一致：无宾语接 forbid doing，带宾语 visitors 须接 forbid sb. to do！"
    },
    {
      "id": "d300",
      "type": "translation",
      "mod": "2",
      "kp": "kp-2-2",
      "diff": 2,
      "cn": "他讲起那次南极科考细节来，简直就像自己亲身去过一样。（as if + 过去完成虚拟）",
      "scaffold": "语法骨架：talked about... as if he + had been there himself",
      "opts": [
        "A. He described the Antarctic expedition in detail as if he went there himself.",
        "B. He described the Antarctic expedition in detail as if he had been there himself.",
        "C. He described the Antarctic expedition in detail as if he were going there himself."
      ],
      "ans": 1,
      "hint": "对照语法骨架核查从句时态、主谓单复数与倒装语序。",
      "exp": "实际并未去过（与过去经历相反），as if 方式状语从句须往过去退一步使用过去完成时 had been。"
    }
  ]
};
