# HVAC LeadFlow

Simple, production-ready lead management for HVAC/AC repair contractors in US markets with more demand than supply.

## The Opportunity

- AC repair is a top undersupplied service: best opening in New Brunswick, NJ (score 82, 1,300 searches/mo, $73 CPC).
- Strong in Arizona (high cooling degree days, low contractor density), Florida, Texas, Michigan.
- National HVAC openings ~40k/year; states like AZ, FL, TX have acute shortages amid data centers, new housing, and climate demand.
- Homeowners need fast repair; contractors are backlogged. Capture high-intent leads profitably.

**Profit model:** SaaS subscription ($49-199/mo) for contractors + optional lead fees. High CPC means leads are valuable.

## Action Plan to Start

1. **Validate locally:** Pick 1-2 cities (e.g., New Brunswick NJ, Phoenix AZ, Miami FL). Call 10 HVAC companies – ask about lead volume and pain with current tools.
2. **Deploy MVP:** This repo deploys in <10 min on Vercel. Add Supabase for auth/DB.
3. **Acquire first users:** Cold email/DM 50 local contractors. Offer free 30 days. List on Google Business, Facebook groups for trades.
4. **Monetize:** Stripe for subscriptions. Start with free tier + paid for unlimited leads/scheduling.
5. **Scale:** Expand to more cities using TownDemand.com data. Add SMS notifications, calendar sync.
6. **Legal:** Basic terms, privacy. No medical claims.

Target: 10 paying contractors in 90 days = ~$1k+ MRR starting point.

## Tech Stack (KISS, enterprise-grade)

- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Ready for Supabase (auth, Postgres)
- Vercel deploy (one-click)
- Clean separation: public lead form, protected dashboard

## Quick Start

```bash
npm install
npm run dev
```

Deploy: Push to GitHub → Vercel import.

## Features

- Public service request form (name, phone, address, issue, urgency)
- Admin dashboard for leads (status, notes)
- Simple architecture for reuse in other trades

Built practical for real problems – not overcomplicated.
