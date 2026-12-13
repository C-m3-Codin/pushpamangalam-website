# Pushpamangalam Gold & Diamonds — Website Repository

This repository hosts the live **Pushpamangalam Gold & Diamonds (By Saju Pattara & Sons)** website on **GitHub Pages**, with **Version 7 (`v7`)** set as the default landing page at `/` and all design versions (`v1`–`v7`) archived on an unlinked internal review URL.

## Folder Structure

```text
.
├── index.html                  # Default Live Landing Page (serves Version 7 directly with full local SEO)
├── robots.txt                  # SEO crawl rules (indexes main landing page, blocks unlisted review routes)
├── sitemap.xml                 # XML sitemap for search engines
├── .nojekyll                   # Disables Jekyll so static folders serve cleanly on GitHub Pages
├── .gitignore
├── README.md
├── previews-k9x4m7q2/          # Unlinked Internal Versions Listing Page (noindex, nofollow — v1 to v7)
├── v1/ ... v6/                 # Archived earlier design concepts
└── v7/                         # Version 7 (Live Default): Enlarged Golden Emblem, Modest Modern-Indian Model, Certified Diamonds, Local Kerala SEO
    ├── index.html
    ├── css/styles.css
    ├── js/config.js            # Edit phone, WhatsApp, addresses, hours & social links here
    ├── js/main.js
    └── assets/images/
```

## Live URLs on GitHub Pages

- **Default Landing Page (v7):** `https://c-m3-codin.github.io/pushpamangalam-website/`
- **Unlinked All-Versions Listing Page (Internal Only):** `https://c-m3-codin.github.io/pushpamangalam-website/previews-k9x4m7q2/`

## How to Replace Placeholder Data with Real Data

Every editable data point across the site is tagged with **`[EDIT DATA`** so you can press `Ctrl+Shift+F` in VS Code (or any editor) and jump straight to every item:

| Data Point | Where to Edit | Notes |
| --- | --- | --- |
| **Phone, WhatsApp, Addresses, PINs, Store Hours, Google Rating/Count, Social URLs** | `v7/js/config.js` | Single-source config — automatically updates header, hero, collection WhatsApp links, reviews summary, visit card, footer, and mobile bar |
| **SEO Meta Tags & Local JSON-LD Schema** | `index.html` & `v7/index.html` (`[EDIT DATA: SEO ...]`) | Update canonical URL, telephone, PIN codes, and social links when going live on your custom domain |
| **Google Maps Embed Pin** | `index.html` & `v7/index.html` (`[EDIT DATA: Google Maps Embed Iframe URL]`) | Copy the `src` URL from Google Maps → Share → Embed a map |
| **Customer Testimonials** | `index.html` & `v7/index.html` (`[EDIT DATA: Testimonial ...]`) | Update quote text, reviewer initials, name, and city |
| **Product & Hero Photos** | `v7/assets/images/` | Swap files keeping the same filename (`hero-model-v7.jpg`, `cat-*.jpg`) |
