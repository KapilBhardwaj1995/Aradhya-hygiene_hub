# Aradhya Hygiene & Facility Supplies

A Next.js website starter for Aradhya Hygiene & Facility Supplies, Meerut, Uttar Pradesh.

## What's included

- Responsive homepage with English/Hindi language toggle
- Product catalogue with 24 sample products across five categories
- Product search and category filters
- Product size, description, price placeholder, stock status and bulk enquiry information
- WhatsApp enquiry links using a dummy number
- Next.js App Router, TypeScript and Tailwind CSS
- Vercel configuration and Git ignore file

## Deploy directly with GitHub + Vercel (no local Node.js required)

1. Extract this ZIP file on your computer.
2. Sign in to GitHub and create a new **empty repository** (for example, `aradhya-hygiene`).
3. On the repository page, choose **Add file → Upload files**.
4. Open the extracted `aradhya-hygiene-vercel` folder on your computer and upload the **contents inside it** (the `app` folder, `package.json`, `next.config.mjs`, etc.). Do not upload the ZIP file itself and do not put the project inside an extra nested folder.
5. Commit the uploaded files to the `main` branch.
6. Sign in to Vercel, choose **Add New → Project**, and import the GitHub repository.
7. Vercel should detect Next.js automatically. Keep the Root Directory as `./`, then select **Deploy**.
8. After deployment, Vercel will provide a live website URL. Future commits to the connected branch can trigger redeployment automatically.

## Run locally (optional)

Install Node.js LTS first: https://nodejs.org/en/download

Then open this project folder in VS Code and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

For a production build, run `npm run build`.

## Important before going live

- The WhatsApp number is a dummy placeholder (`910000000000`). Replace `WHATSAPP_NUMBER` in `app/products/page.tsx` and the WhatsApp link in `app/page.tsx` with the actual business number in international format without `+` or spaces.
- Prices and stock are enquiry placeholders, not confirmed live inventory.
- Product images are illustrative remote images. Replace them with approved product photographs before commercial launch.
- This is a frontend starter. It does not yet include a database, secure admin dashboard, order management, payment gateway or subscription billing.

## Project structure

```text
aradhya-hygiene-vercel/
├── app/
│   ├── products/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```
