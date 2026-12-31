# UsedCraft Track

A mobile application (React Native + Expo) for managing used craft & vehicle transfer paperwork, tracking, RTO appointments, and service payments.

> **RTO Compliance Notice:** Always verify current state/RTO requirements and official form formats. UsedCraft Track manages paperwork and tracking, but final ownership transfer approval is made solely by the competent RTO.

---

## Tech Stack
- **Mobile Framework:** React Native (Expo SDK 52, Expo Router)
- **State Management:** Zustand + TanStack Query
- **Database Schema:** PostgreSQL (`database/schema.sql`)
- **Payments:** Razorpay (orders, receipts, refunds)
- **Security:** Role-Based Access Control (RBAC), encrypted storage, audit logging, input sanitization, and API rate limiting

---

## Implemented Features
1. **Authentication & Roles (`app/(auth)/`)**
   - Welcome screen with Vehicle Transfer Services introduction
   - Profile Setup (operator name, phone, primary city/hub)
   - Email Login & Secure 6-digit Phone OTP verification
   - Admin Role Recovery flow
   - Roles: `customer`, `agent`, `admin`
2. **Command Center Dashboard (`app/(tabs)/index.tsx`)**
   - Active Transfers, Pending Documents, Completed Cases, Alerts, and Quick Actions
3. **Vehicle Registration (`app/(tabs)/register-vehicle.tsx`)**
   - Register Two Wheelers, Cars, and Commercial Vehicles with RC, VIN/Chassis, Engine Number, Make/Model, and Year
4. **Buyer & Seller Profiles (`app/(tabs)/parties.tsx`)**
   - Collect and manage contact details, addresses, and identity documents (`national_id`, `drivers_license`, `passport`)
5. **Transfer Cases & Paperwork (`app/(tabs)/transfers.tsx`)**
   - Create transfer cases with auto-generated unique Application ID (`UC-YYYY-XXXXXX`), Vehicle, Buyer, Seller, RTO Office, and Transfer Type
   - Required Documents Checklist by vehicle category, transfer type, state, and RTO with completion statuses (`COMPLETED`, `PENDING`, `MISSING`)
   - 5-Stage Case Tracker: `Created` → `Verified` → `Submitted` → `RTO Processing` → `Completed`
   - Printable **Form 29**, **Form 30**, and **Application Packet** generator (`src/services/formGenerator.ts`)
6. **Secure Document Vault & OCR (`app/(tabs)/documents.tsx`)**
   - Encrypted upload, category filtering (`RC`, `Insurance`, `ID`, `Address`, `Transfer`), preview modal, and download
   - OCR extraction (`src/services/ocrService.ts`) that flags unreadable scans or RC mismatches for review
7. **RTO Visit Scheduling (`app/(tabs)/rto-visits.tsx`)**
   - Date & calendar slot booking, 2-hour reminders, rescheduling, and cancellation
8. **Razorpay Payments & Receipts (`app/(tabs)/payments.tsx`)**
   - Service checkout, official receipts, refund requests, and transaction history
9. **Multi-Channel Alerts (`app/(tabs)/alerts.tsx`)**
   - In-App, Push, SMS, and Email alerts for documents, payments, appointments, and case statuses
10. **Support Center (`app/(tabs)/support.tsx`)**
    - Customer–Agent chat with file attachments, support tickets, and FAQs
11. **Agent Workspace (`app/(tabs)/agent-workspace.tsx`)**
    - Handle assigned cases, verify documents, request updates, and advance progress statuses
12. **Admin Control Panel (`app/(tabs)/admin-panel.tsx`) & Reports (`app/(tabs)/reports.tsx`)**
    - Manage users, agents, applications, documents, pricing, and platform settings
    - View application, completion, revenue, and agent statistics with downloadable CSV/PDF reports
13. **Security Layer (`src/security/`)**
    - RBAC permissions (`permissions.ts`), encrypted storage (`secureStorage.ts`), audit logging (`auditLogger.ts`), and input/API rate-limit protection (`inputGuard.ts`)

---

## Project Structure
```text
usedcraft-track/
├── app/
│   ├── (auth)/          # welcome, login, otp, profile-setup, admin-recovery
│   ├── (tabs)/          # dashboard, inventory, register-vehicle, transfers,
│   │                    # rto-visits, payments, alerts, support, agent-workspace,
│   │                    # admin-panel, reports, documents, parties, scan
│   ├── crafts/[id].tsx  # craft telemetry & history
│   └── _layout.tsx
├── src/
│   ├── components/      # Button, Card, Input, StatusBadge
│   ├── security/        # permissions, secureStorage, auditLogger, inputGuard
│   ├── services/        # apiClient, checklistService, formGenerator, ocrService,
│   │                    # notificationService, razorpayService
│   ├── store/           # authStore
│   ├── theme/           # tokens
│   └── types/           # auth, craft, vehicle, party, transfer, document, appointment
├── database/schema.sql  # PostgreSQL schema
├── tests/workflows.test.mjs
├── app.json
├── eas.json
└── package.json
```

---

## Getting Started

```powershell
cd usedcraft-track
npm install
npx expo start --web
```

### Run Tests
```powershell
npm test
```

### Production Builds (EAS)
```powershell
npm run build:android:aab   # Signed Android AAB (Google Play)
npm run build:android:apk   # Signed Android APK (Internal)
npm run build:ios           # Signed iOS Release
```
