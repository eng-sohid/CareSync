# CareSync: Next-Gen Telehealth & Specialist Care Booking Platform

CareSync is a full-stack, role-based healthcare booking platform for Bangladesh. Patients find verified specialists, pick an open time slot, pay securely and get a consultation. Doctors manage their schedule, patients and earnings. Admins verify doctors and watch platform activity. A built-in AI health assistant suggests the right department from a patient's symptoms.

- **Live site:** https://caresync-telehealth-bd.vercel.app
- **Client repository:** this repository
- **Server repository:** ADD-YOUR-SERVER-REPOSITORY-LINK
- **API (deployed):** https://care-sync-backend-vert.vercel.app

## Test credentials

| Role              | Email              | Password             |
| ----------------- | ------------------ | -------------------- |
| Admin             | admin@caresync.com | Admin@1234           |
| Doctor (Operator) | ADD-DOCTOR-EMAIL   | ADD-DOCTOR-PASSWORD  |
| Patient           | ADD-PATIENT-EMAIL  | ADD-PATIENT-PASSWORD |

Payments run in Stripe test mode. Use the card `4242 4242 4242 4242`, any future expiry date and any 3-digit CVC.

## Key features

**Patients**

- Search specialists by name, department, city and fee range, with sorting and pagination
- See only open time slots. Booked times disappear
- Pay by card with Stripe and get a confirmed appointment
- Cancel pending appointments, read prescriptions and rate completed visits
- Payment history with downloadable PDF receipts
- Save favourite specialists
- AI health assistant (English and Bangla) that suggests a department and matching doctors

**Doctors**

- Profile with department, city, clinic and fee
- Create and remove consultation slots (overlapping slots are rejected)
- Patient queue with progress updates: confirmed, in progress, completed
- Write and edit digital prescriptions and consultation notes
- Earnings and rating analytics built with MongoDB aggregation

**Admins**

- Approve or suspend doctors
- Change user roles
- Platform revenue, user counts and top specialties
- Transaction audit

**Platform**

- Email and password login plus Google login
- Role-based access with JWT verification on the API
- Dark and light theme saved per user
- Responsive design with keyboard focus styles and reduced-motion support

## Technical challenges

| Challenge                       | Where it lives                                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| MongoDB aggregation analytics   | `GET /api/analytics/operator` in the server repository                                                |
| Double-booking prevention       | Slot checks in `POST /api/appointments`, plus a unique partial index on confirmed bookings            |
| Role-based token middleware     | `requireRole` in the server repository, verifying Better Auth JWTs against the client's JWKS endpoint |
| Compound search with pagination | `GET /api/doctors` in the server repository                                                           |

## Tech stack

Next.js (App Router) with TypeScript, Tailwind CSS v4, Better Auth with the MongoDB adapter, Recharts, jsPDF, Sonner, Lucide icons, deployed on Vercel.

## Local setup

1. Clone this repository and the server repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string_with_database_name
BETTER_AUTH_SECRET=a_long_random_string
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=your_imgbb_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

4. Start the server repository first, then run:

```bash
npm run dev
```

The site opens at http://localhost:3000.

To create an admin account, register normally, then change that user's `role` to `admin` in the `user` collection of your database.

## Deployment notes

- Set the same variables in the Vercel project settings, using the live URLs.
- `BETTER_AUTH_URL` here must match `CLIENT_URL` in the server project exactly.
- `NEXT_PUBLIC_` values are read at build time, so redeploy after changing them.
