#  Dashboard
   Modern admin dashboard for repair store operations — built with React, Tailwind CSS, React Router, and Recharts.

## Features
- Responsive layout (desktop sidebar + mobile drawer)
- Dark theme with glassmorphism cards
- Dynamic page titles in Topbar
- Call trends chart, call logs, appointments, settings pages
- Clean navigation with active states

## Tech Stack
- React 18
- React Router v6
- Tailwind CSS + DaisyUI (optional drawer)
- Recharts (for charts)
- Heroicons (icons)

## Prerequisites
- Node.js ≥ 18
- npm

## How to Run Locally
1. **Clone the repository**
   git clone <your-repo-url>
   cd <project-folder>
   npm install
   npm run dev

   src/
├── components/       # reusable UI pieces (Topbar, Sidebar,     StatCard, etc.)
├── pages/            # page components (Dashboard,           CallLogs,Appointments, Settings)
├── layouts/          # AppLayout.jsx (main layout with sidebar + outlet)
├── assets/
└── main.jsx    
