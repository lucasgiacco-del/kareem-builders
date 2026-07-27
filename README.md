# Kareem Builders — Website

Custom designer homes. Built with **Next.js 14**, **Tailwind CSS**, deployed on **Vercel**.

---

## Business Info (source of truth)

- **Phone:** (516) 800-1390
- **Email:** kareembuilderscorp@gmail.com
- **Service areas:** New York, New Jersey, Connecticut, Pennsylvania, Nebraska, Kansas, Colorado
- **Positioning:** We specialize in custom designer homes — new construction & renovation, commercial & residential

---

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## Contact Form Setup (required before launch)

The form uses [Web3Forms](https://web3forms.com) — free, no backend, submissions email
straight to the inbox above.

1. Go to web3forms.com, enter `kareembuilderscorp@gmail.com`, get the access key
2. `cp .env.example .env.local`
3. Paste the key into `NEXT_PUBLIC_WEB3FORMS_KEY`
4. Add the same variable in Vercel → Project Settings → Environment Variables

Until the key is set, the form falls back to opening the visitor's own mail client.
The tap-to-call and email buttons work regardless.

---

## Deploy to Vercel

1. Push to GitHub
2. Import the repo at vercel.com
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` in project settings
4. Deploy, then add the custom domain

---

## Swapping in Real Photos

Replace the files in `/public/images/` (keep the same filenames):

- `house-sunset.png` — hero background
- `house-front.png` — portfolio feature + contact background
- `house-back.png`
- `house-construction.png`

---

## Project Structure

```
src/
  app/
    layout.tsx        # Fonts, metadata
    page.tsx          # Homepage
    globals.css       # Tailwind + CSS vars
  components/
    Logo.tsx          # Shared brand mark
    Navbar.tsx        # Sticky nav + mobile menu
    Hero.tsx          # Full-screen hero
    FeaturesBar.tsx   # 4-pillar strip
    Services.tsx      # Specialties (2 categories + 21 trades)
    Portfolio.tsx     # Photo grid
    Process.tsx       # 4-step process
    Contact.tsx       # Call/email CTAs + quote form
    Footer.tsx        # Footer
```

---

## Before Launch

- [ ] Set `NEXT_PUBLIC_WEB3FORMS_KEY` and send a test submission
- [ ] Replace placeholder photos with real project photos
- [ ] Confirm phone/email with client
- [ ] Buy domain, point it at Vercel
- [ ] Add Google/Yelp reviews section once he has real reviews
