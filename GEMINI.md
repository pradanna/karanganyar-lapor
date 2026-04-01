# LaporKra! Technical Documentation

This project is a Smart City Complaint Management System built with React and Tailwind CSS. It serves as a high-fidelity mockup for government institutions.

## Technical Context for AI Code Assistant

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (Mobile First)
- **Icons:** Lucide React
- **Routing:** React Router DOM v6
- **Architecture:** Components-based UI with centralized data mockups.
- **Database Status:** No Database (Frontend Only). All data is sourced from `src/data/`.

## Folder Structure

- `src/components/`: Reusable UI elements (Sidebar, Navbar, Card, Modal).
- `src/data/`: Centralized JS files for mockup data and constants.
- `src/pages/Admin/`: Management, Analytics, and PDF Reporting views.
- `src/pages/OPD/`: Task list, Work progress, and Performance scoring (Rapor).
- `src/pages/User/`: Landing page and simple Login redirect logic.

## Routing Logic

- `/`: Login Page
- `/admin/*`: Admin Dashboard (Includes Sidebar)
- `/opd/*`: OPD Dashboard (Includes OPDSidebar)

## Data Schema & State Management

- **Master Tickets (MST):** Reports are grouped by AI into a single Master Ticket.
- **Status Types:** `Pending`, `Process`, `Done`.
- **Filtering:** Dashboard statistics act as state-based filters (`activeFilter` state).
- **Conditional UI:** Buttons and badges change color and text based on the `task.status`.

## Business Logic (For AI Reference)

- WhatsApp API limit: 40 sessions/day.
- AI Model: GPT-4o mini (context window limited to 2000 tokens per report).
- Goal: Minimize response time (SLA) and maximize citizen satisfaction scores.

## Development Guidelines

- Use Tailwind for all styling (avoid custom CSS files).
- Keep components modular in `src/components/`.
- Prioritize scannability and "Government-Professional" aesthetic (Slate and Emerald color palettes).

- **Communication Policy:** - WhatsApp: Use Deep Link (wa.me) for direct redirection with pre-filled text.
  - Social Media (IG/FB/Web): Use Manual Logging (form input) to track Response Time and Message Content for KPI scoring.

  ## AI Workflow Documentation (LaporKra!)

### 1. Inbox Processing

- Every message starts with `aiStatus: "Pending"`.
- Cronjob/Triggers will update it to `"Processed"` after GPT-4o mini analysis.
- AI Extracts: Category (Complaint/Inquiry/Spam), Location, and Title.

### 2. Ticket Promotion (Disposisi)

- Admin converts "Processed" Inbox items into "Master Tasks".
- UI must allow Admin to edit AI-generated titles and pick coordinates on a map.
- One Inbox message can link to multiple Ticket IDs (for multi-location reports).

### 3. Analytics & Cronjob

- System-wide trends are updated via daily Cronjob.
- Data is stored in `ai_analytics_reports` to avoid redundant API calls.
- Key Metrics: Average Response Time (KPI), Hotspot Map, and Topic Clustering.
