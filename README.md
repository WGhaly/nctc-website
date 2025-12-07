# NCTC Website

National Center for Technology Commercialization website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **One-Page Homepage**: Complete overview of NCTC with all sections (Hero, About, How It Works, OTC Network, Innovation Clusters, Digital Platform, Stakeholders, Get Involved)
- **Hero Section**: Animated sparkles particle effect using tsparticles
- **Contact Page**: Separate contact form with 3D Spline scene
- **Admin Dashboard**: 
  - Analytics page showing visit statistics
  - Contacts page showing all form submissions
  - Real-time tracking of page visits

## Getting Started

### Installation

```bash
cd nctc-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## Structure

```
nctc-website/
├── app/
│   ├── admin/                 # Admin dashboard
│   │   ├── page.tsx          # Analytics page
│   │   └── contacts/
│   │       └── page.tsx      # Contact submissions
│   ├── contact/
│   │   └── page.tsx          # Contact form page
│   ├── api/
│   │   ├── analytics/
│   │   │   └── track/        # Analytics tracking API
│   │   └── contact/          # Contact form API
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Homepage
│   └── globals.css           # Global styles
├── components/
│   ├── AboutSection.tsx
│   ├── AnalyticsProvider.tsx # Page tracking wrapper
│   ├── DigitalPlatform.tsx
│   ├── Footer.tsx
│   ├── GetInvolved.tsx
│   ├── HeroSection.tsx       # Hero with sparkles
│   ├── HowItWorks.tsx
│   ├── InnovationClusters.tsx
│   ├── Navbar.tsx
│   ├── OTCNetwork.tsx
│   ├── SparklesCore.tsx      # Particle animation
│   ├── SplineScene.tsx       # 3D Spline component
│   └── Stakeholders.tsx
├── lib/
│   └── utils.ts              # Utility functions
└── data/                     # Auto-generated data files
    ├── analytics.json        # Visit tracking data
    └── contacts.json         # Contact form submissions
```

## Pages

### Public Pages
- **Homepage (`/`)**: One-page scrollable site with all NCTC information
- **Contact (`/contact`)**: Contact form with 3D visualization

### Admin Pages (No authentication - add as needed)
- **Analytics (`/admin`)**: View website visit statistics
- **Contacts (`/admin/contacts`)**: View contact form submissions

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Particles**: @tsparticles/react
- **3D Graphics**: @splinetool/react-spline

## Data Storage

The website uses local JSON files for simplicity:
- `data/analytics.json` - Stores page visit data
- `data/contacts.json` - Stores contact form submissions

For production, consider migrating to a database.

## Customization

### Update Spline Scene
In `app/contact/page.tsx`, replace the scene URL:
```tsx
<SplineScene 
  scene="YOUR_SPLINE_URL_HERE"
  className="w-full h-full"
/>
```

### Modify Content
All content is in the component files. Edit the text directly in:
- `components/AboutSection.tsx`
- `components/HeroSection.tsx`
- etc.

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting:

```bash
npm run build
```

The build output will be in `.next/` directory.

## Notes

- The admin panel has no authentication - add this before deploying to production
- Analytics data is stored locally - consider using a proper analytics service
- Contact form submissions are saved to JSON - migrate to a database for production use
