# Deploying the invitation

The site is a Cloudflare Worker. Deploy the contents of `dist/` (after running `bash scripts/build.sh`) using your preferred Worker-compatible host.

## RSVP email delivery

The RSVP buttons call `/api/rsvp`. To turn email delivery on, set these runtime environment variables in the host's secret/settings screen:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend API key with permission to send email. Keep this secret. |
| `ORGANIZER_EMAIL` | The email address that should receive RSVP notifications. |
| `RSVP_FROM_EMAIL` | A verified Resend sender, for example `RSVP <rsvp@your-domain.com>`. |

The sender domain must be verified in Resend. Without all three values, the site remains usable but RSVP submission reports that email delivery has not been configured; it will not silently lose responses.

## Final content check

This project uses the invitation details visible in the referenced conversation: December 8 in Helsinki, Gilda, Karl Fazer Café, and an optional afterparty. Replace any date, venue, timing, or copy that needs to match the final invitation before deploying.
