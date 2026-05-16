// 《思考,快与慢》Ch.11 (锚定) — sample chapter for psychology-mini example.

const CHAPTERS = [
  {
    id: 1,
    part: '第二部分 · 启发法与偏差',
    title: '锚定效应',
    oneLine: '哪怕你明知道一个数字是随机的、和问题无关,它仍然会拖偏你后续的估计。',
    notes: [
      {
        type: 'insight',
        title: '锚定不是"被说服",是"被启动"',
        body: 'Kahneman 强调:锚定不是受试者"觉得这个数字有道理"才往那边偏。即使实验里明确告诉他们"锚是转盘转出的随机数,和真实答案无关",平均估计依然显著向锚拖偏。这是 System 1 的自动反应,意识层面的"理性"完全压不住。'
      },
      {
        type: 'data',
        title: 'Tversky 1974 经典数据',
        body: '受试者先看转盘转出的数(10 或 65),再估"联合国成员国中非洲国家占比"。低锚组中位数 25%,高锚组中位数 45% —— 仅仅是看一个数字,平均答案就差了 20 个百分点。'
      },
      {
        type: 'case',
        title: '法官也会被锚定',
        body: 'Englich & Mussweiler (2001) 让真正的德国法官读完一份盗窃案卷宗,然后投骰子(其实是受控的),再问"你会判几个月"。骰子点数大的法官平均判 8 个月,点数小的判 5 个月。司法系统里所谓的"专业判断",在统计上同样被锚定影响。'
      },
      {
        type: 'framework',
        title: '锚定的两种机制',
        body: '① 调整不足(Tversky & Kahneman):人从锚出发向真实方向调整,但总是停得过早。 ② 选择性提取(Mussweiler):锚激活了大脑中跟锚一致的信息,后续判断基于这些被偏置的信息。两个机制不互斥,共同作用。'
      },
      {
        type: 'warning',
        title: '商业谈判 / 房产标价 / 薪酬都在 anchoring',
        body: '卖家先开高价 → 买家心理"基线"被锚定 → 即使砍到一半,成交价也比"中性谈判"高。所以先报价几乎永远有利。作为买方,看到对方报价后如果你知道自己被锚定了,可以刻意"算"一个独立的合理价位 —— 但这需要 System 2 强烈介入。'
      },
      {
        type: 'quote',
        title: 'Kahneman 的总结',
        body: '"Any number that you are asked to consider as a possible solution to an estimation problem will induce an anchoring effect." (任何被要求"考虑为可能答案"的数,都会引发锚定效应。)'
      }
    ],
    twist: {
      hook: '"我知道锚是随机的,所以它影响不了我" — 错。',
      body: '即使你被明确告知锚是随机数,即使你是相关领域的专家(法官、房产经纪人、统计学家),锚定效应都没有消失。Kahneman 自己也承认:他无法在自己身上完全消除锚定。',
      quiz: {
        q: '关于锚定效应,以下哪条结论经过 50 年实验复现仍然成立?',
        options: [
          { t: '只对未受过教育的人有效,专家不受影响',                          correct: false },
          { t: '一旦受试者被告知"锚是随机的",效应就消失了',                    correct: false },
          { t: '即使锚是随机的、受试者也知情、即使是专家,锚定效应仍然存在',     correct: true  }
        ],
        why: '50 年的复现研究(包括对法官、医生、房产经纪、统计学家的研究)都显示:意识到锚的存在并不能让你免疫,因为锚定主要走 System 1 的自动通路。这是为什么 Kahneman 说"知道锚定"只是第一步,不是免疫。'
      }
    },
    linkSim: { sim: 'anchoring', scenario: '锚 = 65' }
  }
];

const NOTE_TYPES = {
  insight:   { icon: '💡', label: '核心洞察' },
  data:      { icon: '📊', label: '关键数据' },
  case:      { icon: '📜', label: '历史案例' },
  framework: { icon: '🧭', label: '框架结构' },
  warning:   { icon: '⚠️', label: '警示风险' },
  quote:     { icon: '💬', label: '作者金句' }
};

module.exports = { CHAPTERS, NOTE_TYPES };
