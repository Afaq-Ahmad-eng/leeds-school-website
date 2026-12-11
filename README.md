# Leeds School & College — Public Website (with Student & Teacher portals)

Standalone React 18 + Vite site. The Admin IMS is a separate project (`leeds-admin-portal`).
Mock data only (`src/data/mockData.js`, `src/data/schoolData.js`); nothing is saved after a reload.


    npm install
    npm run dev      # http://localhost:5175
    npm run build

## Who sees what
- **Public:** Home, Programs, Admissions, Apply online, Contact.
- **Student login:** after signing in, a profile icon appears in the header. Its menu shows only that student and opens
  their portal: overview, profile, timetable, attendance, results, fee challans.
- **Teacher login:** same icon; the portal shows only their own profile, timetable, assigned classes and students,
  and lets them mark attendance and enter marks for those classes.

## Demo logins (checked in the browser — NOT secure)
- Student: `LSC-1011` / `leeds133` (password pattern: `leeds` + 123 + student number − 1; first student LSC-1001 = `leeds123`)
- Teacher: `EMP-101` / `teach123` (EMP-102 = `teach124`, …)

## Before going live
1. Replace `login()` in `src/auth/AuthContext.jsx` with a real server login, and move data to a database with per-user access rules.
2. Make `src/api.js` send applications to the school's backend.
3. Replace sample content in `src/data/schoolData.js`.
