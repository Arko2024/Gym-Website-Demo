# IronPulse Fitness – Landing Page

A Vite + React landing page for **IronPulse Fitness** (Premium Gym in Howrah), built from Stitch designs. It includes the main landing, lead-capture popup, and success confirmation, and is set up for **GitHub** and **Vercel** deployment.

## Tech stack

- **Vite** + **React** (TypeScript)
- **Tailwind CSS** (custom theme matching Stitch: primary red, Lexend, glass cards)
- Design based on Stitch: landing page, lead capture popup, and success popup

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Deploy to GitHub + Vercel

### 1. Push to GitHub

```bash
cd ironpulse-app
git init
git add .
git commit -m "Initial commit: IronPulse Fitness landing"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub).
2. **Add New Project** → import the GitHub repo.
3. Vercel will detect Vite; keep:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

The repo already includes a `vercel.json` that sets the SPA rewrite so all routes serve `index.html`.

### Deploy from CLI (optional)

```bash
npm i -g vercel
vercel
```

Follow the prompts and link the same GitHub repo if you prefer.

## Project structure

- `src/App.tsx` – Main layout and lead modal state
- `src/components/` – Header, Hero, Facilities, WhyUs, Testimonials, Pricing, CTA, Footer, LeadModal
- `src/index.css` – Tailwind + custom utilities (glass-card, neon-glow, scrollbar)
- `vercel.json` – Vercel config (SPA rewrite)

## Lead flow

- **Join Now** / **Claim 3-Day Pass** / **Lock In Discount** etc. open the lead modal (Stitch popup 1).
- User submits name, phone, fitness goal → form submit shows the success view (Stitch popup 2) with “Get Directions” and “Follow us on Instagram”.
- Close button or clicking the backdrop closes the modal.

Form submission is client-side only; you can later wire it to your backend or a service (e.g. Formspree, Airtable, or your API).
