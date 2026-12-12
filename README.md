# Christmas Gala Programme 2026 — Diaspora Insurance

Single-page Next.js + Tailwind CSS v4 site reproducing the A4 programme, built mobile/tablet-first.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- `src/app/page.tsx` – the page (programme items are in the `programme` array)
- `src/components/icons.tsx` – the gold icons and ornamental divider (inline SVG)
- `src/app/globals.css` – colours sampled from the PDF (`pine`, `arch`, `gold`, `champagne`, `sun`)
- `public/` – artwork extracted from the PDF (decorations, arch pattern, logo, social icons)
- Fonts are local: Inter (body) and the original display face subset for "CHRISTMAS GALA".
  The display subset only contains the letters C H R I S T M A G L — use another face for any new headline text.
