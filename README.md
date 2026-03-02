# Find My Will MVP

## Stack
- Frontend: React + Vite + TypeScript
- Backend: Express + TypeScript + SQLite (better-sqlite3)
- PDF output: pdfkit
- Auth (MVP): HTTP Basic auth for admin routes

## Local run
1. `npm install`
2. `npm run seed`
3. `npm run dev`
4. Open `http://localhost:5173`

Admin default credentials:
- username: `admin`
- password: `password`

## Seed data
`npm run seed` inserts one sample case when DB is empty.

## File tree

```
.
├── client
│   ├── src
│   │   ├── components/StepCard.tsx
│   │   ├── pages/LandingPage.tsx
│   │   ├── pages/IntakeWizard.tsx
│   │   ├── pages/AdminDashboard.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles.css
├── server
│   ├── src
│   │   ├── db.ts
│   │   ├── index.ts
│   │   ├── playbook.ts
│   │   ├── report.ts
│   │   └── seed.ts
│   └── uploads/
└── docs/PRODUCT_SPEC.md
```

## Notes
- Email sending is stubbed to console logs.
- Upload flow is placeholder in wizard copy; storage path exists for generated reports.
- This service is informational and operational, not legal advice.
