# Prompt Notes

github me ek project banao name to NikeShoePage

Build a Next.js shoe page with Tailwind CSS from my page plan in this folder and "Pegasus 43 size and stock list".

Rules:
- Fit a 375-pixel phone screen with no pinching and no sideways scrolling.
- Use the first-screen order from my page plan.
- Show price $140 and colorway Black/White-Volt once, above the sizes.
- Show all 26 sizes in display_order as a grid of large tap buttons, labelled with size_label, like M 9 / W 10.5.
- Grey out the sold-out sizes M 3.5, M 10, M 15.5 and M 16, and make them not tappable.
- Add a small "Only a few left" note on every size whose stock_status is low_stock.
- Put the photo in a fixed-size box so the sizes never jump while it loads.

Hand back a working Next.js page with Tailwind CSS that I can run locally and open at phone size. Also save this request in a file called PROMPT_NOTES.md.

## Page plan (375px phone, first-screen order)

1. Photo — 375 × 320px fixed-height box
2. Name and price — 343 × 76px, 16px side padding
3. Size buttons — 343 × 252px grid, each button 44 × 44px, 8px gap, 6 per row, 5 rows; sold-out sizes greyed out in place so other buttons never shift
4. Tech copy — 343 × auto px, 16px side padding
5. Reviews — 343 × auto px, 16px side padding
