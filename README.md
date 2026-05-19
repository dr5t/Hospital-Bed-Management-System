<div align="center">

# 🏥 Clinical Horizon
### Hospital Bed Management System

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

A modern, real-time hospital bed management platform that gives healthcare networks a unified command center for bed availability, patient flow, admissions, discharges, and staff coordination.

[Live Demo](https://bed-mgmt.web.app) · [Report Bug](https://github.com/dr5t/bedmgmt/issues) · [Request Feature](https://github.com/dr5t/bedmgmt/issues)

</div>

---

## ✨ Features

| Module | Description |
|---|---|
| 🛏️ **Bed Management** | Real-time ward inventory with occupancy heatmaps |
| 👤 **Patient Registry** | Full patient lifecycle from intake to discharge |
| 📋 **Admissions** | Structured intake with bed assignment and approval flows |
| 🔄 **Discharge Flow** | 4-step discharge checklist with logistics & sign-off |
| 🔔 **Notifications** | Priority-based alert center with emergency broadcast |
| 📊 **Analytics** | Admissions history, flow dynamics, department charts |
| 🏢 **Hospital Network** | Multi-facility map with live inter-hospital transfers |
| 👥 **Staff Roster** | Workforce scheduling and credential management |
| 🔧 **Maintenance Queue** | Bed maintenance tracking and status updates |
| 🔐 **Role-based Access** | User / Hospital Admin / Admin / Superadmin tiers |
| 🌗 **Dark Mode** | Full light/dark theme with persisted preference |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |

---

## 🏗️ Tech Stack

- **Frontend:** React 19, React Router 7, Framer Motion
- **Styling:** Tailwind CSS 3 + custom CSS design tokens (Material 3 color system)
- **Charts:** Chart.js + react-chartjs-2
- **Backend / Auth:** Firebase Authentication + Firestore
- **Build tool:** Vite 8
- **Deployment:** Firebase Hosting

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- A Firebase project with Authentication and Firestore enabled

### 1. Clone the repository

```bash
git clone https://github.com/dr5t/bedmgmt.git
cd bedmgmt
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your Firebase project credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 4. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 👤 User Roles

| Role | Access |
|---|---|
| `user` | Dashboard, Patient Locator, Notifications, Help, Settings |
| `hospital_admin` | All user routes + clinical, bed, asset management |
| `admin` | All hospital_admin routes + System Admin, Audit Logs, Approvals, API Docs |
| `superadmin` | Full access to all routes and actions |

---

## 📁 Project Structure

```
bedmgmt/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx  # Sidebar + header shell
│   │   └── SkeletonLoader.jsx
│   ├── context/
│   │   └── AuthContext.jsx      # Firebase auth state + login/register logic
│   ├── pages/               # One component per route (35+ pages)
│   ├── services/            # Firebase service helpers
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Shared utilities
│   ├── styles/              # Extra CSS modules
│   ├── firebase.js          # Firebase app initialization
│   ├── App.jsx              # Router + lazy-loaded routes
│   ├── index.css            # Global design tokens + Tailwind layers
│   └── main.jsx             # Entry point
├── .env.example             # Environment variable template
├── .gitignore
├── firebase.json            # Firebase Hosting config
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🔧 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint on the entire codebase |

---

## 🚢 Deployment

### Firebase Hosting

```bash
npm run build
npx firebase deploy --only hosting
```

Or use the Firebase CLI:

```bash
npx firebase login
npx firebase init hosting
npm run build
npx firebase deploy
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

Please read [SECURITY.md](SECURITY.md) before submitting any security-related issues.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

## 👨‍💻 Author

**Shaurya Tiwari** — [@dr5t](https://github.com/dr5t)

---

<div align="center">
Made with ❤️ for better healthcare infrastructure
</div>
