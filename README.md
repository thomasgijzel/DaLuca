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

- [x] Logo, portret, setup-foto en twee live-clips verwerkt
- [ ] Echte reviews, prijzen, WhatsApp-nummer en KvK invullen (`content/site.ts`)
- [ ] Logo als SVG (huidige PNG is 386 px breed; scherp tot ±150 px op het scherm)
- [ ] Formulier koppelen aan Resend (`app/boeken/actions.ts`) en Turnstile toevoegen
- [ ] Exacte Mixcloud-URL's per mix invullen
- [ ] Deploy op Vercel, DNS omzetten, 301 `/contact` → `/boeken` staat al in `next.config.ts`

## Media

- Video's staan gecomprimeerd (H.264, faststart) in `public/videos/reels/` en worden aangestuurd via `liveClips` in `content/site.ts`. Originelen staan in `media-bron/videos/` (niet online).
- Nieuwe clip toevoegen:

  ```
  ffmpeg -i bron.mp4 -vf scale=540:-2 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -r 30 -c:a aac -b:a 96k -movflags +faststart public/videos/reels/naam.mp4
  ffmpeg -ss 1 -i bron.mp4 -frames:v 1 -q:v 5 public/videos/reels/naam-poster.jpg
  ```

- Telefoonvideo's zijn vaak HEVC/H.265; die spelen niet in Chrome op Windows of Firefox, dus altijd omzetten.
- `public/logo/logo-allround-dj-licht.png` is het aangeleverde logo met lichte ondertitel voor de donkere site.
