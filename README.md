# The Brands Door — Next.js website

Rebuild of the old static Bootstrap site (`D:\well-known (1)`) in **Next.js 16 + Tailwind CSS 4**.

## Run it

```bash
npm install
npm run dev      # development → http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where things live

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Homepage |
| `app/about`, `app/contact` | About and Contact pages |
| `app/[slug]/page.tsx` | Shared template for all service pages (SEO, Google Ads, Bulk SMS …) |
| `content/pages/*.html` | Body text of each service page, converted from the old site |
| `content/pages.json` | Title / meta description / URL for each service page |
| `components/` | Header, footer, carousels, forms, floating WhatsApp button … |
| `lib/site.ts` | **Phone numbers, email, address, social links and the menu** — edit here |
| `public/image`, `public/image1` | Images copied from the old site (only the ones in use) |
| `scripts/migrate.js` | Script that converted the old `.html` pages into `content/pages` |

### Editing a service page

Edit its file in `content/pages/<slug>.html` (plain HTML; Tailwind classes work).
To re-convert everything from the old site instead (this overwrites manual edits):

```bash
node scripts/migrate.js "D:/well-known (1)" .
```

### Forms

The site has no backend, so the quote/contact forms validate input and then open
**WhatsApp** with the enquiry pre-filled to the number in `lib/site.ts`.
Connect an email service or CRM later if you want submissions stored.

### Social links

The social icons point to `#` (as on the old site). Put the real profile URLs in `lib/site.ts`.
