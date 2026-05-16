# GitHub Actions → 静态 JSON · 适合免 key 的公开数据

不需要服务器、不需要 API key、不需要 wrangler。GitHub Actions 每天 02:00 UTC 跑一次 `scripts/fetch-data.mjs`,
把抓到的数据写成 JSON 文件 commit 回 repo,然后通过 **jsDelivr CDN** 或 **raw.githubusercontent** 提供给小程序。

## 跟其他方案选哪个?

| 维度 | Vercel / CF Worker | GitHub Actions 静态 |
|---|---|---|
| 适合数据源 | 需要 API key 的私有 API | 完全公开的 API (Yahoo Finance / 政府公开数据) |
| 用户交互 | 用户改参数实时打 API | **不行** — JSON 是固化的 |
| 更新频率 | 实时(配合 1h 缓存) | 每天 1 次(可调) |
| 部署成本 | ~10 分钟 | ~5 分钟 |
| 运行成本 | Vercel 100GB/月免费 | **0 元** |
| 加固 / 反爬 | 可加 rate limit | 没必要,CDN 兜底 |

**用法快速判断**:你的小程序需要的数据是不是"用户改参数 → 服务器返回不同结果"?
- 是 → Vercel / Cloudflare 代理
- 否(用户只是读最新指标) → GitHub Actions 静态 JSON

## 部署 4 步

1. **把这份 `github-actions-static/` 的内容拷到一个 GitHub 仓库的根**
   (或者直接 fork luffa-superbox-book-skills,这个仓库已经带了完整结构)

2. **在仓库 Settings → Actions → General → Workflow permissions 勾 "Read and write permissions"**
   (允许 Action 自动 commit data/*.json 回 repo)

3. **改 `scripts/fetch-data.mjs` 里的 `SOURCES`**
   - 改 tickers / 数据源
   - 如果你的 API 不是 Yahoo,改 `fetch` 函数

4. **Actions tab → data-sync → Run workflow**(手动触发一次,以后每天自动跑)

完成后,你的数据就在
- jsDelivr:`https://cdn.jsdelivr.net/gh/<user>/<repo>@main/data/mag7-latest.json`
- raw:`https://raw.githubusercontent.com/<user>/<repo>/main/data/mag7-latest.json`

## 接到小程序

把这两个 URL 都加到 `miniprogram/utils/proxy.js` 里(jsDelivr 主,raw 兜底):

```javascript
const CDN_PRIMARY  = (path) => `https://cdn.jsdelivr.net/gh/<user>/<repo>@main/data/${path}`;
const CDN_FALLBACK = (path) => `https://raw.githubusercontent.com/<user>/<repo>/main/data/${path}`;
```

Luffa 控制台 → 域名白名单 加两个域名:`https://cdn.jsdelivr.net` 和 `https://raw.githubusercontent.com`。

## 关于 jsDelivr 缓存

jsDelivr 有 12 小时 CDN 缓存,所以即使 Actions 刚 push 完,小程序看到的可能是旧版本。
两个解决:
- 在 URL 后加 `?v=<timestamp>` query 强刷,但这绕过了 CDN(慎用)
- 等到下次自然刷新(对每天 1 次更新的数据完全够)

## 排错

- **Actions 报权限错** → Settings → Actions → Workflow permissions → Read and write
- **Action 跑了但没 commit** → 检查 data/ 是否真的有变化 / 是否被 `.gitignore` 屏蔽
- **小程序拿不到数据** → 浏览器先打开 jsDelivr URL 看返回的 JSON 对不对
