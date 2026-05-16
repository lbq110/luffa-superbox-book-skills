# Luffa SuperBox · 互动书 Skills

> **把一本非虚构书,变成读者能动手玩的小程序 —— 8-12 小时,AI 帮你做 80%。**
>
> 模仿 [`nexu-io/html-anything`](https://github.com/nexu-io/html-anything) 的 **"skill 文件夹注册表"** 思路,但目标是 Luffa SuperBox 小程序 而不是 HTML。

<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

---

## 这是什么

把三个真实跑过的互动书项目([FinancialCycle](https://github.com/ViviennaMAO/FinancialCycle) / [money_banking_financial_market](https://github.com/ViviennaMAO/money_banking_financial_market) / [Option-Learning](https://github.com/ViviennaMAO/Option-Learning))抽出来的 **可复用骨架 + Skill 模板集**。

下次你想做新的互动书,不用从零造轮子,**`cp` + 改 3 处占位 + 填章节数据** 就能上线。

## 30 秒上手

```bash
git clone https://github.com/YOUR-USERNAME/luffa-superbox-book-skills
cd luffa-superbox-book-skills

# 0. 浏览器打开 skill picker(零依赖,直接 file:// 打开)
open index.html

# 1. 跑 example 看效果
node examples/financial-cycle-mini/test-math.js
# 用 Luffa Cloud-Devtools 打开 examples/financial-cycle-mini/miniprogram/

# 2. 复制 scaffold 开始自己的书
cp -r scaffold-native ~/my-book

# 3. 改 3 处占位
#    - miniprogram/project.config.json 里的 TCMPPappid
#    - miniprogram/app.js 里的 bookTitle
#    - miniprogram/data/chapters.js 填第一章

# 4. (可选)从 skills/simulator-*/ 复用预装公式
cat skills/simulator-npv-cycle/math.js >> ~/my-book/miniprogram/utils/math.js
```

## 工具

```bash
node scripts/validate-skills.mjs    # 校验所有 skill 的 frontmatter + 跑所有 simulator 测试
node scripts/build-index.mjs        # 重新生成 index.html picker
```

两个脚本都零依赖 — 只要 Node 18+。

## 把 picker 部署到公网(带密码)

完整说明在 [`deploy/vercel-deploy.md`](deploy/vercel-deploy.md)。Vercel 30 秒上线:

```bash
gh repo create luffa-superbox-book-skills --public --source=. --push
# 然后在 vercel.com:
#   1. Import 这个 GitHub 仓库
#   2. 加 env 变量 AUTH_USER + AUTH_PASS
#   3. Deploy → 完成
```

`middleware.js` 在 Vercel Edge 上拦截所有请求做 HTTP Basic Auth ——
访问 `https://<your-project>.vercel.app/` 会先弹密码框。密码走 env 变量,绝不进 git。

## 仓库结构

```
luffa-superbox-book-skills/
├── scaffold-native/              ⭐ Native miniprogram 主脚手架 (~25 KB 空骨架)
├── scaffold-taro/                Taro + React + TS(待补,优先 native)
│
├── skills/                       ⭐ Skill 文件夹注册表(仿 html-anything · 11 个)
│   ├── style-financial-quant/          暗色金融视觉(金融 / 估值类)
│   ├── style-psychology-experiment/    浅色实验风(行为经济 / 心理学)
│   ├── style-business-case-study/      纸质玻璃态(商业案例 / 创业)
│   ├── simulator-npv-cycle/            NPV 周期版(教材 13.7236 ✓)
│   ├── simulator-irr-cycle/            IRR Newton-Raphson(教材 15.24% ✓)
│   ├── simulator-wacc-capm/            WACC + CAPM(教材 9.00% ✓)
│   ├── simulator-black-scholes/        BSM call/put/delta(教材 10.4506 ✓)
│   ├── simulator-payoff-multileg/      期权多腿损益(单腿/价差/跨式)
│   ├── simulator-taylor-rule/          泰勒规则(1993)
│   ├── simulator-unit-economics/       SaaS 单元经济学 LTV/CAC
│   └── simulator-anchoring-experiment/ Tversky 1974 锚定实验
│
├── schemas/                      数据形状(章节 / 情景 / 模拟器)JSON Schema
├── proxy-templates/              实时数据接入 3 种范式
│   ├── vercel/                  需 API key 的私有数据源(FRED 等)
│   ├── cloudflare-worker/       Vercel 等价方案,边缘更快
│   └── github-actions-static/   免 key 公开数据(Yahoo Finance 等)
│
├── examples/
│   ├── financial-cycle-mini/    ⭐ 《金融周期》Ch.1 + NPV (暗色金融风)
│   └── psychology-mini/         ⭐ 《思考快与慢》Ch.11 + 锚定 (浅色实验风)
│
├── scripts/
│   ├── validate-skills.mjs      一键校验(frontmatter + 测试 + JSON)
│   └── build-index.mjs          重新生成 index.html picker
│
├── index.html                   ⭐ 静态 skill picker(任何浏览器直接打开)
├── docs/                         架构 + 各 Phase 详细文档
├── checklists/                   7 个 Phase 的 ☐ 清单
└── LICENSE                       Apache-2.0
```

## 每个 skill 是一个文件夹

参考 `nexu-io/html-anything` 的约定:

```
skills/<skill-name>/
├── SKILL.md         frontmatter (name/scenario/tags/formula_check) + 给 AI 的【意图】【布局】【硬约束】
├── example.html     双击就能看效果的 HTML 还原(放进 Launch preview 立刻可见)
├── math.js          (simulator 才有)纯函数,可在 Node 跑测试
├── test.js          (simulator 才有)教材标准题验证
├── simulator-config.js  (simulator 才有)粘贴进 data/simulators.js
└── tokens.json      (style 才有)设计令牌 JSON
```

新增一个 skill = 加一个文件夹。

## 三个不能违反的原则

1. **不要把整本书塞进去**。互动书的价值是"重写为可玩",不是"在小屏幕上再读一遍"。
2. **模拟器必须反预期**。如果用户改参数后结果跟他猜的一样,他不会改第二次。
3. **API key 永远不在小程序包里**。所有外部 API 走代理。

## 7 个 Phase

| Phase | 谁主导 | 时长 | checklist |
|---|---|---|---|
| 0 内容设计 | **你**(AI 只能辅助) | 4-6 小时 | [`checklists/phase-0-content.md`](checklists/phase-0-content.md) |
| 1 注册控制台 | 你(纯手工) | 10 分钟 | [`checklists/phase-1-luffa-console.md`](checklists/phase-1-luffa-console.md) |
| 2 项目脚手架 | AI(你审查) | 30 分钟 | [`checklists/phase-2-scaffold.md`](checklists/phase-2-scaffold.md) |
| 3 数学和数据 | AI(你必须验证数学) | 1-2 小时 | [`checklists/phase-3-math.md`](checklists/phase-3-math.md) |
| 4 页面 | AI(你定 UI 优先级) | 3-5 小时 | [`checklists/phase-4-pages.md`](checklists/phase-4-pages.md) |
| 5 实时数据(可选) | AI 写代码 + 你做云端配置 | 30-60 分钟 | [`checklists/phase-5-data.md`](checklists/phase-5-data.md) |
| 6 部署 Luffa | 你(必须人工) | 30 分钟 | [`checklists/phase-6-deploy.md`](checklists/phase-6-deploy.md) |
| 7 审核 + 发布 | 你 + Luffa 审核员 | 1-3 工作日 | [`checklists/phase-7-audit.md`](checklists/phase-7-audit.md) |

## 心法 · 五条

1. 互动书的核心不是「小屏幕上的书」,是「能动手玩的概念」
2. 反预期 ≠ 噱头。每一条「违反直觉」都要有书里的具体数据 / 案例支撑
3. **数学一定先在 Node 里测过再放上线**。AI 生成的数学代码即使语法没错也可能微妙地错
4. API key 永远不进小程序包。这一条没有"通融"余地
5. 少即是多。5 个 tabBar、< 500 KB 包体、< 2000 行代码,是 SuperBox 的甜区

## 贡献

新加一个 skill 的步骤见 [CONTRIBUTING.md](CONTRIBUTING.md)。

简单说:fork → 加一个文件夹到 `skills/` → SKILL.md 加 frontmatter + 提示词 → example.html 做 HTML 预览 → PR。

## 致谢 · 基于这些项目

- [`nexu-io/html-anything`](https://github.com/nexu-io/html-anything) —— Skill 文件夹注册表模式
- [`ViviennaMAO/FinancialCycle`](https://github.com/ViviennaMAO/FinancialCycle) —— Native 脚手架原型,NPV/IRR/WACC simulator
- [`ViviennaMAO/money_banking_financial_market`](https://github.com/ViviennaMAO/money_banking_financial_market) —— Taro 形态,Leitner 间隔复习
- [`ViviennaMAO/Option-Learning`](https://github.com/ViviennaMAO/Option-Learning) —— BSM / Payoff / 三层缓存 / Yahoo Finance 静态同步

## License

Apache-2.0
