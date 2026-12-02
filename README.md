# Mini Blocks — Resin Art Portfolio & Gallery by Ruchik Chaudhari

A luxury editorial portfolio and e-commerce gallery for **Mini Blocks**, the resin art studio of independent artist **Ruchik Chaudhari**, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React—engineered for zero-backend static deployment on **Cloudflare Pages** with **WhatsApp** as the primary sales and commission channel.

## Features

- **Editorial Gallery Design**: Warm ivory (`#F7F4EE`), charcoal (`#202020`), soft beige (`#E9E1D5`), and muted gold (`#B69A65`) palette paired with `Cormorant Garamond` & `Plus Jakarta Sans` typography.
- **Complete Pages**:
  - `/` — Editorial Homepage (Hero, Featured Collections, Featured Artworks, Artist Story, Custom Commissions, Collector Reflections, Studio Journal)
  - `/shop/` — Filterable & searchable Artwork Collection with category tabs, sorting (newest, popularity, price), and availability badges (`Available`, `Made to Order`, `Sold`)
  - `/shop/[slug]/` — Individual Artwork Detail pages with image zoom lightbox, specifications, `Product` JSON-LD, sticky mobile CTA, and pre-filled WhatsApp enquiry/order buttons
  - `/about/` — Artist story, journey, and 4-stage creative process
  - `/custom-orders/` — 5-step bespoke commission guide
  - `/contact/` — Direct WhatsApp concierge, studio details, and optional WhatsApp-routed enquiry form
- **Centralized WhatsApp Integration**: Configure phone number, URLs, and pre-filled message templates in `lib/config.ts` and `lib/whatsapp.ts`.
- **SEO & Accessibility**: Per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, JSON-LD structured data, and `prefers-reduced-motion` support.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and update with your details:
   ```bash
   cp .env.example .env.local
   ```

3. **Run local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Managing Artworks & Live Google Sheets Catalog

The website reads your live product catalog from Google Sheets (`NEXT_PUBLIC_GOOGLE_SHEET_ID` in `lib/config.ts` / `.env.local`) and automatically falls back to `data/products.ts` if offline or private.

1. Open your Google Sheet: `https://docs.google.com/spreadsheets/d/1NcDV-kFnfihy-SxdPQZpFtgBqL8nhEBuxDA4xgiRpCU/edit`
2. Click **Share** → **General access** → **Anyone with the link (Viewer)** so the live site can fetch the `Artworks` tab.
3. Edit prices, availability (`Available`, `Made to Order`, `Sold`), or add new rows—changes appear live on `/`, `/shop/`, and `/shop/view/?slug=...` without rebuilding.

### Dynamic Image Options (in the `images` column)
Separate multiple gallery images with `|` (e.g. `img1 | img2`):
- **Google Drive**: Paste any Google Drive share link (`https://drive.google.com/file/d/FILE_ID/view?usp=sharing`) — the site automatically converts it to a direct high-res image URL.
- **Cloudflare R2 / Cloudinary / CDN**: Paste any direct `https://...` image URL.
- **Local Studio Photos**: Place files in `public/images/` and reference `/images/filename.png`.

## Deploying to Cloudflare Pages

This project uses Next.js static export (`output: "export"` in `next.config.ts`) and `wrangler.jsonc` (`pages_build_output_dir: "./out"`), requiring zero Node.js server runtime.

### Option 1: Cloudflare Pages Git Integration (Recommended)
1. Push this repository to GitHub or GitLab.
2. In the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Set:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Add your `NEXT_PUBLIC_*` environment variables in Cloudflare Pages **Settings → Environment variables**.

### Option 2: Direct CLI Deployment via Wrangler
```bash
npm run build
npx wrangler pages deploy out --project-name=ruchik-chaudhari-resin-art
```
