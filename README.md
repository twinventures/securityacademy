# Secademy

Local demo build for a civilian security academy portal. The repository is intentionally self-contained and uses seeded browser-local data so the main workflows can be explored without real provider credentials.

Secademy is positioned for private security training in Landover / Prince George’s County, Maryland. It is not a police-training site. Course certificates in this demo are academy-issued completion records only and make no licensing, permitting, employment, or government-credential claims.

## Run locally

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Open `http://localhost:5180`. The project is pinned to port 5180 so it stays separate from the DMV intake app that was using 5173.

## Standalone course catalog

The demo includes 13 independently browsable course offerings: Security Officer Core, Armed Security Fundamentals, Electronic Security Systems, Baton & Impact Tool Awareness, OC Spray Awareness & Response, First Aid / CPR / AED, Defensive Tactics & Positioning, Patrol / Observation & Presence, Incident Reporting & Documentation, Access Control & Visitor Management, De-escalation & Verbal Communication, Emergency Response & Scene Management, and Firearms Safety & Accountability.

Each course is wired into the public course board, learner library, course drawer, demo checkout/enrollment flow, certificate preview, and admin program-health/content views. The three original courses are seeded as enrolled; the standalone offerings begin as available for enrollment.

The homepage samples three standalone courses at random. **View all standalone courses** opens the separate catalog, where each course has a detail view with class count, estimated time per class, total time, cost, cart, and local guest checkout. The checkout is a demo-only flow and does not charge a card.

## Demo identities

Use the public-site **Sign in** button and choose one of the seeded workspaces:

- Applicant portal
- Employee learner
- Staff / instructor
- Academy admin

Stripe, Zoom, YouTube Live, and private video are represented as explicit demo flows. They are not connected to real accounts in this local build.

## Image sources

The image URLs are remote Unsplash assets used as content imagery. They are not derived from the supplied screenshots and are not being used as visual style references. Each course record keeps a source-credit label for later replacement with academy-owned or properly licensed media.
