# Doctor Healix Dentist — Phase 1

Responsive public-facing React website starter for Doctor Healix Dentist, Nagercoil, Tamil Nadu.

## Included in Phase 1
- Home, About, Services index and six service detail routes
- Before & After gallery with category filters, labelled placeholders and draggable comparison control
- Blog list with search/category filters and individual post routes
- Contact page with enquiry form UI
- Responsive sticky navigation, mobile menu and footer
- Centralized content in `src/data/`

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the folder in VS Code.
3. Open the terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Important placeholders
Replace `[Clinic full address]`, `[PIN]`, `[Phone number]`, `[WhatsApp number]`, `[Email address]`, doctor details, photos, and any clinic statistics/reviews with verified clinic information. No real patient before/after results are included. The contact form is a front-end demo and does not send data yet.

## Build
Run `npm run build` to create the production bundle in `dist/`.

## Next phases
Phase 2: validated appointment booking and slot-conflict prevention.
Phase 3: single login and role-protected mock dashboards.
Phase 4: Supabase Auth, PostgreSQL schema and Row Level Security.


## Phase 2 – Appointment request form

Added `/appointment` with patient details, service selection, preferred date/time, Sunday-by-appointment guidance, consent, basic validation and a request summary screen. All primary “Book Appointment” buttons now open this page.

**Important:** Phase 2 is front-end only. The form does not send, store, or confirm real appointments. Live availability, notifications, secure patient data storage and clinic-side confirmation are deferred to the backend integration phase. Use test details only.


## Phase 3 – Role-based portals (mock data)

Added a shared login screen with Patient, Doctor and Admin role selection, protected demo dashboard routes, role-specific navigation, sample appointment/treatment/patient/team views, search, sign-out and demo appointment status updates.

### Demo credentials

All three demo accounts use password `demo123`:
- Patient: `patient@doctorhealix.demo`
- Doctor: `doctor@doctorhealix.demo`
- Admin: `admin@doctorhealix.demo`

These are fictional credentials and sample records. Authentication is a browser-only mock using session storage, not secure authentication. Do not enter real patient information. Phase 4 will replace this demo flow with Supabase Auth, PostgreSQL tables and role-based Row Level Security (RLS).


## Before & After gallery image update

The original placeholder panels on the Before & After page have been replaced with real clinical reference photographs from the St Paul's Medical & Dental public smile gallery. The existing category filters and comparison slider are preserved. Images load from the original image host, so an internet connection is required.

**Copyright note:** The photographs are third-party copyrighted clinical images. Their appearance on the source clinic's website does not grant Doctor Healix permission to reuse them. They are included only as temporary development references. Obtain written permission from the copyright owner or replace them with Doctor Healix photographs covered by documented patient consent before public/commercial launch.

Source gallery: https://www.stpaulsmd.co.uk/dental/smile-gallery
