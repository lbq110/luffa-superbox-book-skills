---
name: simulator-anchoring-experiment
zh_name: "锚定偏差实验"
en_name: "Anchoring Experiment"
emoji: "⚓"
description: "Tversky/Kahneman 锚定实验的可玩版 — 用户先看一个随机数,再被问'非洲国家在联合国占比',看自己离锚多近"
category: simulator
scenario: research
tier: starter-kit
recommended: 8
tags: ["anchoring", "kahneman", "bias", "experiment", "starter-kit"]
example_format: html
example_tagline: "锚定偏差实验预览"
example_desc: "随机锚 → 用户估计 → 揭示锚的影响 + Tversky 1974 数据对比"
formula_check:
  - input: "anchoringDeviation(45, 10, 28)"
    expected: 17
    tolerance: 0.001
  - input: "anchoringDeviation(45, 65, 28)"
    expected: 17
    tolerance: 0.001
---

【意图】
锚定偏差是行为经济学最经典的实验之一:Tversky & Kahneman (1974) 让受试者在转盘转出一个随机数(10 或 65)
之后估"联合国成员国中非洲国家占比"。锚定 10 → 估计中位数 25%;锚定 65 → 估计中位数 45%。**真实值约 28%。**
这个 simulator 让用户亲自体验一次锚定。

【布局】六段式
1. 概念卡:锚定偏差解释 + Tversky 1974 实验背景
2. 情景按钮:经典锚定 / 高锚定 / 反向锚 / 无锚对照(让用户切不同 anchor 看自己反应)
3. 输入区:用户输入"猜测值"(0-100 滑块) · 当前 anchor 显示(只读)
4. 实时结果:你的猜测 + 锚的位置 + 真实值 · 显示三个垂直点位
5. 对照表格:Tversky 1974 各 anchor 下的实验组中位数 vs 真实值
6. 动态 insight:你被锚拖偏了 X pp / 你抗锚成功 / 你反向过头

【设计细节】
- 这个 simulator **不是数学计算**而是"实验复现"。math.js 只有简单的偏差比较函数
- 真实答案:1974 年时联合国非洲成员国占 28%(54 个非洲国家 / 193 总数 ≈ 28%)
- "情景"实际上是不同 anchor 值的预设
- insight 比较用户答案 vs 该 anchor 下 1974 年实验组的中位数

【硬约束】
- 数据来源:Tversky & Kahneman (1974) "Judgment under Uncertainty: Heuristics and Biases", Science
- 真实占比固定 28%(不要写"33%" — 那是当代值,实验当年不是)
- 切忌让 simulator 自动"判断对错" — 锚定的核心是"你以为自己理性,但数据显示你被锚拖偏了"
- node test.js 验证 anchoringDeviation() 偏差比较正确

## 适用书目
《思考快与慢》(Kahneman)、《助推》(Thaler)、《错误的行为》(Thaler)、《不确定状况下的判断》(Tversky/Kahneman)
