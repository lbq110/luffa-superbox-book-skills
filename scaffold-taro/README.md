# scaffold-taro · Taro + React + TypeScript

Taro 4.0.9 + React 18 + TS 写的最小可跑骨架。**~150 KB 源码 → 编译后 ~450 KB bundle**(含 Taro runtime)。
跟 [scaffold-native](../scaffold-native) 的页面布局、tabBar 5 段、章节/simulator 数据形状一一对应,只是技术栈不同。

## 跟 scaffold-native 选哪个?

| 维度 | scaffold-native | scaffold-taro |
|---|---|---|
| 包体 | ~200 KB | ~450 KB |
| 学习曲线 | WXML/WXSS 几乎零 | 已经会 React 才舒服 |
| 类型安全 | 无 | 完整 TypeScript |
| 组件复用 | 复制粘贴 WXML | `<PredictModal />` 一行调用 |
| Canvas 图表 | 难 | 容易(Option-Learning 范式) |
| 构建工具链 | 无 | Node 18-20 + webpack5 |
| 适合 | 内容型 / 数学型应用 | 复杂 UI / 你已经在写 React |

**默认选 native**,除非你符合以下情况:

1. 已经熟练写 React,不想学 WXML
2. 想画 Canvas 图表(IS-LM 双曲线、Payoff 损益曲线、Yield Curve…)
3. 计划接 Leitner 间隔复习这类需要复杂状态管理的功能

## 3 步跑起来

```bash
nvm use 20                                  # Taro 4 需要 Node 18-20
npm install --legacy-peer-deps
npm run build:weapp                         # 一次性编译到 dist/
npm run dev:weapp                           # 监视模式

# 然后 Luffa Cloud-Devtools 打开 dist/ (不是 src/)
```

## 你要改的 3 处

1. **`project.config.json`** —— 把 `appid` 改成你的 AppID
2. **`src/app.config.ts`** —— 改 `navigationBarTitleText`
3. **`src/data/chapters.ts`** —— 按 `Chapter` 类型填第一章

## 从 skills/simulator-* 复用预装公式

simulator skills 里的 `math.js` 是 ES5/CommonJS。要在 Taro 里用,**手动把它拷成 .ts** 加类型,
然后在 `src/utils/math.ts` 的 `MATH` 注册表里登记一行。完整示例见 `src/utils/math.ts` 的注释。

未来如果你想完全自动化,可以写个脚本 `scripts/sync-skills-to-taro.mjs`(本仓库目前还没附):
读取 `skills/simulator-*/math.js` → 加类型注解 → 写到 `src/utils/math.ts`。

## 目录速查

```
scaffold-taro/
├── package.json
├── tsconfig.json
├── babel.config.js
├── project.config.json       AppID 占位
├── config/index.ts           Taro 构建配置
└── src/
    ├── app.ts / app.config.ts / app.scss
    ├── data/
    │   ├── chapters.ts       Chapter[] (typed, 空数组)
    │   └── simulators.ts     Record<string, SimulatorDef> (typed, 空对象)
    ├── utils/
    │   ├── luffa.ts          Taro.invokeNativePlugin Promise wrapper
    │   ├── cache.ts          Taro.storage TTL 缓存
    │   ├── proxy.ts          外部 API 客户端
    │   └── math.ts           ⭐ 所有公式 + MATH 注册表
    ├── components/
    │   ├── SliderRow         滑块 + label + value 一行
    │   ├── ScenarioBar       横向 scroll 的情景按钮栏
    │   ├── PredictModal      先猜模态
    │   └── RevealModal       揭示模态
    └── pages/
        ├── home              首页:章节卡片
        ├── chapter           章节详情(读 chapters.ts 渲染)
        ├── simulator         通用六段式 simulator(读 simulators.ts + MATH 注册表渲染)
        └── twist             反预期总览
```

## 真机测试前的检查

- [ ] AppID 已填,`project.config.json` 里没有 `REPLACE_WITH_YOUR_APPID`
- [ ] 至少 1 章数据在 `data/chapters.ts` 的 `CHAPTERS` 数组里
- [ ] 至少 1 个 simulator 注册到了 `data/simulators.ts` + 对应 compute 函数加进了 `utils/math.ts` 的 `MATH`
- [ ] `npm run build:weapp` 不报错 → 看 dist/ 里有 app.js / app.json / 各 page 文件
- [ ] 包体 < 2 MB(SuperBox 硬限)
