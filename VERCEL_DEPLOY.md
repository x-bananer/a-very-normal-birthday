# Deploying on Vercel

1. Upload this folder to a GitHub repository, then import it in Vercel.
2. Before deploying, add these environment variables in **Project Settings → Environment Variables**:

   - `RESEND_API_KEY` — secret API key from Resend.
   - `ORGANIZER_EMAIL` — the email address that receives guests' answers.
   - `RSVP_FROM_EMAIL` — a Resend-verified sender, for example `RSVP <rsvp@your-domain.com>`.

3. Deploy. The root page and `/api/rsvp` are Vercel Functions.

No API key belongs in the source files. After changing an environment variable, redeploy so the function receives the updated setting.
