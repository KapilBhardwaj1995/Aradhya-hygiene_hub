# Aradhya Enterprises

A responsive English/Hindi B2B monthly hygiene-supply platform built with Next.js App Router, React, PostgreSQL, and Drizzle ORM. See `ADMIN-GUIDE.md` for the Hindi nontechnical administrator guide.

## Website

- `/`: retained premium white/green theme, new Aradhya branding and requested Hindi headline, customer groups, catalog, packages, special offers, five-step subscription process, FAQs and enquiries.
- `/products`: searchable products with pack sizes, regular/optional offer prices and enquiry buttons.
- `/packages`: database-driven packages with cover photos, per-product quantities/prices, full breakdown dialogs, savings, availability and a two/three-plan comparison.
- `/offers`: current combo, monthly, festival and seasonal offers, customer-group filters, original/new prices, savings and exact IST deadlines.
- `/who-we-serve`, `/how-it-works`, `/contact`, `/privacy`: bilingual supporting pages.
- `/admin`: authenticated business management.

English remains the default; the header language choice persists across pages and server-rendered metadata. Existing language/session cookie identifiers are intentionally retained so the rebrand does not discard existing preferences or logins.

## Catalog architecture

All public product, package, item, price and offer data comes from PostgreSQL. There is no public static-data fallback. `src/lib/catalog.ts` and `src/lib/seed.ts` are one-time installation/upgrade fixtures, not sources for live rendering. The migration marker prevents deleted products, packages or offers from being restored on restart. Initial illustrative rates, quantities and introductory combos must be reviewed by the business before launch.

Normalized `package_items` and `offer_items` have product foreign keys with cascading deletion. Removing a product removes all linked item rows. Product names/images/units and inherited prices always come from the current product record. An explicit line-price override stays independent until the admin selects “Use catalog prices.” Inactive products are filtered out publicly; empty bundles are not offered.

Prices are entered in whole INR per pack. Quantities are whole packs. Calculated percentage discounts may produce paise and are rounded to two decimals. Offers calculate regular subtotal → product-level discounted subtotal → additional fixed/percentage discount. Packages may use this calculated pricing or an explicitly labeled independent indicative monthly range.

Schedules are stored as validated ISO timestamps. The admin editor uses India Standard Time. Public queries and enquiry submission check the schedule using server time; no cron service is required. Expired offers disappear, scheduled offers appear only after their start time, and expiring package discounts revert to the normal package price. Catalog GETs are uncached; open public pages update every 10 seconds and on tab focus, with immediate same-browser notifications after admin edits. Visible sections also check expiry every second. Dashboard statistics refresh in the background every 30 seconds.

## Administration

Products and categories support CRUD, bilingual fields, prices, visibility and persistent image uploads. Packages and offers include a visual product picker, quantities, price overrides, live totals, image uploads, customer groups, discounts, schedules and activation. The read-only catalog audit records the administrator, action, changed fields and time.

Enquiry forms validate on client/server and save to PostgreSQL. Package and offer requests store verified references, an enquiry type, bilingual selection names and an immutable server-calculated price/content snapshot. Deleting or editing the catalog does not rewrite old enquiry snapshots. Expired or ineligible offers are rejected, while the UI preserves entered details and offers a custom-enquiry alternative.

Converting an enquiry creates a customer without duplicate conversions. Manage subscription agreements separately from monthly delivery orders. Existing agreed subscription/order amounts do not change when the public catalog changes. Revenue is based on delivered orders scheduled in the current IST month. WhatsApp clicks are not misreported as completed enquiries.

## Secure first-time setup

Visit `/admin`, use the private `ADMIN_SETUP_KEY` from `.env` / deployment secrets, and choose an administrator email/password (minimum 10 characters). Only first-time setup is permitted through this flow. No hardcoded/shared login is provided. Existing administrators and customer records are preserved by the upgrade.

Passwords use salted scrypt. Random session tokens are stored hashed, expire after 12 hours, and use HTTP-only, SameSite=Lax, production-secure cookies. Admin routes require authentication and return no-store responses. Mutations check origin; login, uploads and enquiries are rate-limited. Uploads validate signatures, size (3 MB), and supported formats, and persist in PostgreSQL.

## Business configuration

Add actual contact details in Business settings. WhatsApp requires an international digits-only number; until configured, its buttons explain the situation and open the enquiry form. A business address activates the embedded Google map. No fictional contact details are published. No payment gateway or real online payments are enabled.

Environment:

- `DATABASE_URL`: platform-managed PostgreSQL connection.
- `ADMIN_SETUP_KEY`: private first-time account setup secret; remove after setup if desired.
- `NEXT_PUBLIC_SITE_URL`: production canonical HTTPS origin for metadata, sitemap and robots.
- `NEXT_PUBLIC_GA_ID`: optional GA4 measurement ID; analytics loads only after opt-in.

## Deployment and validation

Bootstrap the platform environment, then apply `npx drizzle-kit push`. Startup catalog initialization atomically runs the marked, one-time upgrade. Back up production data before any schema deployment.

Required checks: `npx next typegen`, `npm exec tsc -- --noEmit --pretty false`, and `npm run build`. Start/validate using the platform `build_and_start` runtime. `/api/health` checks the database.

The browser regression suite in `tests/business-flow.spec.ts` uses temporary test records and a temporary administrator. It covers language, responsiveness, package comparison, enquiries, admin item editing, automatic repricing, image upload, offer expiry, cascading deletion, subscriptions, orders and audit history. Test data is removed in cleanup. Run only against a development/test database, never a live customer database.

The built-in rate limiter is process-local; use a shared edge/store limiter for multi-instance deployment. Configure backups and operational retention/recovery processes before launch. Product images are illustrative; confirm brands, specifications, stock, delivery charges, taxes, and any medical-product instructions in the final quote. Clinic supplies do not replace a facility’s infection-control protocols.
