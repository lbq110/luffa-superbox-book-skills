# Phase 5 · 实时数据集成 (30-60 分钟,可选)

不接也行,你的互动书能正常工作。但如果你的书涉及"市场 / 经济 / 实时数据",接上后的体验完全不同。

- [ ] 选代理方案(看 `proxy-templates/*/README.md` 对比)
  - [ ] **Vercel** —— 需要 API key 的私有 API(FRED / OpenAI / Polygon)
  - [ ] **Cloudflare Worker** —— Vercel 等价,边缘更快
  - [ ] **GitHub Actions 静态 JSON** —— 完全免费的公开 API(Yahoo Finance / 政府公开数据)
- [ ] 部署
  - [ ] Vercel/CF:申请 API key → push GitHub → import / wrangler deploy → 配 env / secret → 验证
  - [ ] GitHub Actions:fork 仓库 → 改 `fetch-data.mjs` 的 SOURCES → Actions 手动跑一次 → 看 data/ 有没有生成 JSON
- [ ] 浏览器**直接打代理 URL**验证返回 JSON(不要跳过这步)
- [ ] 把代理 URL 填进小程序
  - [ ] `miniprogram/utils/proxy.js` 顶部的 `PROXY_BASE`
  - [ ] 在 `SERIES` 里登记你要用的数据序列 + label + unit + note
- [ ] **关键:加 Luffa 控制台白名单**
  - [ ] Luffa 控制台 → request 合法域名 → 加代理域名(只到 host,不带路径)
  - [ ] 等约 1 分钟生效
- [ ] 在某个 simulator 配置里加 `liveData`(可选)
  - [ ] `{ series: 'DGS10', applyTo: 'baseRate', transform: 'rateToBaseRate' }`
  - [ ] simulator 页会出现 📡 按钮,点了把实时值塞进对应输入

**两个最常见的坑**:
1. **env 配了但函数没 redeploy** → push 一个空 commit 触发重新部署
2. **真机白屏** → 99% 是域名白名单没生效,等 1 分钟
