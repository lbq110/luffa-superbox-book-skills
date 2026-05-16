# examples/psychology-mini

最小可运行的"心理学互动书"示例 —— **《思考,快与慢》第 11 章(锚定效应) + 锚定实验 simulator**。

证明 scaffold + skill 不是只能做金融书 —— 同一套底座 + 换 style + 换 simulator + 换章节数据 = 完全不同领域的互动书。

## 3 步跑起来

```bash
# 1. 验证锚定实验数据
node test-math.js

# 2. 改 AppID
# miniprogram/project.config.json 里的 TCMPPappid

# 3. Luffa Cloud-Devtools "打开项目" → 选 examples/psychology-mini/miniprogram/
```

## 跟 financial-cycle-mini 有什么不一样

| 维度 | financial-cycle-mini | psychology-mini |
|---|---|---|
| Style skill | style-financial-quant (暗色金融) | style-psychology-experiment (浅色实验) |
| Simulator | simulator-npv-cycle (4 阶段 NPV) | simulator-anchoring-experiment (Tversky 1974) |
| Chapter | 《金融周期》Ch.1 周期心理 | 《思考,快与慢》Ch.11 锚定 |
| 反预期 | "经济越好股市越好"是错的 | "知道锚是随机的就免疫"是错的 |
| 视觉 | 暗底 + 金色 accent + 厚重 | 米白 + 衬线体 + 留白 |

**复用率**:`scaffold-native` 的 4 个页面 (`index/chapter/simulator/twist`) 一行没改 ——
只换了 `app.wxss` 的色板 / `app.json` 的 tab 文案 / `data/` 里填的内容。

## 关键看点

`miniprogram/pages/chapter/chapter.wxml` **没有为锚定章节做任何定制** —— 完全复用 scaffold 的"6 张笔记 + 反预期 quiz" 渲染逻辑,只是把 6 张卡片的 `type` 染上不同的实验报告色边(见 `app.wxss` 里 `.note-*` 重写)。

这就是模板的价值:**新书 = 新数据 + 新色板,不用碰任何渲染代码。**
