---
name: style-psychology-experiment
zh_name: "心理学实验风格"
en_name: "Psychology Experiment"
emoji: "🧠"
description: "浅色干净,大字号留白,适合行为经济学 / 认知偏差 / 心理学类互动书"
category: style
scenario: research
recommended: 2
tags: ["light", "experiment", "card-based", "large-type"]
example_format: html
example_tagline: "浅色实验风模板预览"
example_desc: "锚定 / 框架 / 概率偏差模拟器配套视觉"
---

【意图】
为《思考快与慢》《助推》《错误的行为》《超越智商》等行为经济学 / 心理学类书提供视觉骨架。
读者来这里是"做一道题然后被告知自己错在哪",所以视觉上要像一份**做实验的纸质问卷**:
干净、克制、留白足够、字大、对比突出"被打脸的瞬间"。

【设计令牌】(覆盖 scaffold-native/miniprogram/app.wxss 顶部)
```
背景      #f8f5ef   (米白)
卡片底    #ffffff
边框      #e5dfd1
正文      #2a2825   (近黑棕,不要纯黑)
暗文本    #8a8377
强调红    #c84444   ← 正确答案 / 重要数据
强调蓝    #2f6ec4   ← 实验编号 / 链接
正绿      #4a8a3e
负灰     #8a8377
反预期    #b8430e   ← 橘红,实验"反直觉结果"色
```

【布局规则】
- 字号默认 30rpx,正文 32rpx,数字结果 60-72rpx — 比 financial-quant 大一档
- 卡片用 1rpx 边框 + 0 阴影(避免"AI 生成"的廉价感)
- 留白:卡片 padding 36rpx(比 financial 多 8rpx),卡片间距 36rpx
- 每张概念卡前留一个**实验编号**(EXP-1.3 等),像论文 figure
- 题目选项要用大圆圈 letter(A / B / C),圆圈直径 ≥ 56rpx
- 答对/答错的色块**只出现在选项被点击后**,不要预先高亮

【硬约束】
- 不要用任何渐变 — 实验感来自素净。如果有人加了 `linear-gradient` 立刻去掉
- 不要 emoji 当装饰图标(实验报告不会有 emoji)。emoji 只允许出现在 quiz 选项 letter 后(可读性)
- 不要"反预期紫色高亮卡片",反预期用橘红 #b8430e 文字 + 上下分隔线即可
- 字体栈用衬线优先:`"Songti SC", "Iowan Old Style", "PingFang SC", serif`(中文论文感)
- 任何"用户答错"的反馈不能写"× 大多数人也错",要客观:"61% 的受试者选了这个 — 这是经典的锚定偏差"

【适用书目】
《思考快与慢》《助推》《错误的行为》《赢家的诅咒》《不确定状况下的判断》《超越智商》
《影响力》(部分章节)《噪声》
