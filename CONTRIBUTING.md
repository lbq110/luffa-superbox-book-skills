# Contributing

## 加一个新 simulator skill

```
skills/simulator-<name>/
├── SKILL.md             frontmatter + 提示词
├── math.js              纯函数,可在 Node 跑
├── test.js              至少一个教材标准题断言
├── simulator-config.js  data/simulators.js 里要 paste 的条目
└── example.html         HTML 还原预览
```

### SKILL.md frontmatter 必填字段

```yaml
---
name: simulator-<name>            # 必须等于文件夹名
zh_name: "中文显示名"
en_name: "English Display Name"
emoji: "📊"                       # 一个 emoji
description: "≤ 60 字一句话简介"
category: simulator               # 或 style
scenario: finance                 # finance / business / research / macro
tier: starter-kit                 # 可选,放进首页推荐
recommended: 1                    # 可选,picker 排序
tags: ["..."]
example_format: html
example_tagline: "..."
example_desc: "..."
formula_check:                    # 验证 manifest,对 simulator 必填
  - input: "yourFn(0.1, [1,2,3])"
    expected: 4.5
    tolerance: 0.001
---
```

### 提示词正文格式

参考已有的 simulator SKILL.md。模板:

```
【意图】
一句话讲这个 simulator 解决什么"反预期"教学目标。

【布局】六段式
1. 概念卡:公式 + 一段话
2. 情景按钮:列出 4-6 个故事化情景
3. 输入区:列出滑块 / 数字 / 现金流
4. 实时结果:大号数字
5. 对照表格:沿什么维度变化
6. 动态 insight:几个判断分支

【设计细节】
- 单位约定、step 取值、配色
- 如何映射到 scaffold-native 的通用 simulator 页

【硬约束】
- 教材标准题(再说一遍)
- Node 测试通过才能 PR
- 任何 wx.* 调用 = reject
```

### math.js 约束

- 只 require Node 内置模块,不 require `wx`、`taro` 等运行时
- 导出至少一个名字跟 simulator-config.js 里 `compute` 字段一致的函数
- 函数签名 `({ params, scenario }) => result`,result 必须有 `primary` (字符串展示) 和(可选)`rows[]` (用于对照表)

### test.js 约束

```javascript
const { yourFn } = require('./math.js');

function assertClose(label, actual, expected, tol = 0.001) { /* ... */ }

assertClose('textbook', yourFn(...), KNOWN_VALUE);

if (process.exitCode) { console.log('❌ FAILED'); process.exit(1); }
console.log('✓ all checks pass');
```

PR 前确认 `node skills/simulator-<name>/test.js` 全绿。
**或者**跑一键 validator,会校验 frontmatter + 跑所有 simulator 测试:

```bash
node scripts/validate-skills.mjs
```

加完 skill 后记得重新生成静态 picker(它会扫盘把新 skill 写进 manifest):

```bash
node scripts/build-index.mjs
```

CI / pre-commit hook 都可以直接调这两个脚本,不需要装任何 npm 依赖。

### example.html 约定

- 用纯 HTML + CSS,**不要引外部 JS**
- 模拟一个 380px 宽的手机屏(`.phone { width: 380px }`)
- 配色用 `tokens.json` 的颜色(如果有同名 style skill,直接复用 token)
- 展示六段式的视觉,不需要交互

## 加一个新 style skill

```
skills/style-<name>/
├── SKILL.md         frontmatter + 视觉规则
├── tokens.json      JSON 设计令牌
└── example.html     2-3 个手机屏并列展示
```

例如把已有的 style 改色为浅蓝主题:复制 `skills/style-financial-quant/` 整个文件夹,改 `tokens.json` + `example.html` 配色,改 SKILL.md 的【适用书目】。

## PR Review 标准

- [ ] 文件夹名匹配 `name` frontmatter
- [ ] simulator: `node test.js` 全绿
- [ ] simulator: math.js 没有 `wx.*` / `Taro.*` 调用
- [ ] example.html 双击能在 Chrome 看到效果
- [ ] SKILL.md 的【硬约束】明确列出至少一条
- [ ] `tags` 至少 2 个

## 不接受的 PR 类型

- **没有 example.html 的 skill** —— picker 没法预览
- **没有 test.js 的 simulator** —— 上线前没法验证数学
- **example.html 引入 `<script>` 外链** —— 会被 sandbox 拦
- **公式没有教材出处** —— 反预期 ≠ 凭空捏造
- **配色用纯黑纯白** —— 看 design tokens 注释
