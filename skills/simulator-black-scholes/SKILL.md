---
name: simulator-black-scholes
zh_name: "Black-Scholes 期权定价"
en_name: "Black-Scholes Option Pricing"
emoji: "📊"
description: "BSM call/put + delta · Abramowitz CDF 近似 · 看波动率/到期时间/利率如何决定权利金"
category: simulator
scenario: finance
tier: starter-kit
recommended: 4
tags: ["bsm", "options", "greeks", "implied-vol", "starter-kit"]
example_format: html
example_tagline: "BSM 计算器预览"
example_desc: "Call/Put 价格 + Delta · IV crush 情景"
formula_check:
  - input: "bsmCall({S:100, K:100, r:0.05, T:1, sigma:0.2})"
    expected: 10.4506
    tolerance: 0.001
  - input: "bsmPut({S:100, K:100, r:0.05, T:1, sigma:0.2})"
    expected: 5.5735
    tolerance: 0.001
---

【意图】
让用户拖标的价 S / 行权价 K / 到期 T / 波动率 σ,看 call/put 价格和 delta 如何变化。
反预期的核心是 **"高波动率溢价"** —— 业绩公布前 IV 飙升,公布后 IV crush 即使股价大涨期权也可能亏。

【布局】六段式
1. 概念卡:BSM 公式骨架 + 5 个输入解释
2. 情景按钮:平值 / 深度虚值 / 深度实值 / 业绩前 IV 飙 / 业绩后 IV crush
3. 输入区:S / K / T(天)/ σ(%)/ r(%) 五个滑块
4. 实时结果:Call 价 + Put 价 + Call Delta(并列三个数字)
5. 对照表格:平价校验(Put-Call Parity: C - P = S - K·e^(-rT))
6. 动态 insight:深度 OTM/ATM/ITM + 时间价值占比

【硬约束】
- 标准正态 CDF 用 Abramowitz & Stegun 5.4.18 近似(精度 7e-8,远超模拟器需要)
- T 输入用天,内部除以 365 转年(用户心智更直观)
- σ 输入用百分数(20 表示 20%),内部除以 100
- node test.js 必须验证教材 BSM:S=K=100, r=5%, T=1y, σ=20% → call=10.4506, put=5.5735

## 适用场景
《Option Volatility & Pricing》(Natenberg)、《期权策略互动学习》、任何讨论"波动率作为资产类别"的金融书。
