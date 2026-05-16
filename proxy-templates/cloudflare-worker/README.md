# Cloudflare Worker 代理 · Vercel 的等价方案

跟 Vercel 版功能一致,但部署在 Cloudflare 的边缘网络上。**免费层 100K 请求 / 天**,对一本互动书够用到天荒地老。

## 跟 Vercel 选哪个?

| 维度 | Vercel | Cloudflare Workers |
|---|---|---|
| 部署门槛 | GitHub repo + 网页点 5 下 | 装 wrangler CLI |
| 免费请求 | 100GB 流量/月 | 100K req/天 |
| 冷启动 | ~50-200ms | ~5-20ms |
| 边缘节点 | ~20 个 | ~300 个 |
| 适合人群 | 不想装 CLI | 已用 Cloudflare |

**没强偏好就用 Vercel** —— GitHub import 比命令行装 wrangler 简单得多。

## 部署 5 步

```bash
npm install -g wrangler
wrangler login                                  # 浏览器登录 Cloudflare
wrangler secret put UPSTREAM_API_KEY            # 粘贴你的 API key
wrangler deploy                                 # ~5 秒
```

输出:`https://book-data-proxy.<your-account>.workers.dev`

## 验证

```bash
curl 'https://book-data-proxy.<account>.workers.dev/?series=DGS10'
```

应该看到 JSON。常见报错跟 Vercel 那份 README 列的一样:`UPSTREAM_API_KEY` 没设、series 不在白名单、SSL 暂时性错误。

## 接到小程序

跟 Vercel 一样:把 Worker URL 填进 `miniprogram/utils/proxy.js` 的 `PROXY_BASE`,然后 Luffa 控制台白名单加这个域名。

## 自定义为其他数据源

```javascript
const ALLOWED_PATHS = new Set(['AAPL', 'TSLA', 'NVDA']);

function buildUpstreamUrl(seriesId, limit, apiKey) {
  return `https://polygon.io/v2/last/trade/${seriesId}?apiKey=${apiKey}`;
}
```

## 改完代码怎么生效

| 改了什么 | 怎么生效 |
|---|---|
| `proxy.js` 代码 | `wrangler deploy` ~5s |
| Secrets (UPSTREAM_API_KEY) | `wrangler secret put` 后会立刻生效,不用 redeploy |
| Luffa 控制台白名单 | 保存后约 1 分钟生效 |
