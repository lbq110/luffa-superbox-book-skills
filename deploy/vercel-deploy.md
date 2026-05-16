# 部署 index.html 到公网 · Vercel + Basic Auth

把整个仓库部署到 Vercel,根目录的 `index.html` 就是 skill picker,**前面加一层 Basic Auth 密码墙**。
访问者要先输入用户名 + 密码才能看到内容。

iframe 自动复用同一份 Authorization header,所以 picker 加载 `skills/*/example.html` 也走密码保护。

## 部署 6 步

1. **把仓库 push 到 GitHub**

   ```bash
   cd /Users/lubinquan/Desktop/study/luffa/luffa-superbox-book-skills
   gh repo create luffa-superbox-book-skills --public --source=. --push
   # 或者私有 repo:
   # gh repo create luffa-superbox-book-skills --private --source=. --push
   ```

2. **vercel.com → Add New → Project** → 选刚 push 的 repo → **Import**

3. **配置页面**
   - Framework Preset: **Other**
   - Root Directory: `./`(默认)
   - Build Command / Output Directory:**都留空**
   - **不要立刻点 Deploy**

4. **展开 "Environment Variables"** 加两条:

   | Name | Value | Environment |
   |---|---|---|
   | `AUTH_USER` | (你想要的用户名,例如 `viv`) | Production / Preview / Development **三个都勾** |
   | `AUTH_PASS` | (你的密码,从 `DEPLOY_SECRETS.local.md` 复制) | 三个都勾 |

   ⚠️ 别把密码贴进 `vercel.json` 或代码 —— 任何人 clone 仓库都能看到。

5. **点 Deploy**。约 30 秒后 Vercel 给你一个 URL,形如 `https://luffa-superbox-book-skills.vercel.app`。

6. **打开 URL 验证**
   - 浏览器弹密码框 → 输入第 4 步的 user/pass
   - 进入 picker,左边 11 个 skill 列表 + 右边 iframe 预览
   - 切换不同 skill,iframe 加载 `example.html` 应该也通过(不会再次弹密码,浏览器自动复用)

## 改密码

Vercel dashboard → Settings → Environment Variables → 改 `AUTH_PASS` 的值。
**改完必须点 "Redeploy"**(右上角"..."→ Redeploy),env 才会被新 deployment 读到。

## 想换成 Cloudflare Pages?

把 `middleware.js` 改成 `functions/_middleware.js`,内容几乎一样,但 API 用 Cloudflare 风格:

```js
export async function onRequest({ request, env, next }) {
  const auth = request.headers.get('Authorization')
  const expected = 'Basic ' + btoa(env.AUTH_USER + ':' + env.AUTH_PASS)
  if (auth !== expected) {
    return new Response('Authentication required', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="luffa-book-skills"' }
    })
  }
  return next()
}
```

然后 Cloudflare Pages 把 `AUTH_USER` / `AUTH_PASS` 加进 Production env。

## 故障排除

| 现象 | 原因 | 修复 |
|---|---|---|
| 部署后 500 错 + "AUTH_USER / AUTH_PASS env not set" | env 配了但函数没 redeploy | 触发空 commit 重新部署:`git commit --allow-empty -m 'redeploy' && git push` |
| 密码框弹但输对了还是 401 | env 名字打错(常见:写成 `AUTH_PASSWORD` 而不是 `AUTH_PASS`) | Vercel dashboard → Env 检查名字 |
| 部分 iframe 加载失败但首页 OK | iframe `src` 是绝对 URL 跨域 | 检查 `index.html` 里 iframe.src 是相对路径,不是绝对 URL |
| 想要"记住我" 30 天免输入 | 浏览器自带 Basic Auth 默认就是会话级 | 浏览器自动:用 keychain 记住的密码不会过期 |

## 想撤销公开访问?

最快:Vercel dashboard → 项目 → Settings → Delete Project。
或者把 GitHub repo 改成 private,然后 Vercel 项目会变成不可达(对未授权访问者)。
