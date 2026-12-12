# Sivlin & Kim Heng — Luxury Cambodian Wedding Invitation Website

A bilingual (**Khmer default / English**) luxury traditional Cambodian wedding invitation website built with **HTML5**, **CSS3**, **Vanilla ES6+ JavaScript**, and **Supabase (PostgreSQL)**, ready for static deployment on **GitHub Pages**.

---

## Project Structure

```text
wedding website/
├── index.html                  # Luxury entrance landing page (smartphone invitation mockup)
├── invitation.html             # Complete 8-section wedding invitation website
├── README.md                   # Setup & GitHub Pages deployment guide
├── assets/
│   ├── images/                 # Luxury Cambodian silk, Angkor Wat, floral & ceremony imagery
│   ├── icons/favicon.svg       # Custom S & K monogram SVG favicon
│   ├── fonts/                  # Optional self-hosted font directory
│   └── audio/                  # Optional background music directory
├── css/
│   ├── style.css               # Design palette, Khmer/English typography, header & shared UI
│   ├── landing.css             # Landing page smartphone mockup, burgundy ribbon & wax seal
│   ├── invitation.css          # All 8 main invitation sections & lightbox styles
│   └── responsive.css          # Mobile-first breakpoints (Telegram/Messenger/Desktop)
├── js/
│   ├── config.js               # Couple metadata, placeholders & Supabase public config
│   ├── language.js             # Centralized KH / EN bilingual translation dictionary
│   ├── animation.js            # Floating petals, scroll reveal, drawer, entrance & music control
│   ├── countdown.js            # Dynamic wedding countdown & TBA placeholder handler
│   ├── gallery.js              # Category filtering & touch/keyboard lightbox
│   ├── supabase.js             # Supabase client (anon key only) & RLS-safe queries
│   ├── rsvp.js                 # RSVP & Guest Wishes validation, duplicate & spam protection
│   └── main.js                 # Application bootstrap & schedule/venue hydration
└── database/
    └── schema.sql              # PostgreSQL tables, indexes & Row Level Security policies
```

---

## 1. Customizing Wedding Details (Date, Venue, Music & Photos)

Open [js/config.js](js/config.js):

1. **Wedding Date**: Set `weddingDateISO` to an ISO timestamp with Cambodia timezone offset (`+07:00`), for example:
   ```js
   weddingDateISO: '2027-02-14T08:00:00+07:00',
   ```
   Leave it as `null` while the date is unconfirmed to keep the bilingual **"Date To Be Announced"** placeholder active.
2. **Venue & Google Maps**: Update `venue.nameKh`, `venue.nameEn`, `venue.addressKh`, `venue.addressEn`, `venue.googleMapsUrl`, and optionally `venue.googleMapsEmbedUrl`.
3. **Ceremonies / Schedule**: Edit `defaultEvents` in `js/config.js` or manage them directly in the Supabase `wedding_events` table.
4. **Background Music**: Drop an `.mp3` file into `assets/audio/` and set `audioSrc: 'assets/audio/your-song.mp3'`. When unset, the music button plays a soft Web Audio pentatonic chime melody.
5. **Photos**: Replace the images in `assets/images/` with your own pre-wedding and portrait photographs using the same filenames (or update the `<img src="...">` paths in `invitation.html`).

---

## 2. Supabase & PostgreSQL Setup

1. Create a free project at [Supabase](https://supabase.com/).
2. Open **SQL Editor** in your Supabase Dashboard and execute the full script in [database/schema.sql](database/schema.sql).
   - Creates `wedding_settings`, `wedding_events`, `rsvp`, and `guest_wishes`.
   - Enables **Row Level Security (RLS)** on all tables:
     - Public visitors can read `wedding_settings`, active `wedding_events`, and **approved** `guest_wishes` (`approval_status = 'approved'`).
     - Public visitors can submit `rsvp` and `guest_wishes` (forced to `approval_status = 'pending'`).
     - Private guest phone numbers and RSVP lists in `rsvp` are **never readable** by public visitors.
3. In **Project Settings → API**, copy your **Project URL** and **anon public key** (never use `service_role` in frontend code).
4. Paste them into [js/config.js](js/config.js):
   ```js
   supabase: {
     url: 'https://YOUR_PROJECT_REF.supabase.co',
     anonKey: 'YOUR_PUBLIC_ANON_KEY',
   },
   ```
5. To approve guest wishes or update `wedding_settings` / `wedding_events`, use the **Table Editor** inside your Supabase Dashboard.

---

## 3. Deploying to GitHub Pages

1. Initialize a Git repository in your project folder (if not already initialized):
   ```bash
   git init
   git add .
   git commit -m "Initial luxury Cambodian wedding invitation website"
   ```
2. Create a new repository on GitHub (for example `sivlin-kimheng-wedding`) and push your code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/sivlin-kimheng-wedding.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait 1–2 minutes for GitHub Pages to build, then visit:
   `https://<your-username>.github.io/sivlin-kimheng-wedding/`
5. **Social Sharing Check (Telegram / Facebook Messenger)**:
   Once deployed, update the Open Graph `og:image` meta tag in `index.html` and `invitation.html` to your full HTTPS GitHub Pages URL (e.g., `https://<your-username>.github.io/sivlin-kimheng-wedding/assets/images/champagne-silk-bg.jpg`) so preview thumbnails appear richly in Telegram and Messenger.
