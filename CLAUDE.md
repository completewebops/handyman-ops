# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

The project uses npm scripts (can use pnpm or npm):

- `npm run dev` - Start Next.js development server on http://localhost:3000
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run seed` - Seed database with sample data

## Database Setup

Uses PostgreSQL with Prisma ORM:

1. Set `DATABASE_URL` in `.env` (copy from `.env.example`)
2. For local development, use `docker-compose up` to start PostgreSQL
3. Run `npm run prisma:generate && npm run prisma:migrate && npm run seed`

## Architecture Overview

This is a Next.js 14 handyman operations MVP with:

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS with custom component classes
- **Forms**: React Hook Form
- **Tables**: TanStack React Table
- **Data Fetching**: TanStack React Query
- **Validation**: Zod

### Core Models (Prisma Schema)
- **User**: Role-based (ADMIN, DISPATCH, TECH, ACCOUNTING)
- **Customer**: Contains contact info and related sites/leads
- **Site**: Customer locations with address and access notes
- **Lead**: Captured leads with status tracking (NEW, QUALIFIED, WON, LOST)

### Key Directories
- `src/app/` - Next.js app router pages and API routes
- `src/lib/` - Shared utilities (db.ts for Prisma, rbac.ts for permissions)
- `prisma/` - Database schema and seed file
- `src/styles/` - Global CSS with Tailwind and custom component classes

### API Endpoints
- `GET/POST /api/leads` - List and create leads
- `POST /api/webhooks/email-inbound` - Convert inbound emails to leads

### Role-Based Access Control
Uses `src/lib/rbac.ts` with permission matrix:
- ADMIN: Full access
- DISPATCH: Lead and customer management
- TECH: Read-only lead and customer access
- ACCOUNTING: Invoice access

### Styling System
Custom Tailwind classes defined in `src/styles/globals.css`:
- `.container-max` - Main container
- `.card` - Content cards with backdrop blur
- `.btn` / `.btn-primary` - Button styles
- `.input` / `.label` - Form elements
- `.table` - Table styling

Supports dark mode with CSS custom properties.

## Future Extensions
- Authentication (NextAuth mentioned in README)
- Jobs, Invoices, Tools models
- Stripe integration for payments