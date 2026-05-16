# Luffa SuperBox · Interactive Book Skills

> **Turn a non-fiction book into a miniprogram readers can actually play with — 8-12 hours, AI does 80%.**
>
> Inspired by [`nexu-io/html-anything`](https://github.com/nexu-io/html-anything)'s **skill-folder registry** pattern, but the target is a Luffa SuperBox miniprogram instead of HTML.

<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

---

## What this is

A reusable scaffold + skill template set extracted from three real interactive-book projects on Luffa SuperBox:

- [FinancialCycle](https://github.com/ViviennaMAO/FinancialCycle) — Native miniprogram, 11 chapters, NPV/IRR/WACC
- [money_banking_financial_market](https://github.com/ViviennaMAO/money_banking_financial_market) — Taro 4 + React 18, 25 chapters, Leitner spaced repetition
- [Option-Learning](https://github.com/ViviennaMAO/Option-Learning) — Taro, 12 chapters, BSM + payoff curves

Next time you want to build an interactive book, **don't reinvent the wheel** — `cp` + edit 3 placeholders + fill chapter data and you're shippable.

## 30-second quickstart

```bash
git clone https://github.com/YOUR-USERNAME/luffa-superbox-book-skills
cd luffa-superbox-book-skills

# 0. Browse all skills in your browser (no build tool, no server)
open index.html

# 1. See a working example end-to-end
node examples/financial-cycle-mini/test-math.js
# Open examples/financial-cycle-mini/miniprogram/ in Luffa Cloud-Devtools

# 2. Copy the scaffold to start your own book
cp -r scaffold-native ~/my-book

# 3. Edit 3 placeholders
#    - miniprogram/project.config.json → TCMPPappid
#    - miniprogram/app.js → bookTitle
#    - miniprogram/data/chapters.js → first chapter

# 4. (Optional) reuse a pre-built simulator
cat skills/simulator-npv-cycle/math.js >> ~/my-book/miniprogram/utils/math.js
```

## Tooling

```bash
node scripts/validate-skills.mjs    # validate frontmatter + run every simulator test
node scripts/build-index.mjs        # regenerate the static index.html picker
```

Both scripts have zero dependencies — just Node 18+.

## Deploy the picker to the public web (with Basic Auth)

See [`deploy/vercel-deploy.md`](deploy/vercel-deploy.md). 30 seconds on Vercel:

```bash
gh repo create luffa-superbox-book-skills --public --source=. --push
# Then on vercel.com:
#   1. Import the GitHub repo
#   2. Add env vars AUTH_USER + AUTH_PASS
#   3. Deploy → done
```

`middleware.js` wraps every request in HTTP Basic Auth, so anyone visiting
`https://<your-project>.vercel.app/` gets a password prompt before seeing the
picker. Credentials live in Vercel env vars, never in git.

## Repo layout

```
luffa-superbox-book-skills/
├── scaffold-native/             ⭐ Native miniprogram scaffold (~25 KB empty)
├── scaffold-taro/               Taro + React + TS (TBD; native is preferred)
│
├── skills/                      ⭐ Skill-folder registry (html-anything pattern)
│   ├── style-financial-quant/         Dark fintech (finance / valuation books)
│   ├── style-psychology-experiment/   Light experiment look (behavioral econ)
│   ├── style-business-case-study/     Paper + glass (business case books)
│   ├── simulator-npv-cycle/           NPV cycle-aware (textbook 13.7236 ✓)
│   ├── simulator-irr-cycle/           IRR Newton-Raphson (textbook 15.24% ✓)
│   ├── simulator-wacc-capm/           WACC + CAPM (textbook 9.00% ✓)
│   ├── simulator-black-scholes/       BSM call/put/delta (textbook 10.4506 ✓)
│   ├── simulator-payoff-multileg/     Multi-leg option payoff
│   ├── simulator-taylor-rule/         Taylor Rule (1993)
│   ├── simulator-unit-economics/      LTV/CAC SaaS unit economics
│   └── simulator-anchoring-experiment/ Tversky & Kahneman (1974) anchoring
│
├── schemas/                     Chapter / scenario / simulator JSON Schema
├── proxy-templates/             Live-data integrations (3 patterns)
│   ├── vercel/                  Private APIs needing a key (FRED etc)
│   ├── cloudflare-worker/       Vercel equivalent, faster edge
│   └── github-actions-static/   Free public APIs (Yahoo Finance etc)
│
├── examples/
│   ├── financial-cycle-mini/    ⭐ 《金融周期》Ch.1 + NPV (style-financial-quant)
│   └── psychology-mini/         ⭐ 《思考快与慢》Ch.11 + anchoring (style-psychology)
│
├── scripts/
│   ├── validate-skills.mjs      One-shot validator (frontmatter + tests + JSON)
│   └── build-index.mjs          Regenerate index.html picker
│
├── index.html                   ⭐ Static skill picker (open in any browser)
├── docs/                        Architecture + per-phase guides
├── checklists/                  ☐ Lists for 7 phases
└── LICENSE                      Apache-2.0
```

## Each skill is a folder

```
skills/<skill-name>/
├── SKILL.md         Frontmatter + AI prompt (intent / layout / constraints)
├── example.html     Double-clickable HTML preview
├── math.js          (simulators only) Pure functions, Node-testable
├── test.js          (simulators only) Textbook validation harness
├── simulator-config.js  (simulators only) Paste into data/simulators.js
└── tokens.json      (styles only) Design tokens
```

Adding a new skill = adding a folder.

## Three rules you must not break

1. **Don't shove the whole book in.** Interactive book value comes from "rewritten as playable", not "the book on a smaller screen".
2. **Simulators must be counter-intuitive.** If users change parameters and the result matches their guess, they won't change anything twice.
3. **API keys never ship inside the miniprogram bundle.** All external APIs through a proxy.

## 7 phases

| Phase | Who | Duration | Checklist |
|---|---|---|---|
| 0 Content design | **You** (AI assists only) | 4-6h | [`checklists/phase-0-content.md`](checklists/phase-0-content.md) |
| 1 Register console | You (manual) | 10m | [`checklists/phase-1-luffa-console.md`](checklists/phase-1-luffa-console.md) |
| 2 Scaffold | AI (you review) | 30m | [`checklists/phase-2-scaffold.md`](checklists/phase-2-scaffold.md) |
| 3 Math + data | AI (you MUST validate math) | 1-2h | [`checklists/phase-3-math.md`](checklists/phase-3-math.md) |
| 4 Pages | AI (you set UI priorities) | 3-5h | [`checklists/phase-4-pages.md`](checklists/phase-4-pages.md) |
| 5 Live data (optional) | AI codes + you deploy | 30-60m | [`checklists/phase-5-data.md`](checklists/phase-5-data.md) |
| 6 Deploy | You (manual) | 30m | [`checklists/phase-6-deploy.md`](checklists/phase-6-deploy.md) |
| 7 Audit + publish | You + Luffa reviewers | 1-3 days | [`checklists/phase-7-audit.md`](checklists/phase-7-audit.md) |

## License

Apache-2.0
