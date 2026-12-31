# Elite Pet Care India
Needs Node 22.13+.

    npm install
    cp .env.example .env      # set ADMIN_PASSWORD and contact details
    npm run api               # terminal 1 (tables are created automatically; no migration step)
    npm run dev               # terminal 2, http://localhost:5173  (admin: /admin)

Deploy: `npm run build && npm start` on a Node host with HTTPS and a persistent disk for the database.

## Replace
- Logo, hero, service photos: `src/assets/*.webp` (keep the names). These are crops of your mock-up and are low resolution. The bandana lettering in the hero is misspelt in the mock-up, so replace it before launch.
- Phone, email, address, Instagram, WhatsApp: `.env`, then rebuild.
- Grooming catalogue: `groomingServices` in `src/data/services.js`.
- Package names or prices: `services.js`; names and limits are also checked in `server/index.js`.

## Booking rules to confirm
Default capacities (grooming 1, boarding 5 pets, birthday 1, training 4, playtime 8 dogs) are assumptions; change them in /admin. Grooming is assumed to take 1 hour. No business hours are enforced except the training window.

## Not built yet
Online payment, email and SMS reminders (need provider accounts), package and contact editing in admin, reopening a closed date, story video ("Watch Our Story" opens About Us), rate limiting.
