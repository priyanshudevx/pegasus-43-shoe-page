# NikeShoePage

Next.js + Tailwind CSS shoe page for the Nike Pegasus 43, built for a 375px phone screen.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and resize the browser to 375px wide (or use device toolbar).

## Page order

1. Photo (fixed 375 × 320px box)
2. Name, colorway and price ($140, Black/White-Volt)
3. Size buttons — all 26 sizes, 44 × 44px each; sold-out sizes greyed out in place, low-stock sizes marked "Only a few left"
4. Tech copy
5. Reviews

Size and stock data lives in `data/pegasus-43.json`.
