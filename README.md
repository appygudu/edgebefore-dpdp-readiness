# EdgeBefore DPDP Readiness Check

Static public site: a free 14-question DPDP readiness check, plus placeholder pages for a paid starter template pack and a live session.

Live (Vercel): https://edgebefore-dpdp-readiness.vercel.app

## Brand and legal rules

- EdgeBefore brand only. Do not put a personal name, “appygudu”, or any other product brand on the site.
- Every legal statement must stay cited to the official Act, Rules or commencement notification. Drop anything that cannot be verified.
- Keep the “not legal advice” note. No fake reviews, user counts, testimonials, guarantees, certification claims or income claims.
- Payments: Razorpay only, through the existing account already used for other EdgeBefore/related checkouts. No PayPal, Gumroad, Instamojo or new payment accounts.
- Answers to the check never leave the browser. There is no email capture.

## Go live with checkout or a session

Edit `js/config.js`:

- `pack.razorpayUrl` — paste the Razorpay Payment Link (rzp.io) for **EdgeBefore DPDP Starter Template Pack**, suggested price **₹1,499**.
- `session.registerUrl` — Razorpay link for the **DPDP readiness live session**, ₹999, 12 December 2026, 11:00 AM IST.
- `setup.*.razorpayUrl` — Starter ₹4,999, Standard ₹12,999, Complete ₹29,999, Hindi add-on ₹2,999.


Until those URLs are set, the Buy and Registration buttons stay visibly disabled placeholders.

### Payment link to create (Razorpay)

- Product name: EdgeBefore DPDP Starter Template Pack
- Amount: ₹1,499 INR (final price, inclusive of applicable taxes)
- Description: Adaptable templates to help an Indian startup or small business prepare for the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (notices, consent, processors, rights requests, grievances and breach intimation). General information, not legal advice. Digital delivery.
- Branding: EdgeBefore (not a personal name)
- Success / redirect (optional): https://edgebefore-dpdp-readiness.vercel.app/templates.html

## Pages

- `index.html` — home and the readiness check
- `templates.html` — paid pack (modular, for the team producing the templates)
- `session.html` — live session (modular, for the team producing the webinar)

## Deploy

Static files. Push to the GitHub repository; Vercel should build from the root with no install command.
