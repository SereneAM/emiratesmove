# 🇦🇪 Emirates Move — UAE Relocation Cost Calculator

**Can you afford to move to the UAE? Find out in 60 seconds.**

A free, interactive calculator that estimates the true monthly cost of relocating to the UAE — covering rent, school fees, groceries, transport, visa costs, and the hidden expenses most people miss.

🔗 **Live at [emiratesmove.com](https://emiratesmove.com)**

## What it does

Users walk through four steps and get a full financial picture:

1. **Location** — pick an emirate and neighbourhood (70+ areas across all 7 emirates, each with its own cost multiplier)
2. **Household** — salary (any currency), housing allowance, bedrooms, spouse, children, school curriculum
3. **Lifestyle** — cars, grocery style, dining out frequency, gym, domestic help
4. **Results** — monthly breakdown, food analysis, one-time setup costs, savings rate verdict, and practical tips

All figures are based on 2025/2026 estimates and can be viewed in 17 currencies.

## Tech stack

- **Framework:** Next.js (App Router)
- **UI:** React, single-file component with inline styles
- **Hosting:** Vercel
- **Domain:** Namecheap (emiratesmove.com)

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  Calculator.jsx   ← main calculator component (all UI + logic)
  globals.css      ← minimal global resets
  layout.js        ← metadata, SEO tags, font loading
  page.js          ← entry point, renders <Calculator />
public/
  favicon.ico
```

## Feedback

Spot something outdated or inaccurate? Email [feedback@emiratesmove.com](mailto:feedback@emiratesmove.com).
