# Paramount Health — Your Healthcare, Within Reach.

A responsive, installable Progressive Web Application (PWA) for locating nearby hospitals, checking hospital bed availability across 9 configurable bed categories, submitting bed booking requests, managing appointments and patient queues, ordering medicines from nearby pharmacies, and logging emergency ambulance requests.

## Architecture & Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS (`Ocean Blue + Teal` design system, Light mode default + Dark mode toggle)
- **Icons & PWA**: `lucide-react`, `vite-plugin-pwa` (installable web app manifest, service worker, offline shell)
- **Database & Auth**:
  - **Live Mode**: Supabase PostgreSQL + Auth + Row-Level Security (`supabase/migrations/001_schema.sql`)
  - **Demo Mode (Default Out-of-the-Box)**: Clearly labelled sample data with browser `localStorage` persistence, salted SHA-256 credential hashing, simulated mobile OTP verification, and role switching (**Patient**, **Hospital Admin**, **Government / Health Authority**).

## Design & Colour System

- **Deep Navy**: `#123B5D`
- **Medical Blue**: `#246B91`
- **Fresh Teal**: `#35B6A4`
- **Cloud White**: `#F4F8FB`
- **Soft Blue Grey**: `#E9F1F6`
- **Status Colours**: Green (Available), Orange (Limited availability), Neutral Grey (Full / No beds), Red (Emergency actions only)

## Local Setup & Installation

1. Copy `.env.example` to `.env` (leave Supabase variables blank to run in **Demo Mode**).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build production bundle & TypeScript check:
   ```bash
   npm run build
   ```
5. Run automated unit tests:
   ```bash
   npm test
   ```

## Demo Mode Accounts

All demo accounts use password `Paramount@2026` (stored as a salted SHA-256 hash) or can be switched in one click via the Demo Role Switcher:

- **Patient**: `aarav.mehta@demo.paramounthealth.org`
- **Hospital Staff Admin (Beacon Bay Medical Center)**: `staff.beacon@demo.paramounthealth.org`
- **Government / Health Authority**: `authority@demo.paramounthealth.org`

## Database Setup (Live Supabase Mode)

1. Create a Supabase project and open the SQL Editor.
2. Execute `supabase/migrations/001_schema.sql` to create all 20 tables (`user_profiles`, `addresses`, `hospitals`, `hospital_staff`, `hospital_verifications`, `bed_categories`, `bed_inventory`, `bed_availability_history`, `bed_booking_requests`, `appointment_slots`, `appointments`, `queue_tokens`, `pharmacies`, `medicines`, `pharmacy_inventory`, `medicine_orders`, `order_items`, `ambulance_requests`, `notifications`, `audit_logs`) and RLS policies.
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_APP_MODE=live` in `.env`.

## External Integrations & Limitations

- **Real-Time Hospital Bed Feeds & Dispatch**: Sample hospitals, ratings, bed counts, queue wait times, and ambulance statuses operate in clearly labelled **DEMO MODE** until connected to verified hospital APIs / Supabase live data and licensed emergency dispatch partners.
- **Street Map Tiles / Geocoding** (`VITE_GOOGLE_MAPS_API_KEY` / `VITE_MAPBOX_ACCESS_TOKEN`): Currently uses browser Geolocation API, Haversine distance calculation, manual address search, and an interactive coordinate area map so the app functions without paid API keys.
- **SMS OTP & Email Verification**: Simulated locally during registration (`Demo OTP: 482910`) when live Supabase Auth / SMS provider keys are not configured.
