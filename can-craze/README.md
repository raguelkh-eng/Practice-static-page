# Can Craze

A recreation of the "Can Craze" energy-drink landing page, built with React + TypeScript + Tailwind CSS (Vite).

## Structure

```
src/
  components/
    Navbar.tsx        – top nav with logo, links, mobile menu
    Hero.tsx           – "Win Extreme Prizes" promo banner
    BrandSection.tsx   – reusable section per brand (Monster, Prime, Red Bull, Burn, Sting)
    ProductCard.tsx    – single product card (image, name, description, CTA)
    CanGraphic.tsx      – CSS-gradient can illustration (no external images needed)
    Footer.tsx
  data/
    products.ts        – all brand + product content lives here
  types.ts              – shared TypeScript types
  App.tsx               – assembles Navbar + Hero + all BrandSections + Footer
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
```

## Notes

- Product cans are drawn with pure CSS gradients (`CanGraphic.tsx`) so the project has zero external image dependencies. Swap in real product photos by replacing `<CanGraphic />` with an `<img />` inside `ProductCard.tsx`.
- All copy/colors per brand live in `src/data/products.ts` — add or edit products there and the grid updates automatically.
- Tailwind is fully configured (`tailwind.config.js`, `postcss.config.js`); the "Archivo Black" display font is loaded via Google Fonts in `index.html`.
