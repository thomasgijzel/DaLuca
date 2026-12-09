# Rick Daluca — website 2027

Volledig herontwerp van rickdaluca.nl in Next.js 16 + Tailwind CSS v4 + shadcn/ui.

- **Strategie, sitemap, teksten, design system, SEO en conversie:** [`docs/REDESIGN.md`](docs/REDESIGN.md)
- **Alle teksten en data:** [`content/site.ts`](content/site.ts)
- **Design tokens:** [`app/globals.css`](app/globals.css) (`@theme`)

## Starten

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structuur

```
app/                 routes (home, [service], boeken, sitemap, robots, OG-image)
components/ui/       shadcn-componenten (button, badge, accordion, input, icons)
components/site/     nav, footer, mobile CTA-bar, reveal, glow-card, logo
components/sections/ homepage-secties
content/site.ts      één bron voor alle copy
lib/                 utils, JSON-LD schema
```

## Nog te doen vóór livegang

- [ ] Echte reviews, prijzen, foto's/video, logo-SVG, WhatsApp-nummer en KvK invullen (`content/site.ts`, `public/images`)
- [ ] Formulier koppelen aan Resend (`app/boeken/actions.ts`) en Turnstile toevoegen
- [ ] Exacte Mixcloud-URL's per mix invullen
- [ ] Deploy op Vercel, DNS omzetten, 301 `/contact` → `/boeken` staat al in `next.config.ts`
