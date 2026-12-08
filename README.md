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

The quote/contact forms and the homepage "free website check-up" form send every enquiry to the
**Brandsdoor CRM** (`D:\indiadealsgroupwork\brandsdoor_crm`), where it shows up as a new website lead.

Browser → `app/api/enquiry/route.ts` (this site's server) → `indiadealss_backend` `POST /api/form/brandsdoor-enquiry`.
The server route adds the API key, so the key never reaches the browser. A hidden honeypot field filters out simple bots.
If the CRM can't be reached, the visitor gets a "Send it on WhatsApp instead" link (the number in `lib/site.ts`).

Server settings (`.env.local` locally, Project Settings → Environment Variables on Vercel):

| Variable | Value |
| --- | --- |
| `CRM_API_URL` | Backend API base. Default `https://api.indiadealsgroup.com/api`; locally `http://localhost:5001/api` |
| `CRM_FORM_API_KEY` | The same value as `FORM_API_KEY` in the backend's `.env` |

The service list and the service-page → service mapping are in `lib/enquiry.ts`.

### Social links

The social icons point to `#` (as on the old site). Put the real profile URLs in `lib/site.ts`.
