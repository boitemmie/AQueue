# AQueue

### Appointments made simpler. Waiting made clearer.

AQueue is a web-based hospital appointment and queue management system designed to help patients manage appointments and follow their place in the queue.

The main idea behind AQueue is a **rule-based adaptive queue** that responds to changes such as late arrivals, no-shows, long consultations, walk-ins and doctor unavailability.

The project is being developed as an undergraduate Computer Science project.

> **Current stage:** Frontend development. The application currently uses mock data. Backend services, authentication, database integration and the adaptive queue engine have not yet been implemented.

---

## Project Overview

Patients often spend a long time waiting at hospitals without knowing when they will be attended to.

A fixed queue cannot easily respond when:

- A patient arrives late.
- A patient does not show up.
- A consultation takes longer than expected.
- A walk-in patient is registered.
- A doctor becomes unavailable.

AQueue aims to address this by applying predefined rules to queue changes, adjusting the order where necessary and recalculating waiting-time estimates.

The system will not use AI or machine learning. Queue decisions will be based on written rules and authorised staff actions.

---

## Features

### Currently implemented

- Responsive landing page.
- Navigation bar with mobile menu.
- Hero section.
- How It Works section.
- Features section.
- Call-to-action section.
- Footer.
- Patient login screen (UI only).
- Patient registration screen with password matching validation.
- Patient dashboard using mock data.
- Basic form accessibility and keyboard focus styling.
- Client-side routing with React Router.

### Planned features

- Connect registration and login to backend.
- Appointment booking, cancellation and rescheduling.
- Patient check-in.
- Patient queue monitoring.
- Receptionist dashboard.
- Doctor dashboard.
- Administrator dashboard.
- Rule-based adaptive queue engine.
- Manual queue adjustments with audit logs.
- Waiting-time estimates.
- Queue activity history.
- Queue simulation and evaluation.

---

## Technology Stack

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| React        | Frontend development              |
| Vite         | Development server and build tool |
| Tailwind CSS | Styling                           |
| React Router | Client-side routing               |
| JavaScript   | Application logic                 |
| Git          | Version control                   |
| GitHub       | Source code hosting               |
| Vercel       | Frontend deployment               |

### Planned backend technologies

| Technology       | Purpose           |
| ---------------- | ----------------- |
| Node.js          | Backend runtime   |
| Express.js       | Backend framework |
| PostgreSQL       | Database          |
| bcrypt or argon2 | Password hashing  |

---

## Project Structure

The current frontend is organised into reusable components and page-specific files.

```text
hospital-queue-system/
│
├── public/
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Features.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   │
│   │   └── patient/
│   │       ├── LoginPage.jsx
│   │       ├── RegisterPage.jsx
│   │       └── Dashboard.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.js
```

_The structure will expand as development continues._

---

## Brand Identity

AQueue uses a simple colour palette to maintain consistency across its pages and dashboards.

| Colour     | Tailwind Class | Hex Code  | Usage                                    |
| ---------- | -------------- | --------- | ---------------------------------------- |
| Teal       | `teal-700`     | `#0F766E` | Buttons, links and active elements       |
| Dark Teal  | `teal-800`     | `#115E59` | Hover states and call-to-action sections |
| Light Teal | `teal-50`      | `#F0FDFA` | Soft backgrounds                         |
| Dark Slate | `slate-900`    | `#0F172A` | Headings and footer                      |
| Slate      | `slate-600`    | `#475569` | Body text                                |
| Slate      | `slate-500`    | `#64748B` | Supporting text                          |
| Off-white  | `slate-50`     | `#F8FAFC` | Page backgrounds                         |
| White      | `white`        | `#FFFFFF` | Cards and navigation                     |

The interface is designed to be clean, accessible and responsive across mobile, tablet and desktop screens.

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git  https://github.com/boitemmie/AQueue.git
```

Navigate into the project directory:

```bash
cd hospital-queue-system
```

Install dependencies:

```bash
npm install
```

If you are using Windows PowerShell and encounter the `npm.ps1` execution policy issue, use:

```bash
npm.cmd install
```

### Run the development server

```bash
npm run dev
```

On Windows PowerShell, you can also use:

```bash
npm.cmd run dev
```

Vite will provide a local address, usually:

```text
http://localhost:5173
```

### Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

AQueue's frontend is deployed using Vercel.

### Deploy through GitHub

1. Push the latest project changes to GitHub.
2. Sign in to Vercel.
3. Select **Add New Project**.
4. Import the AQueue GitHub repository.
5. Select Vite as the framework if it is not detected automatically.
6. Confirm the build settings:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Install Command  | `npm install`   |

7. Click **Deploy**.

Once connected, Vercel can automatically deploy new changes pushed to the production branch.

### React Router configuration

AQueue uses React Router for navigation. To support direct access to routes such as `/patient/login` and `/patient/dashboard`, add a `vercel.json` file to the project root:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This allows Vercel to serve the React application when a user opens a route directly.

---

## Development Roadmap

| Stage | Description                                       | Status      |
| ----- | ------------------------------------------------- | ----------- |
| 1     | Landing page and patient interface                | In progress |
| 2     | Data model, appointment statuses and queue engine | Not started |
| 3     | Backend, authentication and role management       | Not started |
| 4     | Patient dashboard connected to live data          | Not started |
| 5     | Receptionist and doctor dashboards                | Not started |
| 6     | Administrator dashboard and settings              | Not started |
| 7     | Queue simulator and evaluation                    | Not started |
| 8     | Testing and project documentation                 | Not started |

---

## The Adaptive Queue

The main technical contribution of AQueue will be its rule-based queue engine.

It will respond to five events:

1. Late arrival.
2. No-show.
3. Consultation overrun.
4. Walk-in registration.
5. Doctor unavailability.

The engine will apply predefined rules, adjust queue order where necessary and recalculate waiting-time estimates.

Clinical priority will only be assigned by authorised staff. The system will not diagnose patients or identify emergencies.

The queue engine will eventually be implemented as a separate backend module so it can be tested independently of the user interface and database.

---

## Project Scope

AQueue is an academic project intended to demonstrate the design and implementation of an adaptive hospital appointment and queue management system.

The project will use simulated patient records. It is not intended for real hospital deployment.

The evaluation will compare a fixed queue with the adaptive queue using simulated hospital scenarios and measurable outcomes, including:

- Average waiting time.
- Longest waiting time.
- Doctor idle time.
- Appointment delay.
- Waiting-time estimate accuracy.
- Patient push-back.

---

## Project Status

Development is ongoing.

The current focus is completing the frontend interface before moving into the data model, queue engine and backend implementation.
