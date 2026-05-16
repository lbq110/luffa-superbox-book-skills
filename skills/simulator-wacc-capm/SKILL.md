---
name: simulator-wacc-capm
zh_name: "WACC + CAPM"
en_name: "WACC + CAPM"
emoji: "⚖️"
description: "加权平均资本成本 · CAPM 拆解股权成本 · 看资本结构和 beta 如何同时影响门槛回报"
category: simulator
scenario: finance
tier: starter-kit
recommended: 3
tags: ["wacc", "capm", "cost-of-capital", "valuation", "starter-kit"]
example_format: html
example_tagline: "WACC 计算器 + 杠杆敏感性"
example_desc: "调整 D/E 比 / beta / 税率,看 WACC 怎么变"
formula_check:
  - input: "wacc({equity:60, debt:40, costEquity:0.12, costDebt:0.06, taxRate:0.25})"
    expected: 0.09
    tolerance: 0.0005
  - input: "costOfEquityCAPM(0.045, 1.2, 0.055)"
    expected: 0.111
    tolerance: 0.0005
---

【意图】
让用户改 4 个滑块(D/E 比例、债务成本、beta、税率)看 WACC 一段一段拆开来 —— 这是估值的"门槛",
也是 LBO / 杠杆收购的核心数学。

【布局】六段式
1. 概念卡:WACC = (E/V)·Re + (D/V)·Rd·(1-t) · 加上 CAPM Re = Rf + β·ERP 的拆解
2. 情景按钮:轻资产 SaaS / 现金奶牛蓝筹 / 杠杆 LBO / 新兴市场高 β
3. 输入区:股权 E、债务 D、beta、税率(滑块)+ Rf、ERP、债务成本(数值)
4. 实时结果:WACC %,旁边拆"Re 贡献 + Rd 贡献"
5. 对照表格:沿 D/E 比从 0% 到 80% 横扫,WACC 如何变化(Modigliani-Miller 的"U 型"曲线)
6. 动态 insight:WACC < 8% / 8-12% / 12%+ 三个区间的解读

【硬约束】
- 教材 WACC 标准例:E=60, D=40, Re=12%, Rd=6%, t=25% → 9.00%
- CAPM 标准例:Rf=4.5%, β=1.2, ERP=5.5% → Re=11.1%
- 任何 E+D=0 的情况返回 NaN
- 不要画图,只用对照表(避免 Canvas 引入)
