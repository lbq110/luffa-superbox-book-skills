# 架构 · 互动书 = 内容 + 模拟器 + 反预期

## 心智模型

一本互动书是 **三样东西的化合物**:

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   内容        +     模拟器       +     反预期事件      │
│   (chapters)        (simulators)        (twist quiz)    │
│                                                         │
│   章节笔记         参数化计算器        每章一道判断题  │
│   6-8 张卡片        改参数看反差        先猜再揭晓     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

少了任何一块,都退化成"普通的电子书"或"普通的计算器"。

## 三个不能违反的原则

1. **不要把整本书塞进去**。互动书的价值是"重写为可玩",不是"在小屏幕上再读一遍"。
   完整阅读体验请用户去买实体书。

2. **模拟器必须反预期**。如果用户改完参数得到的结果跟他猜的差不多,他不会再改第二次。
   设计模拟器时把"令人意外的输出"当目标,而不是"功能完整"。

3. **API key 永远不在小程序包里**。所有外部 API 走代理。包会被反编译,key 放进去 = 公开。

## 仓库的三层映射

```
心智模型               仓库目录                          作用
─────────────────────  ────────────────────────────────  ─────────────────────────
内容(章节)            schemas/chapter.schema.json       数据形状定义
                       scaffold-native/data/chapters.js  填章节内容的地方
                       scaffold-native/pages/chapter/    渲染章节(通用,不用改)
                       scaffold-native/pages/twist/      反预期总览(通用)

模拟器                 schemas/simulator.schema.json     配置形状
                       schemas/scenario.schema.json      情景模板形状
                       skills/simulator-*/               5 个预装可拷
                       scaffold-native/utils/math.js     公式纯函数
                       scaffold-native/data/simulators.js 注册表
                       scaffold-native/pages/simulator/  通用六段式页面

视觉                   skills/style-*/                   3 套设计令牌
                       scaffold-native/app.wxss          全局样式 + tokens

外部数据(可选)        proxy-templates/vercel/           需要 key 的私有 API
                       proxy-templates/cloudflare-worker/同上,等价方案
                       proxy-templates/github-actions-static/ 免 key 公开数据
                       scaffold-native/utils/proxy.js    小程序端客户端
```

## 模拟器的六段式骨架

每个 simulator 页面,从上到下都是这六段:

```
1. 概念卡           ── 公式 + 一段话解释,引用书的章节
2. 情景模板按钮     ── 4-6 个故事化预设(一键改所有参数)
3. 参数输入         ── 滑块 / 数字输入 / 现金流数组
4. 实时结果         ── 大号金色数字,参数变化立即重算
5. 对照表格         ── 同一参数在多个维度下的并排结果
6. 动态 insight     ── 根据当前结果生成的"作者口吻"评论
```

`scaffold-native/pages/simulator/simulator.wxml` 已经把这六段写死成模板。
你**不写 WXML**,只往 `data/simulators.js` 里加配置。一个 simulator ≈ 50 行 JS 配置 + 20 行公式。

## 数据流

```
用户拖滑块 / 点情景
        │
        ▼
data/simulators.js (config)
        │  inputs → paramValues
        ▼
pages/simulator/simulator.js (Page)
        │  paramValues → compute()
        ▼
utils/math.js[sim.compute]    ← 纯函数,可在 Node 跑测试
        │  result
        ▼
utils/math.js[sim.insightLogic]
        │  insight string
        ▼
WXML 渲染六段 UI
```

任何参数变化立即触发上面这条管道。没有 throttle / debounce —— 计算都在 < 1ms。

## Phase 0 的真正杠杆

整个流程里,**Phase 0 (内容设计)** 是 AI 含量最低、却最值钱的一步。

| Phase | AI 能做 | 你必须做 |
|---|---|---|
| 0 内容设计 | 提问引导 | 决定 3 个核心数学 / 每章反预期 / 章节地图 |
| 1 注册 | 几乎无 | 控制台填资料拿 AppID |
| 2 脚手架 | cp + 改 3 个占位 | 审查 + 决定 native/Taro |
| 3 数学 | 写公式 | **在 Node 里跑教材标准题验证** |
| 4 页面 | 写大部分 | 填章节地图 + 调 UI 优先级 |
| 5 实时数据 | 写代理 | 注册账号 + 部署 + 配 env |
| 6 部署 | 几乎无 | 域名白名单 + 包体检查 + 上传 |
| 7 审核 | 起草话术 | 提交 + 等审核 |

记住:**AI 解决执行,你解决判断**。
