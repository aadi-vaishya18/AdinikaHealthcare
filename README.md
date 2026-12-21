# Adinika Healthcare Diagnostic

Website for **Adinika Healthcare Diagnostic**, a pathology and diagnostics lab in Mira-Bhayandar, Maharashtra. Patients can browse 435 lab tests by organ, read test details, build a test cart, book home sample collection, and reach the lab quickly by WhatsApp or phone.

**Live site:** https://adinikahealthcare.vercel.app

![HTML5](https://img.shields.io/badge/HTML5-static-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-custom%20properties-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black)
![Hosting](https://img.shields.io/badge/Hosted%20on-Vercel-000000?logo=vercel&logoColor=white)
![Build](https://img.shields.io/badge/Build%20step-none-brightgreen)

---

## Table of contents

1. [Features](#features)
2. [Pages and URLs](#pages-and-urls)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Configuration](#configuration)
7. [Test data](#test-data)
8. [Booking flow](#booking-flow)
9. [Deployment](#deployment)
10. [SEO](#seo)
11. [Privacy and third-party services](#privacy-and-third-party-services)
12. [Known limitations and roadmap](#known-limitations-and-roadmap)
13. [Lab details](#lab-details)
14. [License](#license)

---

## Features

**Browsing tests**
- 435 tests in total: 329 grouped under 13 organs and body systems, and 106 under "Other Tests" (cancer markers, cultures, body fluids, genetics, drug levels, imaging and similar).
- Sliding organ browser: Heart, Blood, Diabetes, Hormones & Thyroid, Liver & Kidney, Vitamins, Brain & Nerves, Lungs & TB, Digestive, Bone & Joints, Reproductive, Fever & Infections, Immunity & Allergy.
- Dedicated page for each organ, and a dedicated details page for each test with specimen, fasting, turnaround time, collection mode, parameters and preparation notes.
- Header search with a typewriter placeholder and a live results list, plus a location chip that rotates through the areas served.

**Booking and cart**
- Shared test cart ("test bucket") that stays in sync across all pages and survives page reloads.
- Home sample collection booking page with 30-minute time slots and an estimated total.
- Health packages: Full Body Checkup, Diabetes Care, Vitamin Profile.
- Pre-filled WhatsApp message with the selected tests, date and slot.

**Trust and support**
- Five-slide hero carousel, doctor and founder profiles on the About page, and a Google Maps reviews carousel.
- FAQ, home collection information and service areas.
- Floating help button (WhatsApp and customer support call) and a red SOS button with a first-visit emergency tip that links to 112.

**Quality**
- Responsive layout for phones, tablets and desktops, with a sticky header.
- Keyboard and screen reader support (labelled controls, Escape closes pop-ups) and reduced-motion support.
- SEO basics: per-page titles and descriptions, canonical URLs, Open Graph tags, JSON-LD structured data, `sitemap.xml` and `robots.txt`.

---

## Pages and URLs

| Page | File | Clean URL | Local URL |
| --- | --- | --- | --- |
| Home | `index.html` | `/` | `index.html` |
| Organ and test directory | `organ-tests.html` | `/tests`, `/services=heart`, `/services=blood`, ... | `organ-tests.html?organ=heart` |
| Test details | `test-details.html` | `/test=<test-slug>` | `test-details.html?test=<test-slug>` |
| Book home collection | `book.html` | `/book` | `book.html` |
| About us | `about.html` | `/about` | `about.html` |

Organ slugs: `heart`, `blood`, `diabetes`, `hormones`, `liver-kidney`, `vitamins`, `brain`, `lungs`, `digestive`, `bone`, `reproductive`, `fever`, `immunity`, `other-tests`.

Homepage section links such as `/services`, `/packages`, `/home-collection`, `/why-adinika`, `/doctors`, `/reviews`, `/faq`, `/prescription` and `/contact` open the home page and scroll to that section.

---

## Tech stack

- HTML5, CSS3 (custom properties) and vanilla JavaScript. No framework, no bundler, no dependencies.
- Plus Jakarta Sans from Google Fonts.
- Hosted on Vercel, with equivalent rewrite rules for Netlify, Cloudflare Pages and Apache.

---

## Project structure

```
AdinikaHealthcare/
├── index.html            Home page (hero, organ browser, packages, doctors, reviews, FAQ)
├── organ-tests.html      Organ and "Other Tests" directory
├── test-details.html     Individual test details
├── book.html             Booking page with the test cart
├── about.html            About us, doctors, service areas
│
├── app.js                Home page interactions (hero carousel, organ slider, reviews, packages)
├── navbar.js             Header, drawer, search, rotating location, help and SOS buttons
├── cart.js               Shared test cart (localStorage key: ah_test_bucket_v1)
├── organ-tests.js        Organ and Other Tests page logic
├── test-details.js       Test details page logic
├── book.js               Booking form, time slots, WhatsApp message
├── test-data.js          All tests and prices (ADK_ORGANS, ADK_OTHER)
├── test-meta.js          Clinical details for each test (ADK_TEST_META)
│
├── styles.css            Site styles
├── navbar.css            Header and navigation styles
│
├── images/               Logos, hero slides, package and doctor photos
│
├── vercel.json           Vercel clean URLs and rewrites
├── _redirects            Netlify / Cloudflare Pages rewrites
├── .htaccess             Apache rewrites
├── sitemap.xml           Sitemap
└── robots.txt            Crawler rules
```

---

## Getting started

No installation is needed. Clone the repository and serve the folder with any static server.

```bash
git clone https://github.com/aadi-vaishya18/AdinikaHealthcare.git
cd AdinikaHealthcare

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node
npx serve .
```

Open http://localhost:8000.

On `localhost` or when opening files directly, links automatically use the `.html` form with query strings (for example `organ-tests.html?organ=heart`), so clean URLs are not required for local development. Clean URLs such as `/services=heart` need the rewrite rules described in [Deployment](#deployment).

---

## Configuration

| What to change | Where |
| --- | --- |
| WhatsApp number (digits with country code) | `WHATSAPP_NUMBER` in `app.js` and `book.js` |
| Phone number for call buttons, help button and SOS | `tel:` links in the HTML files |
| Live domain used in canonical, Open Graph and JSON-LD tags | Head of each HTML file, `sitemap.xml`, `robots.txt`, `test-details.js` |
| Package prices | `PACKAGE_PRICES` in `cart.js` and `PACKAGE_CATALOG` in `test-meta.js` |
| Areas shown in the rotating location chip | `places` list in `navbar.js` |
| Home visit time slots | Slot `<select>` in `book.html` |
| Test names and prices | `test-data.js` |
| Clinical details of a test | `test-meta.js` |

When the site moves to a custom domain, replace `adinikahealthcare.vercel.app` everywhere it appears.

---

## Test data

`test-data.js` defines two global arrays:

- `ADK_ORGANS`: organs, each with groups of `[test name, price]` pairs.
- `ADK_OTHER`: tests that do not belong to one organ, as `[test name, price, group]`.

The file was generated from `Lab_Tests_Classified_by_System.xlsx`. Prices are the lab's label charges. A `null` or `0` price shows as "Ask for price". Business rates, administrative entries and legacy "OLD" tests were left out. The generator script is not part of this repository, so edit `test-data.js` directly or regenerate it from the spreadsheet.

`test-meta.js` adds specimen, fasting, turnaround time, collection mode and preparation notes. Confirm the clinical wording with the lab's pathologist before publishing changes.

---

## Booking flow

1. A patient adds tests or packages to the cart from the home page, an organ page or a test page.
2. On the booking page they enter name, mobile number, date, 30-minute time slot and an optional address.
3. **Send on WhatsApp** opens WhatsApp with a pre-filled booking message for the lab.
4. **Request Home Visit Callback** currently validates the form and shows a confirmation message in the browser only. It does not send the request to a server yet (see the roadmap).

The cart is stored in the visitor's browser (`localStorage`) and is never sent anywhere.

---

## Deployment

The site is plain static files, so any static host works. Clean URLs need rewrites, and the repository includes them for three setups.

| Host | Config file |
| --- | --- |
| Vercel (current) | `vercel.json` (`cleanUrls` and rewrites) |
| Netlify or Cloudflare Pages | `_redirects` |
| Apache | `.htaccess` |

For Vercel, import the repository and deploy with the default static settings. There is no build command and no output directory to set. Every push to the main branch deploys automatically.

---

## SEO

- Each page has its own title, description and canonical URL.
- Organ pages update their title, description and canonical URL for the selected organ.
- The home page carries JSON-LD `DiagnosticLab` data with address, hours and services.
- `sitemap.xml` lists the main pages and the 14 organ pages. `robots.txt` points crawlers to it.
- After deploying, submit the sitemap in Google Search Console and keep the Google Business Profile details identical to the site.

---

## Privacy and third-party services

- The site has no analytics or advertising scripts and sets no cookies.
- Requests to other services: Google Fonts, an embedded Google Map, `wa.me` WhatsApp links and Google Maps review links.
- The only data stored is the test cart in the visitor's own browser and a flag that hides the SOS tip for the current session.

---

## Known limitations and roadmap

- Connect the callback button to a backend, for example a webhook that saves the request and notifies the lab.
- Automatic delivery of lab reports on WhatsApp.
- Confirm label prices with the lab owner and keep them in sync with the price list.
- Convert hero and package photos to WebP for faster loading.
- Add a `LICENSE` file and automated tests.

---

## Lab details

**Adinika Healthcare Diagnostic**
Shop No. 5, Shubhchintak Heights, Next to Rajasthan Medical, Guruji Chowk, Near Shalom Hospital, Indralok Phase 3, Bhayandar East, Maharashtra 401105

Phone and WhatsApp: +91 98709 69797
Hours: Monday to Saturday 8:00 AM to 10:00 PM, Sunday 8:00 AM to 3:00 PM
Motto: Ethical | Reliable | Affordable

---

## License

Copyright © 2026 Adinika Healthcare Diagnostic. All rights reserved.
