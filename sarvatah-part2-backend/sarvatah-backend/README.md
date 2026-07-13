# Sarvatah — Backend (Part 2)

## Setup
1. `npm install` (or `pnpm install`)
2. Copy `.env.example` to `.env` and fill values
3. `npm run dev`

## .env variables
DATABASE_URL=postgresql://...
SESSION_SECRET=your_secret
ADMIN_PASSWORD=your_admin_password

## Routes
- POST /api/contact       — enquiry / syllabus lead form
- POST /api/newsletter    — newsletter signup
- POST /api/enrollment    — course enrollment after payment
- POST /api/page-visit    — page tracking
- GET  /api/admin/contacts     — admin: all contacts (Basic Auth)
- GET  /api/admin/enrollments  — admin: all enrollments (Basic Auth)
- GET  /api/admin/newsletter   — admin: all subscribers (Basic Auth)
