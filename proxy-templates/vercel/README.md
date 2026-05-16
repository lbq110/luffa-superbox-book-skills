# Vercel 代理 · 适合需要 API key 的数据源

适合 **FRED / OpenAI / Polygon / 任何需要鉴权的私有 API**。
4 步:接参 → 白名单 → env key → 1 小时边缘缓存。

## 部署 6 步

1. **申请 API key**(以 FRED 为例)
   去 fred.stlouisfed.org 注册 → 拿一个 32 字符 key。

2. **把这份仓库 push 到 GitHub**(单独一个 repo,或者把 `vercel/` 这个子目录单独剥出来)。

3. **vercel.com → Add New → Project** → 选刚 push 的 repo → Import。

4. **配置页面**
   - Framework Preset:**Other**
   - Root Directory:`./`(或 `proxy-templates/vercel/` 如果你只 push 了整个仓库)
   - Build Command / Output Directory:都留空
   - **不要立刻点 Deploy**

5. **展开 Environment Variables** 加一项:
   - Name:`UPSTREAM_API_KEY`
   - Value:第 1 步拿到的 key
   - Environment:Production / Preview / Development **三个都勾**

6. **点 Deploy**。约 30 秒后给你 `https://<project>.vercel.app`。

## 验证

浏览器打开 `https://<project>.vercel.app/api/proxy?series=DGS10` 应该看到一段 JSON。如果看到:

- **`env not set`** — env 配了但函数没 redeploy。让 AI 帮你 push 一个空 commit 触发自动 redeploy(干净不出错)。
- **`series not in whitelist`** — 改 `api/proxy.js` 里的 `ALLOWED_PATHS`。
- **SSL 错误** — 等 5-10 秒,Vercel 切版本中。

## 接到小程序

1. 复制 `https://<project>.vercel.app` 到 `miniprogram/utils/proxy.js` 的 `PROXY_BASE`。
2. 在 `SERIES` 里列出你想用的 id + label + unit + note(参考 `proxy.js` 顶部注释)。
3. **Luffa 控制台 → request 合法域名** → 加 `https://<project>.vercel.app`(只写域名,不带路径)。等 1 分钟生效。

## 自定义为其他数据源

只改两个地方:

```javascript
// 1. 在 api/proxy.js 改 ALLOWED_PATHS
const ALLOWED_PATHS = new Set(['AAPL', 'TSLA', 'NVDA']);

// 2. 改 buildUpstreamUrl() 指向你的 API
function buildUpstreamUrl(seriesId, limit, apiKey) {
  return `https://polygon.io/v2/last/trade/${seriesId}?apiKey=${apiKey}`;
}
```

## 改完代码怎么生效

| 改了什么 | 怎么生效 |
|---|---|
| `api/proxy.js` 代码 | `git push` → Vercel 自动重新部署 ~30s |
| Environment variables | Settings → Env 改完后**必须 Redeploy** 才生效 |
| Luffa 控制台白名单 | 保存后约 1 分钟生效,无需重新上传小程序 |
| 小程序里的 PROXY_BASE | 重新编译 + 上传小程序 |
