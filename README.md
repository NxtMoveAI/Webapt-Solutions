# WebApt Solutions

A responsive corporate website built with Next.js App Router, strict TypeScript, React, Sass, Tailwind CSS, Framer Motion and Lucide. The original SVG is stored in `public/logos/webapt-logo.svg`. The industry images are original generated illustrations. The showcased interfaces and portfolio entries are explicitly labelled concepts.

## Local development

Use Node.js 22 or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Run the production build and browser checks with:

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The Playwright configuration starts the production build. On a machine with preinstalled Chromium, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path. The suite expects an unconfigured provider and uses sample form input without contacting a live delivery service.

## Deployment

Import the source into Vercel as a Next.js project. Use the default build output and `npm run build`. Set the production domain in `NEXT_PUBLIC_SITE_URL` as an HTTPS origin. Set `NEXT_PUBLIC_SITE_INDEXING=true` when the business approves public indexing. The site otherwise blocks indexing by default. Production builds include the enquiry API, optimized images and fonts, and server-generated metadata. Draft legal pages carry their own no-index metadata. An optional `npm run build:sites` builds an owner-review static mirror into `dist`, with enquiry delivery disabled.

## Project structure

- `app/` owns the Next.js routes, page composition, metadata, and API entry points.
- `components/` groups reusable components by role. Shared page structure lives in `layout/` and `ui/`. Content sections, solution previews, enquiry forms, and structured metadata have their own folders.
- `styles/globals.scss` loads the Sass modules in cascade order. The folders separate theme foundations, layout, UI primitives, page sections, form styles, and previews. Change brand tokens in `styles/foundations/_tokens.scss` and breakpoint values in `styles/foundations/_breakpoints.scss`. Shared responsive rules follow the base modules. `app/tailwind.css` loads Tailwind's base styles and utilities through PostCSS.
- `lib/enquiries/` contains the shared validation schema, delivery integration, and contact link helper.
- `public/` contains the original logo, fonts, and image assets. Browser tests live in `tests/`.

## Content and business configuration

- `config/site.ts` holds brand information, optional public contact and social links, and approved technology labels. `config/enquiry.ts` holds the enquiry service and budget options.
- `data/` holds services, industries, solutions, projects, articles, company content, and FAQs in separate files. Replace or add case studies only with verified attribution and results.
- The testimonial section appears when an authentic entry is supplied in `data/company.ts`. The technology section appears when the owner adds supported technologies in `config/site.ts`.
- `NEXT_PUBLIC_WHATSAPP` accepts the country code and subscriber number as digits, without a leading plus or separators. The business number, prefilled message and floating button share a single setting.

## Enquiry integration

The browser and the API both validate with the same Zod schema. The API checks request origin when supplied, limits request size, rejects the honeypot and verifies a Cloudflare Turnstile token before handing data to the provider. It does not store submissions, log form data, or retry delivery automatically. Configure a production rate limit on `POST /api/enquiries` at the hosting edge if traffic warrants it.

Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `ENQUIRY_WEBHOOK_URL` and `ENQUIRY_WEBHOOK_TOKEN` together. Approve the site's hostname in Turnstile and keep the secrets server-side. For previews with live integration, use preview-scoped variables and configure their hostname in Turnstile.

The `EnquiryProvider` interface in `lib/enquiries/provider.ts` can adapt the application to an email provider or CRM. The supplied implementation sends a JSON POST to a trusted HTTPS webhook with bearer authentication. Its body contains `source: "webapt-website"` and an `enquiry` object containing the validated name, company, email, phone, industry, service, budget, description and consent. The webhook should return 2xx only after it accepts the enquiry for delivery. A 2xx confirms acceptance by the configured provider. An unavailable or failed provider never triggers the site's success state.

## Business-owner input before public launch

- Production domain, public company email, phone, location, WhatsApp business number, and approved LinkedIn and Instagram URLs.
- Enquiry destination, approved Turnstile configuration, responsible team, and data retention practices.
- Approval for service categories, budget options, technology list, and published copy.
- Verified projects and testimonials, including approval to publish names, photos, results and quotes where applicable.
- Final privacy and terms text, legal entity, jurisdiction and privacy contact.
- An approved analytics provider, if desired, with its consent and privacy requirements.

## Verification scope

The automated browser suite covers the homepage at seven viewport widths, navigation, keyboard-operated tabs and FAQ, portfolio filtering, representative internal routes, service prefill, and API responses for invalid, oversized, cross-origin and unconfigured requests. It runs automated WCAG 2.2 AA-tagged axe checks on three representative pages. Live delivery needs owner-provided credentials and a production end-to-end check. Production Lighthouse scores depend on the final domain, hosting and integrations.
