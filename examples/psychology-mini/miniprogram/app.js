// Global app instance. globalData holds the book metadata + saved user progress.
// Replace bookTitle/bookEnTitle/author when you start a new book.

App({
  globalData: {
    bookTitle: '思考,快与慢',
    bookEnTitle: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    luffaLang: 'zh',
    user: null,
    progress: {}
  },

  onLaunch() {
    try {
      const cached = wx.getStorageSync('book_progress');
      this.globalData.progress = cached || {};
    } catch (e) {
      this.globalData.progress = {};
    }

    // Detect Luffa runtime language so chapter content can switch zh/en if
    // your data files include both keys.
    if (typeof wx.invokeNativePlugin === 'function') {
      wx.invokeNativePlugin({
        api_name: 'luffaWebRequest',
        data: { methodName: 'language' },
        success: (res) => {
          if (res && res.result) this.globalData.luffaLang = res.result;
        },
        fail: () => {}
      });
    }
  },

  // Persist per-chapter state (which quiz option picked, whether it was correct).
  // Stored under wx.storage key 'book_progress' so it survives app restarts.
  saveProgress(chapterId, payload) {
    const p = this.globalData.progress || {};
    p[chapterId] = Object.assign({}, p[chapterId] || {}, payload, { ts: Date.now() });
    this.globalData.progress = p;
    try { wx.setStorageSync('book_progress', p); } catch (e) {}
  }
});
