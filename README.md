# EPS — Merchant Onboarding Prototype

A minimalist, **premium** production-style prototype for the **EPS (Easy Payment System)**
merchant onboarding & registration flow — Bangladesh's PCI DSS Level 1 licensed payment gateway.

Built with **HTML, JavaScript & a real Tailwind CSS build** (compiled, not the CDN). The workflow
is a shared pipeline across role-based team portals, modelled after gateways like SSLCommerz.

## Tech / build

- **Tailwind CSS** is compiled from `src/input.css` → `assets/app.css` (see `tailwind.config.js`).
- Source of truth for the theme is `src/input.css` (design tokens + component classes in Tailwind `@layer`s).
- Commands:
  ```bash
  npm install
  npm run build     # one-off compile (minified) -> assets/app.css
  npm run dev       # watch mode while editing styles
  ```
- The compiled `assets/app.css` is committed, so the site works immediately when opened or deployed —
  you only need `npm run build` after editing `src/input.css`.

> Asset links use a `?v=N` query for cache-busting; bump it (or hard-refresh) after rebuilding CSS/JS.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Landing — New Merchant vs Staff Portal |
| `register.html` | **Step 1** — Mobile + email → OTP verification → auto-generated User ID/password emailed with login link |
| `login.html` | Merchant login (email **or** User ID + password; one-click demo merchant logins, all `demo1234`) |
| `onboard.html` | **Step 2** — Merchant submits business info & documents → status timeline (payment link, rejection/resubmit, go-live credentials) |
| `staff-login.html` | Staff sign-in — pick a team: **Sales / Operations / Onboarding** (no all-access Admin) |
| `portal.html` | **Steps 3–5** — Role-scoped team portal. Each team sees only Dashboard + its own queue. Click a merchant → **centered action modal**. |

## The onboarding journey

1. **Register & verify OTP** — merchant enters mobile + email, verifies OTP; system emails an auto-generated User ID, password & login link. *(register.html)*
2. **Submit documents** — merchant logs in, submits business info & documents → *Pending Review*. *(onboard.html)*
3. **Sales & payment** — Sales contacts the merchant, sends a payment link, merchant pays, Sales verifies & approves. *(Sales portal)*
4. **Operations review** — Operations verifies KYC/compliance, then approves — or **rejects with a reason** the merchant sees. *(Operations portal)*
5. **Onboarding** — Onboarding provisions the account & issues portal credentials → merchant goes **Live**. *(Onboarding portal)*

## Shared pipeline (SSLCommerz-style)

All portals read/write one shared store (`localStorage`), so the workflow is maintained across teams:
when Sales sends a payment link or Operations approves, the merchant instantly appears in the next
team's queue and the merchant's own status page updates. Mock **email + SMS notifications** are logged
to a bell "outbox" at every step (OTP, credentials, payment link, approvals, rejection, go-live).

## Demo credentials

- **Merchants:** password `demo1234` for all seed merchants (log in by email). Login page has one-click
  buttons for merchants at different stages (Live / Awaiting Payment / Pending / Operations).
- **Staff:** any email + any password; just pick a team on `staff-login.html`.

## Try the full loop

1. `index.html` → **Start Registration** → any BD mobile (`01…`) + email → the demo OTP shows on screen → verify → **Continue to Login** → **Auto-fill** → log in.
2. On onboarding: **Fill demo data** → **Submit for Review**.
3. `staff-login.html` → sign in as **Sales** → open the merchant → send payment link → mark paid → approve.
4. Sign out, sign in as **Operations** → approve (or reject with a reason).
5. Sign in as **Onboarding** → **Onboard & Send Credentials** → merchant is Live.
6. Back on `onboard.html` (that merchant), refresh to see the updated status & credentials.

Use **Reset demo** (top-right of the portal) to restore seed data.

## Deploy (Vercel)

The compiled CSS is committed, so a plain static deploy works:

```
vercel deploy
```

To have Vercel rebuild the CSS on deploy, set Build Command `npm run build` and Output Directory `.`.
