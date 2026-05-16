# Phase 2 · 项目脚手架 (30 分钟,AI 主导,你审查)

- [ ] 决定 native 还是 Taro。**互动书优先 native**:包体小、学习曲线零、AI 写代码最干净
- [ ] `cp -r scaffold-native ~/my-book/`(或者 fork 这个仓库再 clone)
- [ ] 改 3 处占位:
  - [ ] `miniprogram/project.config.json` 里的 `TCMPPappid` 改成你的 AppID
  - [ ] (可选)`miniprogram/project.config.json` 里的 `LuffaToolsappid`
  - [ ] `miniprogram/app.js` 里的 `bookTitle` / `bookEnTitle` / `author`
- [ ] 选一个 style skill 覆盖样式
  - [ ] 复制 `skills/style-XXX/tokens.json` 的颜色到 `miniprogram/app.wxss` 顶部 token 区
  - [ ] (可选)对照 `skills/style-XXX/example.html` 看视觉是不是你想要的
- [ ] 用 Luffa Cloud-Devtools 打开 `miniprogram/` 目录
- [ ] **验收**:模拟器渲染出空首页 + 3 个 tabBar 占位,不报错

如果模拟器报错:
- AppID 错 → 重新复制粘贴,不要手敲
- 页面未注册 → 检查 app.json 的 pages 列表
- 编译失败 → 检查 IDE 是不是装了 ES6 支持
