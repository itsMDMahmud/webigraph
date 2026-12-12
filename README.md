# Webigraph

Official website for **Webigraph** — a boutique digital agency crafting high-performance web applications, UI/UX design systems, SaaS platforms, and automation workflows.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS
- **Motion:** Framer Motion, Lenis
- **Email Notifications:** Next.js Route Handler (`/api/forms/submit`) supporting Resend or SMTP (Nodemailer)

## Getting Started

```bash
npm install
cp .env.example .env.local
# Add your Resend API key or SMTP credentials to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
