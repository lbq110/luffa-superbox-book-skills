# Phase 3 · 数学验证 · 必做

**唯一能在小程序之外捕获数学 bug 的机会。**
AI 生成的代码即使语法没错,数学也可能微妙地错 —— 而错的数学在用户那里会 **永远错下去**,你的产品就废了。

## 总规则

让 AI 把所有数学(NPV / IRR / WACC / BSM 之类)写在 `utils/math.js`,
**只接受数字和数组、只返回数字和对象,绝不调用小程序专有 API**。

这样你可以在自己电脑上用命令行直接 require 这个文件跑,不用启动小程序。

## 验证模板

每个公式至少跑一个 **教材标准题**,差到小数点后第 4 位才算通过。

```javascript
// node test-math.js
const math = require('./miniprogram/utils/math.js');

function assertClose(label, actual, expected, tol = 0.001) {
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok ? '✓' : '✗') + ' ' + label + ' actual=' + actual + ' expected=' + expected);
  if (!ok) process.exitCode = 1;
}

assertClose('NPV textbook',  math.npv(0.10, [-100, 30, 30, 30, 30, 30]), 13.7236);
assertClose('IRR textbook',  math.irr([-100, 30, 30, 30, 30, 30]),       0.1524);
assertClose('WACC textbook', math.wacc({equity:60, debt:40, costEquity:0.12, costDebt:0.06, taxRate:0.25}), 0.09);
assertClose('BSM call',      math.bsmCall({S:100, K:100, r:0.05, T:1, sigma:0.20}),  10.4506);

if (process.exitCode) {
  console.log('❌ FAILED — fix math before shipping');
  process.exit(1);
}
console.log('✓ all checks pass');
```

## 教材标准答案速查(用于验证)

| 公式 | 输入 | 期望输出 | 来源 |
|---|---|---|---|
| NPV | r=10%, CF=[-100, 30×5] | 13.7236 | Brealey/Myers, Principles of Corp Finance |
| IRR | CF=[-100, 30×5] | 0.1524 | 同上 |
| WACC | E=60, D=40, Re=12%, Rd=6%, t=25% | 0.09 | Damodaran, Corporate Finance |
| CAPM Re | Rf=4.5%, β=1.2, ERP=5.5% | 0.1110 | 同上 |
| Black-Scholes Call | S=K=100, r=5%, T=1y, σ=20% | 10.4506 | Hull, Options Futures Other Derivatives |
| Black-Scholes Put | 同上 | 5.5735 | 同上 |
| Put-Call Parity | C - P = S - K·e^(-rT) | 必须等式成立 | 同上 |
| Taylor Rule | π=2, target=2, gap=0, r*=0.5 | 2.5% | Taylor (1993) |

`skills/simulator-*/test.js` 里每个 simulator 都附了完整的测试 —— 直接 `node skills/simulator-npv-cycle/test.js` 一键验证。

## 周期阶段感知 · 关键技巧

光实现"教材版"的 NPV 远远不够。互动书的高级感来自:**同一公式在不同语境下输出完全不同的结果**。

让 AI 给每个"周期阶段"(绝望 / 希望 / 增长 / 乐观)各定义一个折现率的"加成":

```javascript
const PHASE_ADJUST = {
  despair:  +0.04,   // panic — investors demand 400bps extra ERP
  hope:     -0.02,   // re-rating wave — discount compresses
  growth:    0.00,   // textbook
  optimism: -0.015,  // late-cycle complacency
};
```

这样,NPV 页就能在一张表里展示同一现金流在 4 个阶段下完全不同的 NPV。
用户的直觉里"现金流不变 NPV 就不变",但现在他亲眼看到 NPV 在 4 个阶段间从正翻成负 ——
**抽象的"周期红利"瞬间变成了 4 个数字**。这就是互动书的「哇」时刻。

## 真实踩过的坑

**FinancialCycle 项目就是靠这一步发现 "增长期成熟" 情景的 IRR 算出来严重偏负**,
与设计意图 "经济仍在增长,IRR 应略正" 矛盾。改了现金流参数才纠正过来。

如果跳过这一步,AI 生成的代码语法 100% 没问题,但教材标准题可能差 0.5pp —— 用户看到的就是一个"差不多对但隐隐违背直觉"的模拟器,会下意识不信任你整个 app。

## 验收标准

- [ ] `utils/math.js` 里没有任何 `wx.*` 调用
- [ ] 每个公式至少有 1 个教材标准题断言
- [ ] `node test-math.js` 全绿
- [ ] 如果有"周期阶段"维度,4 个阶段的输出有明显差异(不是同号同量级)
