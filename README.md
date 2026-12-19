# Creators.app: login and bookings flows

A front-end build of the **login** and **bookings** flows from the Purple Merit Figma assignment.
The goal was to match the design closely: colours, type, spacing and copy are taken from the Figma file.

**Stack:** Vite, React 19, TypeScript, Tailwind CSS v4, React Router. There is no backend: state lives in `sessionStorage`, so a refresh keeps your place and a new tab starts fresh.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
```

## Demo data

| What | Value |
|---|---|
| Existing account (goes to "Enter password") | `aanya@example.com` |
| Password for that account | `Creator@123` |
| Any other email | goes to "Create password" (8+ characters, with a letter, a number and a symbol) |
| Phone sign-in | any 10-digit number |
| OTP code | `123456` |
| Usernames already taken | `aanya`, `admin`, `creators` |

## What to try

**Login and onboarding**
1. Landing → **Sign In** → enter an email, or switch to phone.
2. Existing email → password (wrong password shows the error state; "Forgot password" leads to the reset screens).
3. New email → create password → profile (photo upload with crop, username check) → "Here's your website" preview with colour and font pickers.
4. Phone → OTP (paste, arrow keys, resend timer; wrong code shows the error state).

**Bookings** (`/dashboard/bookings`)
1. The first visit shows the intro: **Set up bookings** opens Availability & pricing.
2. Change hours: **+** adds a block (times already used are greyed out). **Copy** sends one day's hours to other days; days that already match are locked.
3. **Add unavailable days** opens a range calendar that warns about calls already booked on those days.
4. Leaving the page, or switching to the Pricing tab, with unsaved edits asks you to save or discard.
5. **Save availability** shows "Saving…" and then a toast. After that, Bookings shows the dashboard:
   - **View details** opens the request side panel.
   - **Decline** opens the modal (reason, message, booking link), then a toast with **Undo**.
   - **Accept** moves the request into Upcoming.
   - **⋯** opens "Cancel all upcoming calls".
6. About 12 seconds after the dashboard opens, a call reminder appears at the top right:
   - **Remind me in 5 min** switches the dashboard to the join-window state, then shows the "Live now" notice.
   - **Open lobby** takes you to Bookings.

## Notes on the design

- Two versions of the Availability header appear across the Figma frames: one titled "Availability" with no tabs, and one titled "Availability & pricing" with tabs. The build uses the tabbed version because the "switch to Pricing" modal needs the tabs. The Pricing tab is not designed in Figma, so it is a minimal price list.
- Fixed dates (Mon, Oct 5 2026 as "today"), names and amounts come from the Figma copy.
- Built for desktop first (designed at 1440px). Columns stack below about 1180px.

## Structure

```
src/
  auth/         sign in, password, OTP, profile and crop dialog, demo auth store
  onboarding/   "Here's your website" and the creator site preview
  dashboard/    shell and sidebar, Bookings (intro, landing, panel, modals), Availability, call notices
  icons.tsx     icons exported from the Figma vectors
```
