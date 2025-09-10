# Bright Benick Academy Backend

## Features
- Contact and admissions form submission endpoints
- Email notifications for new submissions
- Admin dashboard (API) for viewing submissions
- Secure JWT authentication for admin
- Built with Node.js, Express, MongoDB, Nodemailer

## Setup
1. Copy `.env.example` to `.env` and fill in your credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/contact` — Contact form submission
- `POST /api/admissions` — Admissions form submission
- `POST /api/auth/login` — Admin login (returns JWT)
- `GET /api/admin/contacts` — View contact submissions (admin, JWT required)
- `GET /api/admin/admissions` — View admissions submissions (admin, JWT required)

## Deployment
- Ready for Heroku, Render, or any Node.js host

---
**Change all default credentials and secrets before deploying!**
