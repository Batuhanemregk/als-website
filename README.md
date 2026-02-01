# ALS Studio - Luxury Architecture Website

A premium marketing website for ALS (luxury architecture studio) built with Next.js 15, featuring route-based i18n, file-based content management, and security-first design.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4 with CSS variables
- **i18n**: next-intl (route-based)
- **Validation**: Zod
- **Forms**: react-hook-form + @hookform/resolvers
- **Email**: Resend
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18.17+
- npm 9+

### Installation

```bash
cd als-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file:

```env
# Email Configuration (Resend)
RESEND_API_KEY=re_xxxxx
CONTACT_EMAIL_TO=info@alsstudio.com

# Site URL (for SEO/sitemap)
NEXT_PUBLIC_SITE_URL=https://alsstudio.com

# Rate Limiting (optional - uses Vercel KV in production)
# KV_REST_API_URL=
# KV_REST_API_TOKEN=
```

> **Note**: Without email config, contact form submissions are logged to console in development.

## Project Structure

```
src/
├── app/
│   ├── [locale]/          # All routes under locale
│   │   ├── page.tsx       # Home
│   │   ├── corporate/     # About, Team, References, Certificates, Gallery
│   │   ├── services/      # Listing + [slug] detail
│   │   ├── projects/      # Listing + [slug] detail
│   │   ├── blog/          # Listing + [slug] detail
│   │   └── contact/       # Contact form
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/                # Button, Card, Input, Section, Badge, etc.
│   ├── layout/            # Navbar, Footer, LocaleSwitcher
│   └── sections/          # Hero, Intro, ServicesGrid, etc.
├── content/               # JSON data files
│   ├── projects.json
│   ├── services.json
│   └── blog.json
├── i18n/
│   ├── config.ts          # Locale definitions
│   ├── routing.ts         # Navigation helpers
│   ├── request.ts         # Server config
│   └── messages/          # en.json, tr.json
└── lib/
    ├── utils.ts           # cn() helper
    ├── types.ts           # Zod schemas
    ├── content.ts         # Content loaders
    └── rate-limit.ts      # Rate limiting
```

## Content Management

### Adding Projects

Edit `src/content/projects.json`:

```json
{
  "slug": "my-project",
  "title": { "en": "My Project", "tr": "Projem" },
  "category": "Residential",
  "description": { "en": "...", "tr": "..." },
  "images": ["https://..."],
  "year": 2024,
  "location": "Istanbul",
  "featured": true
}
```

### Adding Services

Edit `src/content/services.json` with same pattern.

### Adding Blog Posts

Edit `src/content/blog.json`:

```json
{
  "slug": "my-post",
  "title": { "en": "...", "tr": "..." },
  "excerpt": { "en": "...", "tr": "..." },
  "content": { "en": "Markdown content...", "tr": "..." },
  "image": "https://...",
  "date": "2024-01-15",
  "author": "Name",
  "category": "Design"
}
```

## Translations

Add/edit strings in `src/i18n/messages/en.json` and `tr.json`.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Set environment variables
4. Deploy

### Self-hosted

```bash
npm run build
npm start
```

## Security Features

- ✅ Honeypot spam protection
- ✅ IP-based rate limiting
- ✅ Server-side form validation
- ✅ No sensitive data logging
- ✅ Security headers (via Next.js defaults)

## Design System

Colors and typography from Figma design:

- **Background**: #0a0a0a (near black)
- **Primary/Accent**: #C5A059 (gold)
- **Heading Font**: Playfair Display
- **Body Font**: Montserrat

## License

Private - ALS Studio
