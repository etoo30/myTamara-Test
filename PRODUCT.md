# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Node.js on Vercel, as requested by the user.

## Users

People interested in registering for Sahabat Tamara. The MY TAMARA team receives the email test submissions; the WhatsApp test sends a confirmation to the applicant.

## Product Purpose

Provide two test versions of the Sahabat Tamara registration form and verify that email and WhatsApp notifications can be sent from a Vercel hosted Node.js project.

## Operating Context

Visitors choose `/via-email` or `/via-wa`, enter registration details, and submit. The email route sends the details to the configured admin inbox over SMTP. The WhatsApp route sends a confirmation text to the applicant's entered phone number through Fonnte.

## Capabilities and Constraints

- Registration fields match the provided form reference.
- Email and WhatsApp are delivered by separate serverless API endpoints.
- The app does not persist registrations to a database.
- Provider secrets stay in server environment variables.
- WhatsApp delivery depends on the Fonnte sender device being connected.
- The email test currently sends only to the configured admin inbox, based on the user's earlier request to receive registration details at their own email.

## Brand Commitments

Use the supplied Sahabat Tamara registration image at `img/contoh.png` as the visual reference. Preserve the peach background, cocoa text, large serif heading, and rounded pale form panel.

## Evidence on Hand

- `img/contoh.png`: user-provided screenshot of the registration form.
- No customer, performance, or program claims were supplied; do not invent any.

## Product Principles

- Make the selected notification channel clear before submission.
- Show a useful success or recovery message after submission.
- Collect only the fields needed for the test form and channel delivery.
