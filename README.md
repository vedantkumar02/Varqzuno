# Varqzuno

An AI-first agentic workspace for building, deploying, and scaling intelligent agents.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, `tw-animate-css`, and custom dark-mode design tokens (`oklch` palette with amber accents)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com) (`radix-nova` style), Radix UI, Lucide React, Sonner, and `react-resizable-panels`
- **Authentication:** [Clerk](https://clerk.com) (`@clerk/nextjs` + `proxy.ts` middleware)
- **Typography:** Geist, Geist Mono, and Bricolage Grotesque via `next/font/google`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` (or `.env`) file in the project root with your Clerk keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

### 3. Run the development server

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
├── app/
│   ├── globals.css          # Theme tokens, Tailwind v4 config, and custom utilities
│   ├── layout.tsx           # Root layout (ClerkProvider, fonts, TooltipProvider, Toaster, AppShell)
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── AppShell.tsx         # Layout shell (hides SiteHeader on fullscreen routes)
│   └── SiteHeader.tsx       # Fixed top navigation header
├── lib/
│   └── utils.ts             # Class name helper utilities
├── public/
│   ├── icons/               # Brand mark icons
│   ├── logo/                # Wordmark and logo assets
│   ├── social/              # Open Graph and social media banners
│   ├── textures/            # Background textures (topo.svg)
│   ├── videos/              # Hero video assets
│   └── web/                 # Favicons, web manifest, and touch icons
├── components.json          # shadcn/ui configuration
└── proxy.ts                 # Clerk request middleware
```
