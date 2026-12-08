# CivicConnect — Citizen Problem Reporting Platform

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, responsive smart-city civic issue reporting and municipal accountability web platform built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, and **React Router v7**.

---

## 📑 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features & Pages](#-key-features--pages)
- [Architecture & Directory Structure](#-architecture--directory-structure)
- [Issue Lifecycle & Municipal Triage Workflow](#-issue-lifecycle--municipal-triage-workflow)
- [Department Routing Matrix](#-department-routing-matrix)
- [Data Models & Schema Reference](#-data-models--schema-reference)
- [Demo Credentials & Testing](#-demo-credentials--testing)
- [State Persistence & LocalStorage](#-state-persistence--localstorage)
- [Technology Stack](#-technology-stack)
- [Getting Started & Running Locally](#-getting-started--running-locally)
- [Available Scripts](#-available-scripts)
- [Environment Configuration](#-environment-configuration)
- [Deployment Guide](#-deployment-guide)
- [Roadmap & Backend Extensibility](#-roadmap--backend-extensibility)
- [Troubleshooting & FAQ](#-troubleshooting--faq)
- [Contributing & License](#-contributing--license)

---

## 🏛️ Project Overview
**CivicConnect** bridges the gap between urban citizens and municipal authorities. It empowers residents to document, geotag, and report everyday civic problems—such as potholes, waste pileups, water leaks, dark streetlights, and drainage issues—while holding municipal departments accountable through transparent public timelines.

Every complaint filed receives an automated trackable ticket ID, gets mapped to the responsible city department and ward duty inspector, and provides residents with live progress tracking from inspection to remediation closure.

---

## 🚀 Key Features & Pages

### 1. 🏠 Page 1: Homepage (`/`)
* **Responsive Smart-City Navbar**: CivicConnect emblem, direct navigation links, active badges, live ward ticker, mobile drawer, and quick demo user profile.
* **Hero Section**:
  * Headline: *"Your Voice. Your City. Your Impact."*
  * Call-to-actions: **Report a Problem** and **Explore Issues**.
  * Custom 3D Isometric smart-city illustration with interactive status overlays.
* **Live Statistics Section**:
  * Total Issues Reported (14,892)
  * Issues Resolved (11,624)
  * Issues In Progress (2,418)
  * Active Citizens (38,750)
* **Civic Problem Categories**: Cards with live report counters and average resolution targets for:
  * Roads & Potholes
  * Garbage & Waste
  * Water Supply
  * Streetlights
  * Drainage & Sewage
  * Public Infrastructure
* **Live Recent Issues Feed**: Problem cards with photos, location, category badges, and upvoting.
* **How It Works**: 4-step workflow (*Report an Issue* ➔ *Authorities Review It* ➔ *Track Progress* ➔ *Get the Problem Resolved*).
* **Smart Municipal Footer**: 24/7 emergency civic helplines (`112`, `1916`, `1912`), ward alert newsletter, and municipal links.

### 2. 📝 Page 2: Report a Problem (`/report`)
* **Form Validation**: Checks problem title (min length), category selection, detailed description, location, and photo proof.
* **Interactive Geotagging & Map Selector**:
  * Click anywhere on the smart-city grid to drop a GPS pin.
  * *Use My Current GPS* simulator for one-click location resolution.
  * Popular landmark presets (Central Railway Station, City Hospital, Metro Station, Public Park).
* **Photo Proof Upload**:
  * File picker with instant image preview.
  * Curated sample photos (pothole, garbage, water leak, etc.) for rapid testing.
* **Severity Selector**: Low, Medium, High, Urgent.
* **Citizen Privacy**: Toggle for anonymous reporting.
* **Success Modal / State**: Generates an official complaint ticket (e.g., `CC-2026-8941`) and provides instant links to track it on the dashboard or explore issues.

### 3. 🔍 Page 3: Explore Issues (`/issues`)
* **Search Engine**: Real-time filtering by problem title, ticket ID, or neighborhood address.
* **Category Filters**: Filter across all 6 civic categories with counts.
* **Status Filters**: All, In Progress, Pending, and Resolved.
* **Sort Controls**: Newest First, Most Upvoted, Oldest First.
* **Dual View Modes**: Switch seamlessly between responsive Grid Cards and dense List View.
* **Interactive Upvoting**: Upvote neighborhood issues to prioritize municipal response.
* **Full Details Inspection**: View complete complaint information and resolution timelines.

### 4. 📊 Page 4: Citizen Dashboard (`/dashboard`)
* **Citizen Profile Overview**: Displays verified resident status, ward jurisdiction, and avatar.
* **Metric Counter Cards**:
  * Total Complaints
  * Pending Triage
  * In Progress
  * Resolved
* **Interactive Complaints Table**:
  * Complaint ID
  * Issue Title & Location
  * Category Badge
  * Submission Date
  * Status Badge
  * *View Details* action trigger.
* **Live Status Timeline Modal**:
  * Step-by-step milestone progression (*Registered* ➔ *Municipal Triage* ➔ *Site Inspection* ➔ *Remediation & Closure*).
  * Assigned department and duty officer.
  * Citizen 5-star resolution satisfaction rating.

### 5. 🔐 Page 5: Login & Registration (`/login`)
* **Interactive Switcher**: Toggle seamlessly between *Sign In* and *Create Citizen Account*.
* **Form Validation**: Validates full name, email format, password length, and password confirmation matching.
* **Show/Hide Password**: Convenient eye toggle for password visibility.
* **One-Click Demo Accounts**: Instant sign-in buttons for **Demo Citizen** (`Jane Doe`) and **Demo Inspector** (`Inspector Rajesh`).

---

## 📁 Architecture & Directory Structure

civicconnect/
├── public/                 # Static assets & favicon
├── src/
│   ├── frontend/           # Client-side UI & presentation layer
│   │   ├── assets/         # Images, vector illustrations & branding
│   │   ├── components/     # UI components (common, home, layout, report)
│   │   │   ├── common/     # Modals, status badges, issue cards
│   │   │   ├── home/       # Hero, stats, category cards, feed
│   │   │   ├── layout/     # Smart navbar & municipal footer
│   │   │   └── report/     # Interactive GPS pin map picker
│   │   ├── context/        # CivicContext (React Context state provider)
│   │   ├── pages/          # Route views (Home, Report, Issues, Dashboard, Auth, 404)
│   │   ├── App.css         # Component-level styling
│   │   ├── App.tsx         # Main frontend router & layout
│   │   └── index.ts        # Frontend module export barrel
│   ├── backend/            # Backend services, controllers & data access layer
│   │   ├── controllers/    # API endpoint controllers (IssueController)
│   │   ├── services/       # Business logic (IssueService, AuthService, StatsService)
│   │   ├── data/           # Seed datasets (mockData, samplePhotos)
│   │   ├── types/          # Core entity schemas & data contracts (Issue, User, etc.)
│   │   └── index.ts        # Central backend module export barrel
│   ├── App.tsx             # Root App re-export pointing to frontend
│   ├── index.css           # Global Tailwind CSS imports & theme rules
│   └── main.tsx            # Vite client bootstrap entry point
├── .env.example            # Environment variables template
├── index.html              # HTML shell & font definitions
├── package.json            # Dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration
```

---

## 🔄 Issue Lifecycle & Municipal Triage Workflow

```mermaid
graph TD
    A[Citizen Reports Issue] -->|Geotag + Photo + Priority| B(Complaint Registered: Ticket CC-2026-XXXX)
    B --> C{Automated Department Routing}
    C -->|Roads| D1[Roads & Highway Maintenance]
    C -->|Waste| D2[Solid Waste Management Cell]
    C -->|Water| D3[City Water Works & Jal Board]
    C -->|Streetlights| D4[Electrical & Smart Lighting]
    C -->|Drainage| D5[Storm Water Drainage]
    C -->|Infra| D6[Urban Infrastructure]
    D1 & D2 & D3 & D4 & D5 & D6 --> E[Ward Officer Site Inspection]
    E --> F[Remediation Crew Dispatched]
    F --> G[Issue Resolved & Work Photo Uploaded]
    G --> H[Citizen Rating & Case Closed]
```

1. **Complaint Registered**: Resident submits problem with verified GPS coordinates, image proof, and severity.
2. **Automated Municipal Triage**: System categorizes the problem and assigns it to the relevant department based on issue category.
3. **Ward Officer Site Inspection**: A designated field inspector reviews the site and schedules repair crews.
4. **Remediation & Closure**: Work is executed on-site, status flips to `Resolved`, and the reporting citizen can submit a satisfaction review.

---

## 🏛️ Department Routing Matrix

| Category | Responsible Department | Typical SLA | Assigned Duty Role |
| :--- | :--- | :--- | :--- |
| **Roads & Potholes** | Roads & Highway Maintenance Division | 48 - 72 hours | Ward Duty Inspector |
| **Garbage & Waste** | Solid Waste Management Cell | 24 hours | Sanitation Supervisor |
| **Water Supply** | City Water Works & Jal Board | 24 - 48 hours | Distribution Engineer |
| **Streetlights** | Electrical & Smart Lighting Directorate | 48 hours | Lighting Linesman |
| **Drainage & Sewage** | Storm Water Drainage & Flood Control | 24 - 48 hours | Drainage Inspector |
| **Public Infrastructure** | Urban Infrastructure & Pedestrian Safety | 3 - 5 days | Safety Officer |

---

## 📋 Data Models & Schema Reference

### `Issue` Interface
```typescript
export interface Issue {
  id: string;                     // e.g. "CC-2026-8941"
  title: string;                  // Short summary
  category: IssueCategory;        // 'roads' | 'waste' | 'water' | 'streetlights' | 'drainage' | 'infrastructure'
  description: string;            // Full explanation
  location: string;               // Address / neighborhood string
  landmark?: string;              // Optional landmark
  coordinates?: { lat: number; lng: number };
  imageUrl: string;               // Photo proof URL
  status: IssueStatus;            // 'pending' | 'in-progress' | 'resolved'
  priority: IssuePriority;        // 'low' | 'medium' | 'high' | 'urgent'
  createdAt: string;              // ISO string
  updatedAt: string;              // ISO string
  upvotes: number;                // Count of community upvotes
  hasUpvoted?: boolean;           // Active session upvoted indicator
  reportedBy: {
    name: string;
    avatar?: string;
    isAnonymous: boolean;
  };
  assignedDepartment?: string;
  assignedOfficer?: string;
  estimatedResolution?: string;
  timeline: TimelineEvent[];
}
```

---

## 👥 Demo Credentials & Testing

CivicConnect includes instant one-click login buttons on the **`/login`** page for hassle-free demonstration:

| Role | Name | Email | Password | Pre-loaded Data |
| :--- | :--- | :--- | :--- | :--- |
| **Citizen** | Jane Doe | `jane.doe@example.com` | *(Any 6+ chars)* | Ward 14 resident, multiple submitted tickets |
| **Municipal Inspector** | Inspector Rajesh | `rajesh.kumar@city.gov` | *(Any 6+ chars)* | Municipal official role |

> 💡 **Tip**: You can also register any new custom citizen account through the *Create Account* tab.

---

## 💾 State Persistence & LocalStorage

The application state is managed via React Context (`CivicContext`) and automatically synchronizes with browser `localStorage`:

- **Issues Storage Key**: `civicconnect_issues_v1`
  - Stores all default issues plus newly filed citizen reports.
  - New reports immediately appear on the Homepage feed, Explore grid, and Citizen Dashboard.
- **User Storage Key**: `civicconnect_user_v1`
  - Stores the currently logged-in citizen session.
- **Resetting Data**: If you wish to restore initial mock data, clear your browser localStorage or call `resetDemoData()` in `CivicContext`.

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [React 19](https://react.dev/) | Latest React version with optimized hooks & concurrency |
| **Language** | [TypeScript 6](https://www.typescriptlang.org/) | Strict type-safety across all components and models |
| **Bundler & Tooling** | [Vite 8](https://vite.dev/) | Lightning-fast HMR and bundle compilation |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern CSS engine with `@tailwindcss/vite` |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent, clean iconography |
| **Routing** | [React Router v7](https://reactrouter.com/) | Declarative client-side routing and location hooks |
| **Linter** | [Oxlint](https://oxc.rs/) | Fast JavaScript/TypeScript linter |

---

## 💻 Getting Started & Running Locally

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or pnpm / yarn)

### Step-by-Step Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/civicconnect.git
   cd civicconnect
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Copy environment configuration**:
   ```bash
   cp .env.example .env
   ```

4. **Launch development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with Hot Module Replacement |
| `npm run build` | Runs TypeScript compilation (`tsc -b`) and bundles for production (`vite build`) |
| `npm run preview` | Locally serves the production `dist/` build for testing |
| `npm run lint` | Runs `oxlint` to quickly identify any code style or syntax issues |

---

## ⚙️ Environment Configuration

Refer to [`.env.example`](file:///.env.example) for available environment variables:

```bash
# Application Information
VITE_APP_NAME="CivicConnect"
VITE_APP_VERSION="1.0.0"
VITE_APP_MUNICIPALITY="Metro Smart City Municipal Corporation"
VITE_DEFAULT_WARD="Ward 14 - Metro Central"

# Production API Endpoints (optional)
# VITE_MAPBOX_ACCESS_TOKEN=""
# VITE_BACKEND_API_URL="http://localhost:4000/api/v1"
```

---

## 🚢 Deployment Guide

### Deploying to Vercel
1. Push your repository to GitHub / GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set Framework Preset to **Vite**.
4. Deploy! Vercel handles `npm run build` and single-page application routing automatically.

### Deploying to Netlify
Create a `netlify.toml` file in the root with:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Static Docker Container (Nginx)
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 🔮 Roadmap & Backend Extensibility

- [ ] **Real GIS Integration**: Plug in Leaflet / OpenStreetMap or Mapbox GL for interactive polygon ward boundaries.
- [ ] **AI Image Triage**: Automated Computer Vision model to verify pothole dimensions and trash volume from user photos.
- [ ] **SMS / WhatsApp Gateway**: Integration with Twilio or WhatsApp Business API for instant ticket resolution alerts.
- [ ] **Municipal Inspector Mobile Portal**: Dedicated camera scanner and offline sync mode for field crews.
- [ ] **Open Civic Data API**: Public REST API for civic researchers, urban planners, and journalists.

---

## ❓ Troubleshooting & FAQ

<details>
<summary><strong>Q: Newly reported issues disappear after clearing browser data?</strong></summary>
CivicConnect currently uses browser <code>localStorage</code> for state persistence. When browsing data is cleared, it falls back to initial seed data. To retain permanent records, connect the context to an external database (e.g. Supabase, PostgreSQL, or Firebase).
</details>

<details>
<summary><strong>Q: Port 5173 is already in use?</strong></summary>
Vite will automatically attempt the next open port (e.g. <code>5174</code>). You can also specify a custom port in <code>vite.config.ts</code> or run <code>npm run dev -- --port 3000</code>.
</details>

<details>
<summary><strong>Q: How do I test the full resolution workflow?</strong></summary>
Submit an issue via <code>/report</code>, open the complaint modal from <code>/dashboard</code>, and inspect the chronological timeline. You can also upvote any issue on <code>/issues</code> to simulate community prioritization.
</details>

---

## 📄 License & Contributing

This project is licensed under the **MIT License**. Contributions, issues, and feature requests are welcome!

Made with ❤️ for more accountable, livable, and connected smart cities.

# civic
# civic
