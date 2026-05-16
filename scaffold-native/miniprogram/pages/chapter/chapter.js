const { CHAPTERS, NOTE_TYPES } = require('../../data/chapters.js');
const CN_NUM = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
const app = getApp();

Page({
  data: {
    chapter: null,
    cnNum: '',
    noteTypes: NOTE_TYPES,
    notesView: [],
    answered: false,
    selectedIdx: -1,
    isCorrect: false,
    prevId: null,
    nextId: null,
    linkSimLabel: ''
  },

  onLoad(opts) {
    const id = +opts.id || (CHAPTERS[0] && CHAPTERS[0].id) || 1;
    const idx = CHAPTERS.findIndex(c => c.id === id);
    if (idx < 0) return;
    const c = CHAPTERS[idx];
    const saved = (app.globalData.progress || {})[id] || {};

    // Decorate each note with its visual config so WXML doesn't have to look it up.
    const notesView = (c.notes || []).map(n => Object.assign({}, n, {
      icon: (NOTE_TYPES[n.type] || {}).icon || '•',
      typeLabel: (NOTE_TYPES[n.type] || {}).label || n.type
    }));

    this.setData({
      chapter: c,
      cnNum: CN_NUM[c.id] || ('第' + c.id),
      notesView,
      prevId: idx > 0 ? CHAPTERS[idx - 1].id : null,
      nextId: idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1].id : null,
      answered: saved.selectedIdx != null,
      selectedIdx: saved.selectedIdx != null ? saved.selectedIdx : -1,
      isCorrect: !!saved.correct,
      linkSimLabel: c.linkSim ? c.linkSim.sim.toUpperCase() : ''
    });

    wx.setNavigationBarTitle({ title: '第' + this.data.cnNum + '章 · ' + c.title });
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  pick(e) {
    if (this.data.answered) return;
    const i = +e.currentTarget.dataset.idx;
    const opt = this.data.chapter.twist.quiz.options[i];
    const correct = !!opt.correct;
    this.setData({ answered: true, selectedIdx: i, isCorrect: correct });
    app.saveProgress(this.data.chapter.id, { selectedIdx: i, correct });
    if (wx.vibrateShort) wx.vibrateShort({ type: 'light' });
  },

  goPrev()    { if (this.data.prevId) wx.redirectTo({ url: '/pages/chapter/chapter?id=' + this.data.prevId }); },
  goNext()    { if (this.data.nextId) wx.redirectTo({ url: '/pages/chapter/chapter?id=' + this.data.nextId }); },
  goSim(e)    {
    const sim = e.currentTarget.dataset.sim;
    const scen = e.currentTarget.dataset.scen || '';
    const url = '/pages/simulator/simulator?key=' + sim + (scen ? '&scenario=' + encodeURIComponent(scen) : '');
    wx.switchTab({ url: '/pages/simulator/simulator' }).catch(() => wx.navigateTo({ url }));
  }
});
