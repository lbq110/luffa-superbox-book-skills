# 排错速查表

## 现象 / 原因 / 修复

| 现象 | 最可能原因 | 怎么修 |
|---|---|---|
| **IDE 模拟器里数学结果不对** | Node 测试通过但 IDE 错 = 页面数据流问题 | 检查 `simulator.js` 里 `setData` / `compute` 调用顺序 |
| **实时仪表盘"加载失败"** | 域名白名单没生效 / 代理 env 没配 | 等 1 分钟; 浏览器直接打代理 URL 验证返回 JSON; 检查 `utils/proxy.js` 里 PROXY_BASE 是不是还是占位 |
| **Vercel 函数返回"env not set"** | env 配了但函数没 redeploy | push 一个空 commit 触发自动 redeploy 最干净: `git commit --allow-empty -m 'redeploy' && git push` |
| **真机能扫开但 API 调用失败** | IDE 关了校验,但真机一定走白名单 | Luffa 控制台 → request 合法域名,加完等 1 分钟 |
| **包体上传报超过 2 MB** | 引了大库或图片资源 | 让 AI 找出最大的几个文件,改按需 import / 删图片 |
| **审核打回"金融建议"** | 描述里没写免责声明 | 加 "基于公开出版书籍的教育/互动学习,不构成投资建议" |
| **审核打回"钱包披露缺失"** | 用了钱包功能但隐私政策没说 | 隐私政策加 "读取钱包地址用于 X 功能" |
| **IDE 编译报"未注册的页面"** | app.json 里 pages 列表漏了 | 4 个页面都要列:index/chapter/simulator/twist |
| **tabBar 不显示** | text 字段为空 / pagePath 拼错 / 超过 5 项 | tabBar 最多 5 项,每项 text 都要填 |
| **章节内容是空的** | data/chapters.js 是空数组 | 至少塞 1 章。参考 schemas/examples/chapter.example.json |
| **simulator 页面白屏** | data/simulators.js 是空对象,或者 compute 字段指向的函数在 math.js 里不存在 | 检查 `simulators.js` 的 compute 字段拼写;在 utils/math.js 的 module.exports 里加上对应函数 |
| **滑块拖动 NPV 不变** | inputs 数组里 key 拼错 / paramValues 没更新 | 检查 simulator.wxml 里 `data-key` 和 simulator-config.js 里 `inputs[*].key` 一致 |
| **历史进度丢了** | wx.storage key 名变了 | 全局搜 `book_progress`,保持 key 名一致 |
| **真机字体跟模拟器不一样** | 引了 Google Fonts / 网页字体 | 用系统字体栈,见 style-financial-quant tokens |
| **emoji 在 Android 显示成方框** | 用了 iOS 限定 emoji | 换更常用的 emoji 或改成文字标签 |

## 工作流速查 · 改完代码后怎么生效

| 改了什么 | 怎么生效 |
|---|---|
| 代理逻辑 (api/proxy.js) | `git push` → Vercel 自动重新部署,约 30 秒 |
| 小程序页面或工具函数 | Luffa Cloud-Devtools 里重新编译 → 预览或上传新版本 |
| Vercel 环境变量 | Settings → Env 改完后**必须 Redeploy 才生效** |
| 章节内容 (data/chapters.js) | 同小程序代码,要重新上传 |
| 新增数据源 (API series) | 改代理白名单 + 改小程序客户端 → push + 重新上传 |
| Luffa 控制台白名单 | 保存后约 1 分钟生效,无需重新上传小程序 |

## 验证某个改动是否正确部署

| 改动 | 怎么验证 |
|---|---|
| 公式 | `node test-math.js` 全绿 |
| 代理 | 浏览器直接 GET `https://your-proxy.../api/proxy?series=XXX` 看 JSON |
| 白名单 | IDE 真机预览,看 Console 没"非法域名"报错 |
| 章节数据 | IDE 模拟器 → 首页能看到新章节卡片 |
| AppID | IDE 打开项目时不报"AppID 不匹配" |

## 实在卡住了

1. 把错误信息 + 你改的最后一处代码贴给 Claude / AI Coder
2. 检查 `phase-X-*.md` 里对应阶段的 checklist 是否全勾
3. 看 `examples/financial-cycle-mini/` 里"已知能跑"的版本对比差异
4. 互动书源项目源码可参考:`github.com/ViviennaMAO/FinancialCycle`、`Option-Learning`、`money_banking_financial_market`
