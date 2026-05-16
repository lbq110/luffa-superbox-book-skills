const { CHAPTERS } = require('../../data/chapters.js');
const proxy = require('../../utils/proxy.js');
const app = getApp();

const CN_NUM = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];

Page({
  data: {
    bookTitle: '互动书',
    bookEnTitle: '',
    chapters: [],
    proxyEnabled: false,
    panel: [],
    panelLoading: false,
    panelUpdatedAt: ''
  },

  onLoad() {
    const g = app.globalData;
    const list = CHAPTERS.map(c => ({
      id: c.id,
      cnNum: CN_NUM[c.id] || ('第' + c.id),
      part: c.part || '',
      title: c.title,
      oneLine: c.oneLine,
      noteCount: (c.notes || []).length,
      hook: c.twist && c.twist.hook
    }));
    this.setData({
      bookTitle: g.bookTitle || '互动书',
      bookEnTitle: g.bookEnTitle || '',
      chapters: list,
      proxyEnabled: proxy.proxyConfigured()
    });
    if (proxy.proxyConfigured()) this.refreshPanel();
  },

  // Optional realtime panel. Skip silently if proxy not configured.
  refreshPanel() {
    if (this.data.panelLoading) return;
    this.setData({ panelLoading: true });
    proxy.fetchPanel().then(panel => {
      this.setData({
        panel,
        panelLoading: false,
        panelUpdatedAt: new Date().toLocaleString('zh-CN', { hour12: false }).slice(5, 16)
      });
    }).catch(() => {
      this.setData({ panelLoading: false });
    });
  },

  openChapter(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/chapter/chapter?id=' + id });
  }
});
