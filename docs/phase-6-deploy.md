# Phase 6 · 部署到 Luffa

**30 分钟,你必须人工做,AI 帮不上忙。**

## 6.1 配域名白名单(必做)

打开 Luffa 控制台 → 你的小程序 → 开发设置 → **request 合法域名**。

把 Phase 5 拿到的 Vercel / Cloudflare Worker / jsDelivr URL 加进去。

⚠️ 注意:

- **只到域名,不带路径**。填 `https://your-proj.vercel.app`,**不要** 填 `/api/proxy`。
- **必须是 HTTPS**,HTTP 一定被拒。
- 加进去之后 **等约 1 分钟** 让 Luffa 控制台缓存刷新,不然 IDE 里立刻测会失败。

如果跳过这一步,真机用户 **100% 会看到白屏 / 加载失败**。
IDE 模拟器即使勾"不校验合法域名"也只是绕过 IDE,真机一定走白名单。

## 6.2 在 Luffa Cloud-Devtools 里上传

1. **下载** Luffa Cloud-Devtools(Mac/Windows/Linux 三平台都有)
2. **登录**(必须是同一个注册账号)
3. **打开项目** → 选小程序目录(指向 `miniprogram/`)
4. **AppID 用下拉选,不要手动输** —— 避免手敲错误

### IDE 里做这几件事

- **预览** —— 扫码用真机过一遍核心路径:
  - [ ] 首页章节卡片能点开吗?
  - [ ] 模拟器切换情景后表格实时更新吗?
  - [ ] 滑块拖动结果跟着变吗?
  - [ ] 选错答案变红、选对变绿吗?
  - [ ] tabBar 切换无白屏吗?
  - [ ] (如有)实时仪表盘有真实数据吗?

- **包体检查** —— IDE 显示的包大小必须 **小于 2 MB**(SuperBox 硬限制)。
  scaffold-native 风格的项目典型 < 500 KB。

- **上传** —— 填版本号(建议 1.0.0)+ 更新说明 → 提交。

## 6.3 常见上传错误

| 错误 | 原因 | 解决 |
|---|---|---|
| AppID 不匹配 | project.config.json 里 AppID 字段不对 | 从控制台复制粘贴,不要手敲 |
| 包体超过 2 MB | 引了大型库 / 图片 | 让 AI 改成按需引用,删图片资源 |
| Luffa 桥接函数报错 | 不在 Luffa IDE 内运行 | 这是预期 — 桥接代码应该有 try/catch 降级,看 `utils/luffa.js` 的 `safeLuffa` |
| 编译报错 "未注册的页面" | app.json 的 pages 列表少了某个页面 | 4 个页面都要列:index/chapter/simulator/twist |
| 模拟器白屏但首页 OK | data/simulators.js 是空对象 | 至少注册 1 个 simulator,或者把 simulator tab 从 app.json tabBar 里移除 |

## 6.4 真机测试 checklist

| | 项目 |
|---|---|
| [ ] | 首页 5 个章节卡片正常显示 |
| [ ] | 章节详情页 6-8 张笔记按类型变色 |
| [ ] | 答题:第一次点选项变色,第二次以后不变(防误触) |
| [ ] | 重新打开 app,之前答过的题状态保留(本地存储 ok) |
| [ ] | 每个 simulator 6 段都渲染 |
| [ ] | 情景按钮切换 → 滑块 + 表格 + insight 都跟着变 |
| [ ] | 滑块拖到边界值,不报错 |
| [ ] | 反预期总览页能列出全书 hook |
| [ ] | tabBar 5 个 tab(或你设的数量)切换无白屏 |
| [ ] | 网络断开后,模拟器照常工作(实时数据只是不刷新) |
