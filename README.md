# Qlumix — Digital Business Card & Exhibition Portal

A mobile-first corporate portal for **Qlumix (PCR Polymers LLP)** designed as the primary destination for exhibition, corporate meeting, and print QR codes. It provides visitors with two immediate pathways: an interactive **Digital Business Card** for leadership contact and export, and an **Exhibition Registration** gateway redirecting to Qlumix's official Google Form.

---

## Key Features

- **QR-First Portal Landing (`/`)**:
  - Compact mobile-optimized corporate header with Qlumix branding.
  - Subtle polymer-lattice SVG background motion respecting `prefers-reduced-motion`.
  - Two full-card interactive entry points (**Digital Business Card** and **Exhibition Registration**) stacked cleanly on mobile and paired side by side on tablet/desktop.
- **Digital Business Card (`/business-card` & `/bussiness-card`)**:
  - **Standard & Expanded Views**: Animated toggle between an essential quick-contact card and full corporate details (secondary phone, plant & headquarters address with Google Maps link, LinkedIn/Instagram/Facebook links, polymer portfolio, and quality standards).
  - **One-Tap Actions**: Direct `tel:` calling, prefilled WhatsApp chat (`wa.me`), `mailto:` email, and official website link.
  - **Save to Contacts (`.vcf`)**: Generates and downloads a vCard 3.0 file compatible with Android and iOS contacts.
  - **Download PDF Card (`.pdf`)**: Lazily loads `jspdf` and `qrcode` on demand to generate an A4 executive card PDF with Qlumix branding, portrait, clickable contact/social links, address, and scannable QR code.
  - **Share Card**: Uses the native Web Share API with an automatic clipboard-copy fallback and status confirmation.
- **Exhibition Registration Gateway (`/exhibition-registration`)**:
  - Centralized `GOOGLE_FORM_URL` configuration with validation (`isGoogleFormConfigured`).
  - Redirects seamlessly in the same browser tab to the official Qlumix Google Form while preserving browser Back navigation.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (`~5.7`) + Vite 6
- **Routing:** React Router DOM (`^7.2.0`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (`^12.4.7`) with global `<MotionConfig reducedMotion="user">`
- **Icons:** Lucide React (`^0.475.0`)
- **Exports:** `jspdf` (`^2.5.2`) & `qrcode` (`^1.5.4`) (code-split via dynamic `import()`)

---

## Routes

| Path | Page | Purpose |
|---|---|---|
| `/` | `LandingPage` | Primary QR code entry point with Digital Business Card and Exhibition Registration options |
| `/business-card` | `BusinessCardPage` | Official Qlumix Digital Business Card (Standard & Expanded views) |
| `/bussiness-card` | `BusinessCardPage` | Alias route preserving the legacy business card QR destination URL |
| `/exhibition-registration` | `ExhibitionRegistrationPage` | Intermediate portal redirecting to the configured Google Form |
| `*` | Redirect | Falls back cleanly to `/` |

---

## Project Structure

```text
Qlumix-QR/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── vercel.json
├── public/
│   ├── robots.txt
│   └── Assets/
│       ├── leaders/
│       │   ├── mohsin-memon.png
│       │   └── mohsin-memon.webp
│       └── logo/
│           ├── qlumix-logo-dark.svg
│           ├── qlumix-logo-light.svg
│           └── qlumix_first_page.svg
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── config/
    │   ├── businessProfile.ts        # Company, executive, contact, address, and social config
    │   └── siteConfig.ts             # Routes, UI copy, and centralized GOOGLE_FORM_URL
    ├── pages/
    │   ├── LandingPage.tsx
    │   ├── BusinessCardPage.tsx
    │   └── ExhibitionRegistrationPage.tsx
    └── components/
        ├── layout/
        │   ├── Header.tsx
        │   ├── Footer.tsx
        │   └── PageTransition.tsx
        ├── landing/
        │   ├── HeroSection.tsx
        │   ├── SelectionCard.tsx
        │   ├── LandingFooter.tsx
        │   └── PolymerBackground.tsx
        ├── business-card/
        │   ├── CompanyHeader.tsx
        │   ├── ExecutiveProfile.tsx
        │   ├── BusinessDescription.tsx
        │   ├── BusinessCardViewToggle.tsx
        │   ├── ContactActions.tsx
        │   ├── ContactInformation.tsx
        │   ├── AddressSection.tsx
        │   ├── SocialLinks.tsx
        │   ├── DownloadVCard.tsx
        │   ├── DownloadPDF.tsx
        │   └── ShareBusinessCard.tsx
        └── exhibition/
            ├── RegistrationHero.tsx
            └── RegistrationCTA.tsx
```

---

## Configuration

All business data and external links are centralized so UI components never duplicate business details:

1. **Google Form URL** (`src/config/siteConfig.ts`):
   Update `GOOGLE_FORM_URL` to change the Exhibition Registration destination across the site. `isGoogleFormConfigured()` validates the URL before redirecting and falls back to a friendly status message if a placeholder token is detected.
2. **Executive & Corporate Profile** (`src/config/businessProfile.ts`):
   Update `BUSINESS_PROFILE` to modify company branding, phone numbers, WhatsApp, email, website, headquarters address, social links, material specializations, or quality standards.

---

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Type-Check & Build for Production
```bash
npm run build
```

### Preview Production Build Locally
```bash
npm run preview
```

---

## Deployment

- Built static assets are output to `dist/`.
- `vercel.json` is included with an SPA rewrite rule (`"/(.*)" -> "/index.html"`) so direct QR scans or refreshes on `/business-card`, `/bussiness-card`, and `/exhibition-registration` resolve correctly.
- If deploying to Netlify, Cloudflare Pages, Apache, or Nginx, configure an equivalent fallback rewrite to `/index.html`.

---

## Brand Palette & Typography

- **Primary Navy:** `#102B4C` (Deep Corporate Navy), `#0A1D33` (Dark Navy)
- **Interactive Blues:** `#164B78` (Primary), `#286B9A` (Secondary), `#6D91AD` (Steel), `#EAF2F9` (Highlight)
- **Neutrals:** `#FFFFFF`, `#F7F9FC`, `#EDF1F5`, `#DCE3EA`, `#718096`, `#182B3D`
- **Sustainability Accent:** `#3A9D78` (Green), `#E9F5EF` (Soft Green)
- **Fonts:** `Plus Jakarta Sans` & `Manrope` (headings/accents), `Inter` (body)
