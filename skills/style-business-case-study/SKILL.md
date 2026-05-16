---
name: style-business-case-study
zh_name: "商业案例风格"
en_name: "Business Case Study"
emoji: "💼"
description: "纸质质感 + 玻璃态卡片,适合精益创业 / 单元经济学 / 商业案例类互动书"
category: style
scenario: business
recommended: 3
tags: ["paper", "glass", "case-study", "business"]
example_format: html
example_tagline: "纸质 + 玻璃态商业案例预览"
example_desc: "Case Study + 单元经济学计算器示例"
---

【意图】
为《精益创业》《从 0 到 1》《单元经济学》《创新者的窘境》《好战略坏战略》等商业 / 创业书提供视觉骨架。
读者预期的是"读完一个案例 → 把案例的逻辑套到自己的生意上",视觉上要像一份**MBA case packet 的封面 + 内页**:
温暖的纸感底色 + 玻璃态卡片层,信息密度中等,带有"咖啡馆里翻书"的氛围。

【设计令牌】(覆盖 scaffold-native/miniprogram/app.wxss 顶部)
```
背景      #f5efe4   (麻布色,比米白偏暖)
卡片底    rgba(255,255,255,0.7)   (玻璃态,半透明白)
卡片底2   #ffffff   (实心白,首页 hero)
边框      #d6c9b0
正文      #2b2a26
暗文本    #7a7163
强调      #1a4d6e   (深海蓝,公司 / 案例编号色)
正绿      #2f7b48   (盈利 / 增长)
负红      #b8493a   (烧钱 / 衰退)
反预期    #c97f1a   (橙黄,"教科书 vs 现实")
```

【布局规则】
- 首页 hero 用 `radial-gradient` 营造纸张反光感:`radial-gradient(ellipse 80% 60% at 50% 20%, rgba(255,255,255,0.6), transparent)`
- 卡片用 `backdrop-filter: blur(8px)` + 0.5 透明度白(玻璃态)
- 字号默认 28rpx,Case 编号用 `letter-spacing: 4rpx; text-transform: uppercase;`
- 案例卡顶部固定有一行"CASE-04 · 2010 · DROPBOX"格式的元数据
- 关键数字用细衬线大字(60-72rpx),数字下面跟一行 "—— 24 个月内做到的"这种"解释行"
- 表格用 `border-bottom: 1px solid` 而不是边框包围,营造账本感

【硬约束】
- 不要让玻璃态卡片堆叠超过 2 层 —— 第三层背景就糊了
- 数字底色绝对不能用糖果色(粉、薄荷绿、淡紫),那是消费品 SaaS 的语言,商业案例需要节制
- "反预期"在这个风格里不要叫"反预期 / 反直觉",叫**"教科书 vs 现实"** 或 **"What actually happened"**
- 首页 chapter card 必须显示一个**关键数字 + 单位**(LTV/CAC = 3.2 这种),没有数字的章节不要排进 mvp tier
- 如果你引入了任何图标,只能是 emoji 中的"实物"类(📦 📈 💰),不要表情类(😀 🤔)

【适用书目】
《精益创业》《从 0 到 1》《单元经济学》《硅谷钢铁侠》(传记部分用案例视角)
《好战略坏战略》《创新者的窘境》《公司战略 50 年》《增长黑客》
