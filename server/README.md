# Bright Benick Academy Backend

This is a professional Node.js/Express backend for handling contact and admissions form submissions for the Bright Benick Academy website.

## Features
- Receives form submissions via REST API
- Sends email notifications using Nodemailer (Gmail SMTP by default)
- CORS enabled for frontend integration
- Environment variables for sensitive data

## Setup
1. Install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Configure your `.env` file:
   - `EMAIL_USER`: Your Gmail address (or SMTP user)
   - `EMAIL_PASS`: Your email password or app password
   - `EMAIL_TO`: Recipient email (e.g., school admin)
   - `PORT`: (optional) Server port, default is 5000

3. Start the server:
   ```bash
   npm run dev
   # or
   npm start
   ```

## API Endpoints
- `POST /api/contact` — For contact form submissions
- `POST /api/admissions` — For admissions form submissions

## Frontend Integration
Send a POST request with JSON body:
```
{
  "name": "...",
  "email": "...",
  "phone": "...",
  "message": "..."
}
```

## Security
- Never commit your real `.env` file to public repos.
- Use Gmail App Passwords if 2FA is enabled.

---

For help, contact your developer or admin.
