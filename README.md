# CAMPUS FIT

A student-focused fitness dashboard built with React, Vite and Supabase.

## Features
- Email/password sign up, sign in, email verification and password reset
- Private per-user profile and fitness records
- Six-day Monday–Saturday workout schedule, Sunday recovery
- Workout completion history
- Daily water tracker
- Meal journal and body-weight entries
- Joinable fitness challenges
- Responsive dark/lime interface

## Environment variables
Copy `.env.example` to `.env.local` for local development:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Set the same variables in Vercel Project Settings → Environment Variables before deploying.

## Development
```bash
npm install
npm run dev
```

## Security
Database tables use Row Level Security. Client-side code uses only the Supabase publishable key; never expose a service-role key in the browser.
