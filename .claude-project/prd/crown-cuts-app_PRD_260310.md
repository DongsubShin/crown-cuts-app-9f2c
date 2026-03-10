# crown-cuts-app — Product Requirements Document

**Version:** 1.0  
**Date:** 2023-10-27  
**Status:** Draft  

---

## 0. Project Overview

### Product

**Name:** crown-cuts-app  
**Type:** Cross-platform Web Application (Mobile-responsive for Clients/Barbers, Desktop-optimized for Admin)  
**Deadline:** Q1 2024  
**Status:** Draft  

### Description

Crown Cuts is a premium barbershop management ecosystem designed for a high-volume, 8-barber shop in Atlanta, GA. The platform replaces legacy systems (Square Appointments) with a custom solution that integrates scheduled bookings with a real-time walk-in queue, automated commission tracking, and a robust loyalty program to drive client retention.

### Goals

1. **Unified Scheduling:** Seamlessly merge pre-booked appointments with a digital walk-in "waitlist" to maximize chair occupancy.
2. **Financial Automation:** Eliminate manual spreadsheet work by automating commission tracking and payment processing for 8 barbers.
3. **Client Retention:** Increase re-booking rates by 25% through automated SMS reminders and a tiered loyalty points system.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Clients:** Local Atlanta residents seeking premium grooming services with easy booking. |
| **Secondary** | **Barbers:** Professional staff (8) needing to manage their schedules and track earnings. |
| **Tertiary** | **Admin/Owner:** The shop owner managing payroll, shop analytics, and marketing. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | End customer | Book appointments, join walk-in queue, track loyalty points. |
| **Barber** | `1` | Service provider | Manage personal schedule, view commission, check-in clients. |
| **Admin** | `99` | Shop Owner/Manager | Manage shop settings, 8-barber payroll, full analytics access. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to booking and profile features. |
| **Suspended** | `1` | Cannot log in — show: "Account restricted. Please contact Crown Cuts management." |
| **Withdrawn** | `2` | Data obfuscated after 30 days; account inactive. |

### MVP Scope

**Included:**
- Real-time Booking Engine & Walk-in Queue.
- Client CRM with service history and notes.
- Automated SMS reminders via Twilio.
- Commission tracking (Individual barber splits).
- Integrated Payments (Stripe).
- Loyalty Points (Earn/Redeem).

**Excluded (deferred):**
- Inventory/Product Sales (Retail).
- Multi-location support (Future expansion).
- In-app Video Consultations.

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **The Queue** | The real-time digital waitlist for non-appointment walk-in clients. |
| **Chair Time** | The actual duration a client spends receiving a service. |
| **Commission Split** | The percentage-based revenue sharing between the shop and the barber. |
| **Loyalty Tier** | Levels (e.g., Silver, Gold, Platinum) based on total points earned. |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Unauthenticated user viewing services and availability. |
| **Client** | Authenticated user with a profile and booking history. |
| **Barber** | Staff member with access to their specific calendar and earnings. |
| **Admin** | Full system access including financial data for all 8 barbers. |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **AppointmentStatus** | `PENDING`, `CONFIRMED`, `IN_CHAIR`, `COMPLETED`, `NOSHOW` | Tracks the lifecycle of a booking. |
| **QueueStatus** | `WAITING`, `NEXT_UP`, `CANCELLED` | Tracks walk-in clients. |
| **PaymentStatus** | `UNPAID`, `PARTIAL`, `PAID`, `REFUNDED` | Financial status of a transaction. |

---

## 2. System Modules

### Module 1 — Hybrid Booking Engine

Manages the complex logic of 8 independent barber schedules combined with a shared walk-in queue.

#### Main Features

1. **Dynamic Availability** — Real-time slots based on barber working hours and existing bookings.
2. **Queue Estimation** — Algorithm that calculates "Estimated Wait Time" for walk-ins based on average service duration.
3. **Conflict Resolution** — Prevents double-booking between the walk-in queue and scheduled appointments.

#### Technical Flow

##### Booking an Appointment

1. User selects a service (e.g., "Executive Fade") and a specific barber.
2. App queries the `Availability` table for the selected date.
3. Backend checks for overlaps with both `Appointments` and `Queue` entries.
4. On success:
   - Record created in `Appointments` table with `PENDING` status.
   - Stripe Payment Intent generated for deposit.
   - SMS confirmation triggered.
5. On failure:
   - Return "Slot no longer available" and refresh view.

---

### Module 2 — Financial & Commission Tracker

Automates the calculation of earnings for the 8-barber team.

#### Main Features

1. **Automated Split Calculation** — Calculates shop vs. barber share (e.g., 60/40) per transaction.
2. **Tip Processing** — 100% of tips routed to the barber's digital wallet.
3. **Payout Reporting** — Weekly summaries for payroll processing.

#### Technical Flow

1. Barber marks service as `COMPLETED`.
2. Backend triggers `Transaction` creation.
3. `CommissionService` calculates split based on the barber's specific contract rate in the DB.
4. On success:
   - Update `BarberEarnings` balance.
   - Generate PDF receipt for client.
5. On failure:
   - Log error to `AdminAudit` and notify Admin of "Pending Reconciliation."

---

## 3. User Application

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Tailwind CSS, TanStack Query.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Landing, Service List, Shop Gallery |
| Auth | Login, Signup, OTP Verification |
| Protected | Booking, Profile, Loyalty, My Appointments |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Home (Hero, CTA to Book/Join Queue) |
| `/services` | Service Menu & Pricing |
| `/barbers` | Barber Profiles & Portfolios |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Phone Number / Password Login |
| `/register` | Signup (Name, Phone, Email) |

**Protected**
| Route | Page |
|-------|------|
| `/book` | Booking Wizard (Select Barber -> Service -> Time) |
| `/queue` | Walk-in Queue Status & Join Form |
| `/appointments` | My Upcoming & Past Cuts |
| `/loyalty` | Points Balance & Reward Redemption |
| `/profile` | User Settings & Preferences |

---

### 3.2 Feature List by Page

#### `/` — Home
- **Live Wait Time:** Real-time display of the current walk-in wait.
- **Quick Action:** "Book Now" and "Join Waitlist" buttons.
- **Featured Barbers:** Carousel of the 8 barbers with their ratings.

#### `/book` — Booking Wizard
- **Barber Selection:** Filter by "First Available" or specific barber.
- **Service Selection:** Multi-select services (e.g., Haircut + Beard Trim).
- **Calendar View:** 7-day rolling window of available time slots.
- **Deposit Payment:** Integrated Stripe element for $10 booking deposit.

#### `/queue` — Walk-in Queue
- **Join Queue:** Form for name and phone number (if not logged in).
- **Position Tracker:** "You are #3 in line" real-time update.
- **SMS Opt-in:** Checkbox to receive "You're next" text.

#### `/loyalty` — Loyalty Dashboard
- **Progress Bar:** Visual representation of points toward the next "Free Cut."
- **History:** Log of points earned per visit.
- **Redeem:** Generate a one-time QR code for the barber to scan at checkout.

---

## 4. Admin Dashboard

### 4.1 Page Architecture

**Access:** Admin role only (Shop Owner)

| Route | Page |
|-------|------|
| `/admin` | Shop Overview (Revenue, Occupancy) |
| `/admin/queue` | Master Queue Management |
| `/admin/barbers` | Staff Management & Schedules |
| `/admin/clients` | CRM / Client Database |
| `/admin/finance` | Commission & Payout Reports |
| `/admin/settings` | Shop Hours & Service Config |

---

### 4.2 Feature List by Page

#### `/admin` — Shop Overview
- **Real-time Occupancy:** Which of the 8 chairs are currently full.
- **Daily Revenue:** Gross vs. Net (after commission).
- **SMS Logs:** Status of reminders sent today.

#### `/admin/barbers` — Staff Management
- **Schedule Override:** Manually block out time for barbers (breaks, vacations).
- **Commission Rates:** Set individual split percentages (e.g., Senior Barber 70%, Junior 50%).
- **Performance Stats:** Average cut time and re-booking rate per barber.

#### `/admin/finance` — Finance & Payouts
- **Payout Export:** Generate CSV for bank transfer/payroll.
- **Transaction Search:** Filter by date, barber, or payment method.
- **Tip Audit:** Ensure all digital tips are correctly allocated.

---

## 5. Tech Stack

### Architecture

The system uses a modern monolithic API with a decoupled frontend for performance and ease of deployment.

```
crown-cuts-app/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React Client App
└── shared/     ← Shared Types & Constants
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Scalable API Architecture |
| Language | TypeScript | 5.x | Type safety across stack |
| ORM | TypeORM | 0.3.x | Database mapping & migrations |
| Database | PostgreSQL | 15 | Relational data storage |
| Frontend | React | 18.x | UI Library |
| Routing | React Router | 6.x | Client-side navigation |
| State | TanStack Query | 5.x | Server state management |
| CSS | Tailwind CSS | 3.x | Utility-first styling |
| Build | Vite | 4.x | Fast development & bundling |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Stripe** | Payment processing & deposit handling |
| **Twilio** | SMS reminders and "Next in Line" notifications |
| **AWS S3** | Storage for barber portfolio photos |
| **Google Auth** | Optional social login for clients |

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| **NestJS** | Provides a structured, enterprise-grade framework that handles complex dependency injection for financial logic. |
| **PostgreSQL** | Essential for transactional integrity (ACID) when handling payments and booking slots. |
| **Twilio SMS** | Critical for the Atlanta market where SMS has higher engagement than email for service reminders. |

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `STRIPE_SECRET_KEY` | API key for payment processing |
| `TWILIO_AUTH_TOKEN` | Credential for SMS gateway |
| `JWT_SECRET` | Secret for user authentication tokens |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Square Migration?** | Do we need to import historical client data and notes from Square? | Client | ⏳ Open |
| 2 | **Commission Logic?** | Is the 60/40 split flat, or does it change based on weekly revenue targets? | Client | ⏳ Open |
| 3 | **Hardware?** | Will there be a physical tablet/kiosk at the shop entrance for walk-ins? | Client | ⏳ Open |
| 4 | **Cancellation Policy?** | What is the timeframe for forfeiting the $10 deposit (e.g., 24 hours)? | Client | ⏳ Open |
| 5 | **Loyalty Value?** | How many points equal $1? (e.g., 100 points = $5 discount). | Client | ⏳ Open |