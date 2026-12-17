# Project Overview

A React + Vite + TypeScript frontend application with Supabase backend integration and Stripe payments.

## Architecture

- **Frontend**: React 18, TypeScript, Vite 5
- **UI Library**: shadcn/ui (Radix UI primitives + Tailwind CSS)
- **Routing**: React Router v6
- **State/Data**: TanStack Query
- **Auth/DB**: Supabase (`@supabase/supabase-js`)
- **Payments**: Stripe (`@stripe/react-stripe-js`, `@stripe/stripe-js`)
- **Forms**: React Hook Form + Zod

## Project Structure

```
src/
  App.tsx           # Root component with routing
  components/
    layout/         # Navigation, Footer, ProtectedRoute
    sections/       # Hero, Stats, About
    forms/          # AuthForm
  contexts/         # AuthContext (Supabase auth)
  hooks/            # Custom hooks
  lib/              # Utilities
  pages/            # AscenderPortal, AscenditePortal, CommunityPage, SmartArenaPage
```

## Environment Variables

- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous public key

## Development

```bash
npm run dev    # Starts Vite dev server on port 5000
npm run build  # Production build to dist/
```

## Deployment

- Type: Static site (deployed via `npm run build`, serves `dist/`)
- Dev server: port 5000, host 0.0.0.0
