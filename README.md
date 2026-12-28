# CampusOS — Education & Student Development POC

A responsive browser-based proof of concept for the unified education platform described in the accompanying product catalogue.

## Run it
Open `index.html` in a browser. There is no build step or package installation. The project is deployable as a static site.

## Included demo surfaces
- Institution overview dashboard with attendance, timetable, alerts, learning participation and quick actions.
- Student directory with search and an add-student interaction (browser-session only).
- Academics timetable and grade-wise attendance summaries.
- Weekly future-skills programme: 26 illustrative sessions (10 finance, 8 computer/digital, 8 AI), sample lesson plan and syllabus.
- Assignment/project review queue.
- Competitions and challenge catalogue.
- Student achievement profile with distinct evidence levels: participation, completion, assessment and project-verified.
- Staff, fee overview, account lifecycle, integrations and reports.
- CSV export of the sample overview.

## Demo limitations — read before presenting
This is a **front-end POC**, not a production ERP. All records and KPIs are synthetic examples. Add-student works only in the current browser session. No database, authentication, live student records, payments, email provisioning, Google Classroom/Workspace OAuth, ERP API sync, notifications or secure file uploads are connected. Do not enter real student personal data.

## Deliberate product boundaries
- Start with student development and weekly future-skills learning; do not attempt every ERP module on day one.
- Integrate with the existing SIS/ERP for roster and identity data where possible.
- Link/sync with Google Classroom rather than rebuilding an LMS unnecessarily.
- Use the institution's email/identity provider for provisioning; do not build custom email hosting in the MVP.
- Keep public profiles off by default for minors. Apply age-appropriate consent, role-based access and audit records.
- A credential must state the evidence level; course participation must not imply mastery.

## Suggested next build phase
Institution-scoped authentication, roles, PostgreSQL persistence, audited roster import, real attendance and assignment workflows, consent/retention controls, then selected Google Classroom / Workspace integrations.


## Project structure

- `index.html` — static CampusOS demo page.
- `css/styles.css` — existing demo styles (moved without changing CSS rules).
- `js/app.js` — existing demo interactions and synthetic records (moved without changing JavaScript logic).
- `tests/demo-structure.test.mjs` — lightweight structure regression tests.

The demo remains static and uses synthetic data. No backend, database or live student records are added by this maintenance change.

## Run the demo

Open `index.html` directly in a browser. No build step or package installation is required.

## Run structure checks

Node.js 18 or newer is required for the built-in test runner. No third-party packages are needed.

```bash
npm test
```

The checks verify the relocated assets and guard a few identifying demo labels; they are not end-to-end browser tests.
