---
name: simulator-unit-economics
zh_name: "单元经济学 LTV/CAC"
en_name: "Unit Economics LTV/CAC"
emoji: "💼"
description: "客单价 / 毛利 / 流失 / 获客成本 — 这门 SaaS 生意到底赚不赚钱"
category: simulator
scenario: business
tier: starter-kit
recommended: 7
tags: ["ltv", "cac", "unit-economics", "saas", "starter-kit"]
example_format: html
example_tagline: "LTV/CAC 计算器预览"
example_desc: "4 滑块 · 健康/警告/危险 评级 · 敏感性扫描"
formula_check:
  - input: "unitEconomics({ARPU: 48, gross: 0.72, churn: 0.045, CAC: 320})"
    expected_field: ltvOverCac
    expected: 2.4
    tolerance: 0.05
  - input: "ltv(48, 0.72, 0.045)"
    expected: 768
    tolerance: 1
---

【意图】
让用户拖 4 个滑块(ARPU / 毛利率 / 月流失 / 获客成本)看 LTV/CAC 比、回本月数、生命周期长度。
反预期:对早期 SaaS,**Churn 从 5% 降到 2%** 让 LTV 翻 2.5 倍 —— 而涨价 50% 只能翻 1.5 倍。教科书说"提价比降流失更值钱",数学说反话。

【布局】六段式
1. 概念卡:LTV = 毛利 × (1/churn) · LTV/CAC ≥ 3 = SaaS 黄金线
2. 情景按钮:Slack 早期 / Notion 增长期 / 失血型订阅 / Dropbox 病毒拉新
3. 输入区:ARPU($) / 毛利率(%) / 月流失(%) / CAC($)四个滑块
4. 实时结果:LTV $ + LTV/CAC 比 + 健康等级 tag (绿:健康 / 黄:警告 / 红:烧钱)
5. 对照表格:4 个反事实(降流失 / 涨价 / 降 CAC / 提毛利)各自能把 LTV/CAC 推到多少
6. 动态 insight:LTV/CAC < 1 / 1-2 / 2-3 / 3+ 四个区间的解读

【设计细节】
- LTV 公式经典版:LTV = ARPU × 毛利率 × (1/月流失)
- CAC 回本月数 = CAC / (ARPU × 毛利率)
- 配色:LTV/CAC ≥ 3 绿 · 1-3 黄 · < 1 红
- 健康线参考:Bessemer "Good, Better, Best" SaaS metrics

【硬约束】
- 月流失为 0 时返回 Infinity(理论上)而不是 NaN
- node test.js 验证经典 SaaS 早期参数:ARPU=$48, gross=72%, churn=4.5%, CAC=$320 → LTV/CAC ≈ 2.4
- 不要让滑块的 step 太细(churn 用 0.1% 步长足够)

## 适用书目
《精益创业》(Ries)、《单元经济学》、《订阅经济》、任何讨论 LTV/CAC 的 SaaS 类书。
