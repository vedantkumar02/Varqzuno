# Varqzuno

A shared workspace where an AI agent writes and draws alongside you and your team, live. Docs and canvases, in one place.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, `tw-animate-css`, and custom dark-mode design tokens (`oklch` palette with amber accents)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com) (`radix-nova` style), Radix UI, Lucide React, Sonner, and `react-resizable-panels`
- **Authentication & Billing:** [Clerk](https://clerk.com) (`@clerk/nextjs` + `proxy.ts` middleware, `PricingTable` for User and Organization plans)
- **Database:** [Prisma 7](https://www.prisma.io) with PostgreSQL (`@prisma/adapter-pg`) and Supabase
- **Typography:** Geist, Geist Mono, and Bricolage Grotesque via `next/font/google`

## Features

- **Landing page:** `topo-bg` hero with scroll-tilt product video, audience strip, alternating **Canvas**, **Docs**, and **Team board** sections with animated previews (`FeatureMocks`), **How it works** waypoint route, tabbed Clerk Billing **Pricing** (**Individual** / **Team**), closing CTA, and minimal footer.
- **Auth & route protection:** Clerk middleware in `proxy.ts` protecting `/dashboard` and `/workspaces` using a pathname helper and a single `auth()` call.
- **User sync & dashboard:** Server Action `actions/check-user.ts` syncs signed-in Clerk users to PostgreSQL via Prisma and renders their profile on `/dashboard`.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` (or `.env`) file in the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
DATABASE_URL=your_postgres_connection_string
```

Enable Clerk Billing with **User** and **Organization** plans in your Clerk Dashboard for the `<PricingTable />` tabs on the landing page to display plans.

### 3. Set up the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project Structure

```text
├── actions/
│   └── check-user.ts            # Syncs signed-in Clerk user into Prisma
├── app/
│   ├── (main)/
│   │   ├── dashboard/page.tsx   # Authenticated dashboard page
│   │   └── layout.tsx           # Layout wrapper for main app routes
│   ├── _data/
│   │   └── landing.ts           # Landing page copy and structured data
│   ├── globals.css              # Theme tokens, Tailwind v4 config, and custom utilities
│   ├── layout.tsx               # Root layout (ClerkProvider, fonts, TooltipProvider, Toaster, AppShell)
│   └── page.tsx                 # Landing page
├── components/
│   ├── landing/
│   │   ├── FeatureMocks.tsx     # Animated Canvas, Docs, and Team board previews
│   │   └── PricingTabs.tsx      # Clerk Billing tabs (Individual / Team)
│   ├── ui/                      # shadcn/ui components (including tabs.tsx)
│   ├── AppShell.tsx             # Layout shell (hides SiteHeader on fullscreen routes)
│   └── SiteHeader.tsx           # Fixed top navigation header
├── lib/
│   ├── generated/prisma/        # Generated Prisma client
│   ├── prisma.ts                # PrismaClient instance with pg adapter
│   └── utils.ts                 # Class name helper utilities
├── prisma/
│   ├── migrations/              # Database migrations
│   └── schema.prisma            # Database schema
├── public/
│   ├── icons/                   # Brand mark icons
│   ├── logo/                    # Wordmark and logo assets
│   ├── social/                  # Open Graph and social media banners
│   ├── textures/                # Background textures (topo.svg)
│   ├── videos/                  # Hero video assets
│   └── web/                     # Favicons, web manifest, and touch icons
├── components.json              # shadcn/ui configuration
└── proxy.ts                     # Clerk request middleware
```

## Author

Built by [Vedant](https://github.com/vedantkumar02).
