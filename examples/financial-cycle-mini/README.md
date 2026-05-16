# examples/financial-cycle-mini

最小可运行的"互动书"示例 —— **1 章 + 1 个 NPV 模拟器**,可直接导入 Luffa Cloud-Devtools 预览。

基于 `github.com/ViviennaMAO/FinancialCycle` 的精简版,作为本仓库 scaffold + skill 的"hello world"。

## 3 步跑起来

```bash
# 1. 验证数学先(可选,但推荐)
node test-math.js

# 2. 改 AppID
# 打开 miniprogram/project.config.json,把 TCMPPappid 改成你在 Luffa 控制台拿的 ID

# 3. 在 Luffa Cloud-Devtools 里 "打开项目",选 examples/financial-cycle-mini/miniprogram/
```

进 IDE 模拟器后应该看到:

- **目录页**:第 1 章卡片 + 反预期 hook
- **NPV 模拟器**:4 个情景按钮 + 滑块 + 实时 NPV + 4 阶段对照表 + 动态 insight
- **章节详情**(点目录的卡):6 张笔记 + 反预期判断题(选错变红,选对变绿)
- **反预期总览**:第 1 章 hook 列表

## 文件清单

```
miniprogram/
├── app.{js,json,wxss}        书名 = "金融周期",4 个 tabBar(目录 / NPV / 反预期 / 模拟器隐藏)
├── project.config.json       ⚠️ AppID 是占位 "REPLACE_WITH_YOUR_APPID"
├── sitemap.json
├── pages/                    跟 scaffold-native 完全一样,这一份是 cp 出来的
│   ├── index/                首页:章节列表
│   ├── chapter/              章节详情(渲染 notes + twist quiz)
│   ├── simulator/            通用 simulator 页(读 data/simulators.js)
│   └── twist/                反预期总览
├── utils/
│   ├── luffa.js              Luffa 桥接(原样)
│   ├── cache.js              wx.storage TTL 缓存(原样)
│   ├── proxy.js              外部 API 客户端(未配置,跳过实时数据)
│   └── math.js               ⭐ NPV cycle-aware 公式已填好
└── data/
    ├── chapters.js           ⭐ 第 1 章已填好
    └── simulators.js         ⭐ NPV simulator 配置已填好
```

## 想扩展成完整 11 章版本?

不必 fork 这个 example。直接:

1. 用 `scaffold-native/` 做基础
2. 复制 `skills/simulator-{irr,wacc}-cycle/` 把 IRR / WACC 加进 utils/math.js + data/simulators.js
3. 把 11 章数据按 `schemas/chapter.schema.json` 的形状塞进 `data/chapters.js`
4. 如果要接 FRED 实时数据,看 `proxy-templates/vercel/`

## 验证脚本

`test-math.js` 在 Node 里直接 require `miniprogram/utils/math.js` 跑教材标准题。任何修改前后必须先跑。
