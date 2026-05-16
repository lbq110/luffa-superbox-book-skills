// Chapter content. Shape conforms to ../../../schemas/chapter.schema.json.
//
// During Phase 0 you fill this in by hand (with AI help). The pages
// auto-render whatever you put here — no per-chapter WXML needed.
//
// NOTE_TYPES below controls the visual chip + icon for each card type.
// Don't add new types here unless you also add matching CSS in app.wxss
// (see .note-* class rules).

/** @typedef {import('../../../schemas/chapter.schema.json').default} Chapter */

/** @type {Chapter[]} */
const CHAPTERS = [
  // EXAMPLE — replace with your book's chapters. See schemas/examples/chapter.example.json.
  /*
  {
    id: 1,
    part: '第一部分',
    title: '示例章节',
    oneLine: '一句话讲清这一章在书里的位置。',
    notes: [
      { type: 'insight', title: '核心洞察', body: '把作者最反直觉的一个想法浓缩成 1-2 句。' },
      { type: 'data',    title: '关键数据', body: '一个让人眼前一亮的数字 / 对比。' },
      { type: 'case',    title: '历史案例', body: '一个真实发生过的故事。' },
      { type: 'framework', title: '思考框架', body: '能套到其他场景的结构化思维。' },
      { type: 'warning', title: '常见误区', body: '大多数读者最容易踩的坑。' }
    ],
    twist: {
      hook: '"X 越 Y 越 Z" — 真的吗?',
      body: '展开讲为什么大多数人觉得 A,而书里的数据其实显示 B,机制是 C。',
      quiz: {
        q: '当 X 创下新高时,Y 最可能?',
        options: [
          { t: '继续上涨', correct: false },
          { t: '震荡或下跌', correct: true },
          { t: '与 X 完全同步', correct: false }
        ],
        why: '为什么大多数人选错,数据告诉你机制是什么。'
      }
    },
    linkSim: { sim: 'npv', scenario: '希望期反弹' }
  }
  */
];

// Visual config — keep in sync with .note-* classes in app.wxss
const NOTE_TYPES = {
  insight:   { icon: '💡', label: '核心洞察' },
  data:      { icon: '📊', label: '关键数据' },
  case:      { icon: '📜', label: '历史案例' },
  framework: { icon: '🧭', label: '框架结构' },
  warning:   { icon: '⚠️', label: '警示风险' },
  quote:     { icon: '💬', label: '作者金句' }
};

module.exports = { CHAPTERS, NOTE_TYPES };
