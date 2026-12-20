# Sahabat Tamara — notification test

One Node.js project for Vercel with two versions of the registration page:

- `/via-email` sends registration details to the configured admin inbox over SMTP.
- `/via-wa` sends a text confirmation to the applicant's number using Fonnte.

The API does not store registrations. Secrets are read from environment variables and must never be added to client-side HTML.

## Run locally

1. Install Node.js 22 or later.
2. Install dependencies: `npm install`.
3. Install Vercel CLI: `npm install --global vercel` (or use `npx vercel`).
4. Copy `.env.example` to `.env.local` and fill in the values for the channel you want to test.
5. Start the local Vercel runtime with `npm run dev`.
6. Open `http://localhost:3000/via-email` or `http://localhost:3000/via-wa`.

Email and WhatsApp credentials can be configured independently. Email requires `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `ADMIN_EMAIL`. Resend SMTP can use `smtp.resend.com`, port `465`, user `resend`, and a Resend API key as the password. Verify the sender domain with the provider before sending to external addresses.

WhatsApp requires a Fonnte account, a connected sender device, and its device token in `FONNTE_TOKEN`. Fonnte currently lists a free text-only plan with 1,000 messages per month. Its API is an unofficial WhatsApp Web automation service, so use a secondary sender number for this test and keep the device connected.

The WhatsApp page has a consent checkbox for sending the confirmation. The API normalizes Indonesian numbers beginning with `08` or `8` to the `62` country code and sends to the number entered by the applicant. Fonnte's API may acknowledge the request as queued (`pending`); that confirms acceptance by Fonnte, not final delivery to the recipient.

## Deploy to Vercel

Import this folder as a Vercel project, then add the needed SMTP and/or WhatsApp variables in **Project Settings → Environment Variables**. Redeploy after setting variables. The `.env.local` file is for local use and is ignored by Git.

## API

- `POST /api/register/email` validates the form and sends the details to `ADMIN_EMAIL`.
- `POST /api/register/whatsapp` validates the form and queues a WhatsApp confirmation to the applicant's number through Fonnte.

Both endpoints accept JSON and return JSON. A `200` response means the provider accepted the send request; provider delivery status is not tracked by this starter.
