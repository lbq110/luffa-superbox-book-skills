const { CHAPTERS } = require('../../data/chapters.js');
const app = getApp();

Page({
  data: {
    items: []
  },

  onShow() {
    const progress = app.globalData.progress || {};
    const items = CHAPTERS
      .filter(c => c.twist)
      .map(c => ({
        id: c.id,
        title: c.title,
        hook: c.twist.hook,
        answered: progress[c.id] && progress[c.id].selectedIdx != null,
        correct: !!(progress[c.id] && progress[c.id].correct)
      }));
    this.setData({ items });
  },

  open(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/chapter/chapter?id=' + id });
  }
});
