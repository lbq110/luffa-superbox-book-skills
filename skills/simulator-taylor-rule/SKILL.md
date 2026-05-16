---
name: simulator-taylor-rule
zh_name: "泰勒规则"
en_name: "Taylor Rule"
emoji: "🏛️"
description: "央行政策利率应该是多少 · 拆通胀缺口 + 产出缺口 + 自然利率三部分"
category: simulator
scenario: macro
tier: starter-kit
recommended: 6
tags: ["taylor", "monetary-policy", "fed", "inflation", "starter-kit"]
example_format: html
example_tagline: "泰勒规则模拟器预览"
example_desc: "拖滑块看 Fed 当前是鸽派还是鹰派"
formula_check:
  - input: "taylorRule(2.0, 2.0, 0.0, 0.5, 0.5, 0.5)"
    expected: 2.5
    tolerance: 0.001
  - input: "taylorRule(5.0, 2.0, 1.0, 0.5, 0.5, 0.5)"
    expected: 7.5
    tolerance: 0.001
---

【意图】
让用户拖通胀 / 产出缺口 / 自然利率三个滑块,看泰勒规则给出的"建议利率"。
反预期:Fed 真实利率几乎从不严格踩泰勒规则,但**与之偏离的方向**往往预示了下一个周期。

【布局】六段式
1. 概念卡:i* = r* + π + α(π − π_target) + β(y - y*)
2. 情景按钮:Fed 2020 鸽派 / 2022 通胀冲击 / 2024 软着陆 / 1980 沃尔克
3. 输入区:通胀 π / 通胀目标 π_target / 产出缺口 y-y* / 自然利率 r* 四个滑块
4. 实时结果:大号建议利率 · 旁边拆"通胀贡献 + 产出贡献 + 自然利率贡献"
5. 对照表格:四种情景下,泰勒规则建议 vs 实际 Fed Funds 的偏差
6. 动态 insight:鸽派偏离(实际 < 泰勒) / 鹰派偏离 / 严格遵循

【硬约束】
- 经典 Taylor (1993) 系数 α=β=0.5
- y - y* 是百分点(正 = 经济过热,负 = 衰退)
- 通胀 + 缺口都是百分数(2.0 表示 2%)
- node test.js 验证教材:π=2, target=2, gap=0, r*=0.5 → 0.5 + 2 + 0.5×0 + 0.5×0 = 2.5%
