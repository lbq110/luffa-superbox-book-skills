---
name: simulator-payoff-multileg
zh_name: "期权多腿损益"
en_name: "Multi-Leg Payoff"
emoji: "🎢"
description: "单腿 / 垂直价差 / 跨式组合的到期损益曲线 · 把'风险/回报对称性'变成图"
category: simulator
scenario: finance
tier: starter-kit
recommended: 5
tags: ["payoff", "options", "spreads", "straddle", "starter-kit"]
example_format: html
example_tagline: "多腿期权损益预览"
example_desc: "标签切换:Long Call / Bull Call Spread / Long Straddle"
formula_check:
  - input: "singleLegPayoff({S:100,K:100,premium:5,type:'call',side:'long'}, 110)"
    expected: 5
    tolerance: 0.0001
  - input: "verticalSpreadPayoff({K1:100,K2:110,premium1:5,premium2:2,type:'bull-call'}, 115)"
    expected: 7
    tolerance: 0.0001
  - input: "straddlePayoff({S:100,K:100,callPremium:5,putPremium:5,side:'long',variant:'straddle'}, 120)"
    expected: 10
    tolerance: 0.0001
---

【意图】
让用户在标签栏切换"单腿 / 牛市价差 / 跨式",拖滑块改 S_T(到期价格),
立刻看到损益数字 + 盈亏平衡点 + 最大盈亏。把"为什么用价差不用单腿"的直觉做成可玩。

【布局】六段式
1. 概念卡:三类策略的对照(单腿/价差/跨式各自的"风险-回报"形状)
2. 情景按钮:Long Call / Bull Call Spread / Long Straddle / Iron Condor
3. 输入区:S_T 滑块 + 标的腿参数(K, premium)
4. 实时结果:当前 P&L · breakeven · max profit · max loss
5. 对照表格:S_T 沿 -20% / 平 / +20% 三档,各策略 P&L 并列
6. 动态 insight:涨多少持平 / 涨多少最大 / 跌多少最大损失

【硬约束】
- 单腿:long call = max(S-K, 0) - premium · long put = max(K-S, 0) - premium
- short 腿:翻号 + 收到 premium
- 垂直价差:bull-call = long(K1) + short(K2), K1<K2 · max profit = (K2-K1) - net debit
- 跨式:long straddle = long call(K) + long put(K) · breakeven = K ± total premium
- node test.js 必须验证教材计算
