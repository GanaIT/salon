# Ayu Beauty Studio — Salon Platform Prototype

A clickable prototype of the beauty salon platform: a **customer app** (shown in a phone frame) and an **admin panel**.
It uses demo data only, with no backend. State (bookings, points, automation toggles) is saved in the browser's localStorage, so a booking made in the customer app shows up on the admin calendar.

## Screens

**Customer app** (`#/app`)
- Home: points card, next visit, rebooking nudge, categories, offers, popular services
- Booking flow: service → stylist → date → time slot (taken slots disabled) → note → confirm
- My visits: upcoming (reschedule/cancel), history (rebook, rate)
- Rewards: tiers, redeem rewards, referral code, stamp card
- Profile: beauty profile, settings

**Admin panel** (`#/admin`)
- Dashboard: KPIs, today's schedule, weekly revenue, alerts (low stock, birthdays, reviews)
- Calendar: day view per stylist, add walk-ins, change booking status
- Checkout (POS): services + retail, voucher (`GLOW20`), points redemption, payment methods
- Customers: segments, client card, notes, visit history
- Marketing: automations on/off, promos, loyalty settings, WhatsApp campaign composer
- Services, Staff (performance + commission), Inventory (low stock), Reports

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo, on the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml` and publishes to `https://<user>.github.io/<repo>/`.

The prototype uses `base: './'` and `HashRouter`, so it works under any repo path and page refreshes don't return 404.

Use **Reset demo data** on the start page to restore the original data.
