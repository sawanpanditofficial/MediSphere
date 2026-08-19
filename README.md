# 🌐 MediSphere AI (SwasthyaSewa)
### *Next-Generation AI-Powered Digital Health Passport & Clinical Decision Support Ecosystem*

[![Next.js](https://img.shields.io/badge/Next.js-16.3.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.8-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![FHIR Standard](https://img.shields.io/badge/HL7-FHIR_R4_Compliant-firebrick)](https://hl7.org/fhir/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Executive Summary

**MediSphere AI** (SwasthyaSewa) is an enterprise-grade, privacy-first healthcare platform designed to eliminate medical record fragmentation, prevent adverse drug reactions, accelerate emergency triage, and empower doctors with real-time AI decision support.

Built with **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS v4**, the platform bridges patients, physicians, paramedics, and hospital administrators through a unified **Digital Health Passport** with offline cryptographic verification.

---

## 🌟 Key Architecture & Portals

```
                                ┌─────────────────────────────────────────┐
                                │        MediSphere AI Ecosystem          │
                                └────────────────────┬────────────────────┘
                                                     │
         ┌──────────────────────────┬────────────────┴──────────────────────────┬──────────────────────────┐
         │                          │                                           │                          │
┌────────┴────────┐        ┌────────┴────────┐                         ┌────────┴────────┐        ┌────────┴────────┐
│  Patient Portal │        │  Doctor Station │                         │  Admin Console  │        │  Emergency EMT  │
├─────────────────┤        ├─────────────────┤                         ├─────────────────┤        ├─────────────────┤
│ • Health ID     │        │ • Live QR Scan  │                         │ • 3-Way Portal  │        │ • Offline QR    │
│ • Dose Tracker  │        │ • Safety Engine │                         │ • MD Validation │        │ • Critical Data │
│ • Lab OCR       │        │ • AI SOAP Scribe│                         │ • Audit Trail   │        │ • Instant Dial  │
│ • Family Tree   │        │ • Copilot Triage│                         │ • Health Stats  │        │ • Audit Auto-Log│
└─────────────────┘        └─────────────────┘                         └─────────────────┘        └─────────────────┘
```

---

## 🚀 Core Capabilities

### 1. 👤 Patient Digital Health Passport
- **Unique Health ID (`HP-2026-XXXXXX`)**: Nationally interoperable identifier backed by cryptographic signatures.
- **Dose Schedule & Adherence Tracking**: Real-time scheduled slots (`08:00 AM`, `01:00 PM`, `08:00 PM`) with `Taken`, `Skipped`, and `Snooze 30m` actions, plus automatic **Dose Limit Exceeded** warnings.
- **Plain-Language Medication Guide**: Health-literacy toggle (`[ Professional | Simple | Very Simple ]`) explaining mechanisms, food interactions, and missed-dose protocols.
- **Diagnostic Lab OCR & Biomarker Extraction**: Upload lab reports via camera/file upload, auto-extract biomarkers, detect out-of-range flags, and map to FHIR Observation standards.
- **Longitudinal Medical Timeline**: Unified chronology of consultations, diagnoses, lab results, surgeries, and vaccinations.
- **3-Generation Family Health Tree**: Interactive pedigree chart mapping hereditary risks (Cardiovascular, Diabetes, Oncology) with clinical risk calculation.
- **Granular Consent & Access Audit**: Manage doctor access permissions and view immutable audit logs of every external data access.

---

### 2. 🩺 Doctor Clinical Station
- **Optical Patient QR Scanner**: Real-time WebRTC camera scanner (`jsQR` with 60 FPS multi-inversion decoding) to instantly fetch external patient charts.
- **Multi-Tier Prescription Safety Engine**:
  - Detects **Drug-Drug Interactions** (e.g., Metformin + Contrast Dye, ACE Inhibitors + Spironolactone).
  - Detects **Drug-Allergy Conflicts** (e.g., Penicillin & Beta-Lactams, Sulfa drugs).
  - Detects **Duplicate Active Ingredients** (e.g., Amoxicillin vs. Augmentin).
  - Detects **Duplicate Therapeutic Classes** (e.g., multiple simultaneous NSAIDs).
- **Ambient AI Doctor Scribe**: Conversational speech-to-clinical text engine generating structured **SOAP Notes** (Subjective, Objective, Assessment, Plan).
- **Clinical AI Copilot**: Differential diagnosis generator, clinical trial cross-matcher, and dosage calculator.
- **Doctor Dual-Mode**: Doctors can switch seamlessly between their **Clinical Station** and personal **"My Health"** passport.

---

### 3. 🛡️ Administrator Governance Center
- **3-Way Portal Switcher**: Instant switching between **Admin Console**, **Doctor Station**, and **Patient Portal**.
- **Physician Verification Queue**: Real-time credential approval pipeline for medical licenses and hospital affiliations.
- **Hospital Network Management**: Node monitoring across clinical facilities and regional health centers.
- **System Audit Trail**: Enterprise-wide security and access log monitoring.

---

### 4. 🚨 Paramedic Emergency First Responder Mode
- **Offline Signed Emergency Payload**: High-contrast mobile interface with critical allergies, blood group, chronic conditions, and one-touch phone dials.
- **Cryptographic Offline QR**: Scannable by any standard smartphone camera or QR scanner without requiring internet connectivity.
- **Automatic Audit Logging**: Every emergency scan generates a timestamped log entry with responder details.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16.3.1 (App Router, Turbopack) |
| **UI & Styling** | React 19.2.8, Tailwind CSS v4, Lucide React Icons |
| **State Management** | React Context API (`AppContext`) with clean-slate new registration |
| **Computer Vision / QR** | `jsQR` (Optical Camera Scanner), `qrcode.react` (Cryptographic QR) |
| **Data Visualization** | Recharts (Vitals, Biomarker Trends, Blood Pressure, Glucose) |
| **AI Integration** | Google Gemini AI (`@google/genai`) for SOAP notes & clinical triage |
| **Micro-Interactions** | `canvas-confetti` (Adherence celebrations), Web Audio API (Scan beeps) |

---

## 📂 Project Structure

```
SwasthyaSewa/
├── src/
│   ├── app/                                 # 52 Next.js App Router Routes
│   │   ├── (public)/                        # Landing, About, Security, Legal
│   │   ├── admin/                           # Admin Control Center (Dashboard, Doctors, Audit, Hospitals)
│   │   ├── doctor/                          # Doctor Station (Copilot, Scribe, Prescriptions, Scan, Patients)
│   │   ├── patient/                         # Patient Health Passport (Meds, Labs, Trends, Family, Timeline)
│   │   ├── emergency/[id]/                  # Paramedic First Responder Terminal
│   │   ├── login/                           # Multi-Role Authentication
│   │   ├── signup/                          # Clean-Slate Patient & Doctor Registration
│   │   └── api/ai/                          # Gemini AI Edge API Endpoints
│   ├── components/                          # Modular Component Library
│   │   ├── common/                          # Navbar (Role-aware), Footer, Toast, Modals
│   │   ├── doctor/                          # CopilotSidebar, PatientChart, PrescriptionBuilder
│   │   ├── patient/                         # PassportCard, DoseSchedule, BiomarkerChart, FamilyTree
│   │   └── emergency/                       # EmergencySummaryCard, OfflineBadge
│   ├── context/
│   │   └── AppContext.tsx                   # Central State, RBAC, Data Operations, Audit Service
│   ├── lib/
│   │   ├── ai-service.ts                    # AI SOAP Scribe, Document OCR, Drug Interaction Logic
│   │   ├── audit-service.ts                 # Cryptographic Audit Log Generator
│   │   ├── mock-data.ts                     # Reference Clinical Datasets & Demo Profiles
│   │   └── utils.ts                         # Class merging and formatting utilities
│   └── types/
│       └── index.ts                         # TypeScript Interfaces & FHIR Data Contracts
├── public/                                  # Static Assets & Icons
├── package.json                             # Dependencies & Scripts
├── tsconfig.json                            # TypeScript Configuration
└── README.md                                # Project Documentation
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: `v18.17.0` or later
- **npm**, **yarn**, or **pnpm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/SwasthyaSewa.git
   cd SwasthyaSewa
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   # Optional: Google Gemini API Key for live AI generation
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open **[http://localhost:3000](http://localhost:3000)** in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🔐 Default Demo Accounts

You can test the platform instantly using the built-in demo profiles on [/login](http://localhost:3000/login):

| Role | Name | Identifier | Access Level |
| :--- | :--- | :--- | :--- |
| **Patient** | Sawan Pandit | `HP-2026-984210` | Full Patient Passport, Timeline, Meds, Labs |
| **Doctor** | Dr. Ananya Sharma | `MD-98214-DEL` | Clinical Station, Scribe, Prescribing, QR Scan |
| **Admin** | Chief Medical Officer | `admin@medisphere.hospital.org` | All 3 Portals (Admin + Doctor + Patient) |

> 💡 **New User Clean Slate**: When registering via [/signup](http://localhost:3000/signup), the application creates a fresh profile with 0 mock history so you can populate your own medical data from scratch.

---

## 🔒 Security, Privacy & FHIR Compliance

- **Role-Based Access Control (RBAC)**: Strict route guards prevent patients from accessing doctor stations and non-admins from entering governance consoles.
- **Cryptographic Offline QR**: Signed with SHA-256 hashes to guarantee data integrity during emergency disconnections.
- **Immutable Audit Logging**: Every view, export, or scan of a health record generates a non-repudiable audit event.
- **HL7 FHIR R4 Alignment**: Core schemas map to standard FHIR resources (`Patient`, `MedicationRequest`, `Observation`, `Condition`, `Consent`, `AuditEvent`).

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ for accessible, safe, and intelligent global healthcare.</sub>
</div>
# MediSphere
