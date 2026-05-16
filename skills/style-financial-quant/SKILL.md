---
name: style-financial-quant
zh_name: "金融量化风格"
en_name: "Financial Quant"
emoji: "📈"
description: "暗色金融视觉,金色 accent,适合金融周期 / 期权 / 估值类互动书"
category: style
scenario: finance
recommended: 1
tags: ["dark", "fintech", "gold-accent", "data-dense"]
example_format: html
example_tagline: "暗色金融模板预览"
example_desc: "首页 + 章节笔记 + NPV 模拟器一张图看完"
---

【意图】
为金融 / 估值 / 量化 / 宏观经济类互动书提供视觉骨架。读者预期看到大量数字、图表、对照表,
因此整体走"高密度信息 + 单一金色强调"的路线,避免色彩干扰阅读节奏。

【设计令牌】(直接复制到 scaffold-native/miniprogram/app.wxss 顶部)
```
背景      #0a1628   (深海军蓝)
卡片底    #102a4d
边框      #1f3a5f
正文      #e8edf5
暗文本    #7a8aa3
强调金    #f0b429   ← 仅用于 result-value / accent / tabBar-selected
正绿      #22c55e   ← NPV 正值 / 答对
负红      #ef4444   ← NPV 负值 / 答错
反预期紫  #a855f7   ← twist hook 高亮
```

【布局规则】
- 首页 hero 用 `linear-gradient(135deg, #102a4d → #0a1628)`,书名用 44rpx 700 字重 + 2rpx letter-spacing
- 卡片圆角 20rpx,边框 1rpx,padding 28rpx,垂直间距 24rpx
- 任何数字结果 ≥ 56rpx,字重 700,金色 — 用户应该一眼看到数字,文字是辅助
- 对照表行高至少 48rpx,th 用 22rpx muted 灰
- TabBar 纯文字,无图标(省 ~50 KB PNG 资源,符合"包体越小越好")

【硬约束】
- 任何卡片背景不要用纯黑(#000)— 暗色不等于死黑,#0a1628 让眼睛舒服得多
- 金色 #f0b429 一次只用一个 — 出现两个金色元素就毁了"金色 = 重要数据"的认知
- 反预期紫 #a855f7 只用于 hook headline 和"反预期"tag,不要用在卡片背景
- 字体栈固定 `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif`,不要引 Google Fonts(SuperBox 内大概率连不上)
- 不要在 WXSS 里用 `vh / vw`,小程序支持不稳定 — 用 `rpx`
- 任何 emoji 都要确认能在 iOS + Android 都正常显示,否则用文字标签

【适用书目】
《金融周期》《思考快与慢》(金融决策章节)《精益创业》(单元经济学)《估值》《漫步华尔街》
