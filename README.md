# SENVORA Technologies — Corporate Website & Admin Dashboard

A production-ready corporate portfolio website and secure admin dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Drizzle ORM**, and **SQLite**.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide Icons
- **Backend:** Next.js Route Handlers & Server Actions
- **Database:** Local SQLite file (`data/app.db`) with Drizzle ORM + better-sqlite3
- **Authentication:** Custom secure session-based admin auth (bcrypt password hashing, hashed session tokens in HTTP-only cookies)
- **File Storage:** Local persistent uploads in `public/uploads/` (projects, services, site assets). Can be replaced with S3/Supabase Storage for cloud deployments.

## Features

### Public Website
- Premium responsive pages: Home, About, Services, Service Details, Projects, Project Details, Contact
- Dynamic services and published projects from the database
- Project portfolio with categories, galleries, details, and related projects
- Contact form with inquiry storage in admin dashboard
- SEO: metadata, Open Graph, sitemap (`/sitemap.xml`), robots (`/robots.txt`), semantic structure
- Subtle animations with reduced-motion support

### Admin Dashboard (`/admin`)
- Secure login, logout, session management, forgot/reset password flow
- First-run secure admin setup at `/admin/setup` (no public default password)
- Dashboard overview with project/service/inquiry stats and quick actions
- **Projects:** create, edit, delete, publish/draft, feature/unfeature, categories, descriptions, technologies, key features, cover image, multi-image gallery upload, reorder gallery, set cover, delete/replace images, project links/video, dates, SEO fields
- **Services:** add, edit, delete, publish/hide, reorder, icons, images, descriptions, SEO fields
- **Content:** edit hero, trust section, about/mission/vision/values/expertise, why choose us, process, CTA, footer content
- **Inquiries:** view messages, mark read/replied, delete
- **Settings:** contact info, social links, company details, SEO defaults, logo/favicon management, admin email and password changes

## Project Structure

- `src/app/(site)/` — public website pages and layout
- `src/app/admin/` — admin auth pages, dashboard, and management pages
- `src/app/api/` — API routes (health, contact, admin uploads)
- `src/components/` — UI, site, and admin components
- `src/db/schema.ts` — Drizzle database schema
- `src/db/index.ts` — database client
- `src/lib/` — auth, site/data helpers, defaults, uploads, utilities
- `public/uploads/` — uploaded images/assets

## Database Schema

Defined in `src/db/schema.ts` using Drizzle ORM (`pg-core`):
- `admin_users`, `admin_sessions`, `password_reset_tokens`
- `services`
- `project_categories`, `projects`, `project_images`
- `inquiries`
- `site_settings`, `page_content`

Relations are defined for projects/categories/images and admin sessions/tokens.

## Environment Variables

Copy `.env.example` to `.env`:

```env
DATABASE_URL=file:./data/app.db
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional first-admin bootstrap (only used if no admin exists)
# ADMIN_EMAIL=admin@example.com
# ADMIN_PASSWORD=strong-password-here
```

## Setup Instructions

1. `npm install`
2. Copy `.env.example` to `.env`
3. `npm run dev` and open http://localhost:3000

The SQLite database file and all tables are created automatically on first run. No database server is needed.
To change the schema later: edit `src/db/schema.ts`, then run `npm run db:generate`.

## Admin Setup

- If `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set and no admin exists, the first admin is created automatically on first data initialization.
- Otherwise, visit **`/admin/setup`** to create the first administrator account securely (available only when no admin exists).
- Login at **`/admin/login`**.
- Forgot password generates a reset token/link flow. If email delivery is not configured, the reset URL is logged server-side for administrator recovery; configure your deployment's email/log access accordingly.

## Storage Configuration

- Uploaded images are stored under `public/uploads/{projects|services|site}` and served as static/public assets.
- Supported upload types: JPG, JPEG, PNG, WEBP, SVG (validated server-side, 10MB max).
- For production/cloud environments, replace `src/lib/uploads.ts` with an object storage provider (e.g. S3, Supabase Storage, Cloudinary) while keeping the same URL return contract.

## Security Configuration

- Passwords hashed with **bcrypt** (`bcryptjs`, cost 12).
- Session tokens are random, stored hashed in DB, and delivered via **HTTP-only** cookies.
- Admin routes are protected by middleware and server-side `requireAdmin()` checks; admin APIs require authenticated sessions.
- Input validation with **Zod** on key flows (auth/contact).
- No default public admin password; secure first-run setup required.
- Uploads restricted by MIME type and size.
- Never commit secrets; use environment variables for sensitive configuration.

> Note: For strict production hardening, add CSRF protection for cookie-authenticated mutations, rate limiting on auth/contact endpoints, malware scanning for uploads, and deployment-specific security headers/CSP.

## Deployment Instructions

1. Set `NEXT_PUBLIC_SITE_URL` to your domain.
2. `npm install && npm run build && npm run start`
3. Persist the `data/` folder (SQLite file) and `public/uploads` across deploys.
4. Create the first admin via `/admin/setup`.

## Validation

Run from project root:
```bash
npx next typegen
npx tsc --noEmit
npm run build
```
Then verify the running app and `/api/health`.

---
**SENVORA TECHNOLOGIES** — *Secure. Build. Innovate.*
