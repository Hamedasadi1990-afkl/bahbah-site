# Booking Worker

Rules are in `config.js` (capacity, slots, party limits, owner emails, blocked dates). Slot times also exist in `reserve_content.py` (page fallback list); change both.
Secrets: `RESEND_API_KEY` (Worker secret). Without it `/api/reserve` answers 503 and tells guests to use WhatsApp.
Local test: put `EMAIL_DRY_RUN=1` in `.dev.vars`, run `npx wrangler@4 dev --local`; emails print as `MAIL>` lines. `PENDING_SECONDS=8` shortens the owner-reply timeout.
Blocked dates: add `"YYYY-MM-DD"` to `CLOSED_DATES` (no online booking) or `OWNER_APPROVAL_DATES` (owner confirms everything).
