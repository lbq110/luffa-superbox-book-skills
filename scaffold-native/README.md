# scaffold-native · Native miniprogram 脚手架

WXML / WXSS / JS 写的最小可跑骨架,**~25 KB**(填内容前)。导入 Luffa Cloud-Devtools 立刻能看到空首页和 3 个 tabBar。

## 你要改的 3 处

1. `miniprogram/project.config.json` —— 把 `TCMPPappid` 改成你在 Luffa 控制台拿到的 AppID
2. `miniprogram/app.js` —— 改 `bookTitle` / `bookEnTitle` / `author`
3. `miniprogram/data/chapters.js` —— 按 [chapter schema](../schemas/chapter.schema.json) 填入第一章

填好后,刷新 IDE 模拟器,首页就会出现第一章卡片。

## 接下来按需扩展

| 想做什么 | 在哪里改 |
|---|---|
| 加一个模拟器 | 在 `skills/simulator-*/` 里挑一个 → 把它的 `math.js` 内容追加到 `miniprogram/utils/math.js` → 在 `miniprogram/data/simulators.js` 里注册 → 在 `miniprogram/app.json` tabBar 里加一项(可选) |
| 接实时数据 | 选 `proxy-templates/` 里的一种部署 → 把 URL 填进 `miniprogram/utils/proxy.js` `PROXY_BASE` → 在 `SERIES` 里登记你要的数据序列 |
| 换设计风格 | 用 `skills/style-*/SKILL.md` 里的 tokens 覆盖 `miniprogram/app.wxss` 顶部的颜色/字体常量 |
| 双语 | 在每个 `chapters.js` 章节里加 `title_en` 等字段。`app.js` 已经把 Luffa 系统语言读到 `globalData.luffaLang`,在页面里按它挑字段。 |

## 目录速查

```
miniprogram/
├── app.{js,json,wxss}        全局配置 / 全局样式
├── project.config.json       IDE 配置(改 AppID)
├── sitemap.json
├── pages/
│   ├── index/                首页:章节卡片 + 可选实时仪表盘
│   ├── chapter/              通用章节详情页(?id=N) — 读 data/chapters.js 渲染
│   ├── simulator/            ⭐ 通用模拟器(?key=npv) — 读 data/simulators.js 渲染六段式
│   └── twist/                反预期总览页
├── utils/
│   ├── luffa.js              Luffa 原生桥接(safeLuffa + shareToLuffa)
│   ├── cache.js              12h TTL wx.storage 封装
│   ├── proxy.js              外部 API 客户端(配合 proxy-templates/)
│   └── math.js               所有公式(空,从 skills/simulator-*/math.js 追加)
└── data/
    ├── chapters.js           章节内容(空数组)
    └── simulators.js         模拟器配置(空对象)
```

## 真机测试前的检查

- [ ] AppID 已填,`project.config.json` 里没有 `REPLACE_WITH_YOUR_APPID`
- [ ] 至少 1 章数据在 `chapters.js`
- [ ] 如果接了实时数据:Luffa 控制台 `request 合法域名` 加了代理域名,且等了 1 分钟生效
- [ ] 包体 < 2 MB(SuperBox 硬限)— native 通常 < 500 KB
- [ ] tabBar 不超过 5 个
