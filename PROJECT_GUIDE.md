# Project Guide — Clinical Horizon

A developer-oriented walkthrough of the codebase architecture, design system, and extension patterns.

---

## 1. Architecture Overview

```
Browser
  └── React 19 (SPA via Vite)
        ├── React Router 7   — client-side routing
        ├── AuthContext      — Firebase Auth + Firestore user profile
        ├── DashboardLayout  — persistent sidebar + header shell
        └── Lazy-loaded page components (35+ routes)
              └── Firebase Firestore   — real-time data
```

All routes are **code-split** via `React.lazy()`. The initial bundle (`vendor-react`) is only ~225 kB. Firebase (~349 kB) and Chart.js (~180 kB) load separately.

---

## 2. Authentication Flow

```
User opens app
  ↓
onAuthStateChanged fires (AuthContext.jsx)
  ├── master_admin_session in localStorage? → set superadmin user immediately
  ├── Firebase user exists?
  │     ├── Firestore doc exists? → merge Firebase + Firestore profile into state
  │     └── No doc? → create basic profile (role: 'user') and set state
  └── No user → setUser(null), redirect to /login via ProtectedRoute
```

### Roles

| Value | Display | Access scope |
|---|---|---|
| `user` | Patient / Public user | Dashboard, Nearby, Notifications, Settings, Help |
| `hospital_admin` | Facility Admin | + Clinical, Bed, Asset, Staff pages |
| `admin` | System Admin | + Audit Logs, Approvals, API Docs, System Admin |
| `superadmin` | Superadmin | All routes |

> **⚠️ Dev bypass:** The master admin (`admin@bedmgmt.com / MasterAdmin2026!`) skips Firebase and stores a session in `localStorage`. Remove it before going to production.

---

## 3. Design System

### Color Tokens (Material 3)

Defined in `src/index.css` as CSS custom properties, mapped to Tailwind via `tailwind.config.js`.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--primary` | `#004983` | `#004983` | Brand blue, buttons, links |
| `--tertiary` | `#006874` | `#006874` | Accent teal, secondary actions |
| `--error` | `#ba1a1a` | `#ba1a1a` | Alerts, destructive actions |
| `--surface` | `#f8f9fa` | `#000000` | Page background |
| `--surface-container-*` | Various grays | Near-black | Cards, panels |

### Typography

| Class | Font | Weight | Use |
|---|---|---|---|
| `font-headline` / `font-manrope` | Manrope | 800 | Headings |
| `font-body` / `font-inter` | Inter | 400–700 | Body text |

### Utility Classes (defined in `@layer components`)

| Class | Description |
|---|---|
| `.horizon-card` | Standard card surface |
| `.horizon-card-interactive` | Card with hover lift + click scale |
| `.glass-surface` | Frosted-glass panel |
| `.btn-neon-flow` | Animated gradient button on hover |
| `.horizon-gradient` | Linear gradient from primary → dark blue |
| `.text-gradient` | Clipped gradient text |
| `.neon-border` | Gradient bottom border |
| `.animate-neon-pulse` | Pulsing box-shadow animation |

### Dark Mode

Toggle via `localStorage.setItem('theme', 'dark')` and adding `class="dark"` to `<html>`. Handled in `DashboardLayout.jsx`.

---

## 4. Adding a New Page

1. Create `src/pages/MyPage.jsx`:

```jsx
import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const MyPage = () => (
  <DashboardLayout>
    <div className="max-w-7xl mx-auto space-y-8">
      <h1 className="text-4xl font-headline font-black text-primary tracking-tighter">
        My Page
      </h1>
      {/* content */}
    </div>
  </DashboardLayout>
);

export default MyPage;
```

2. Add a lazy import in `src/App.jsx`:

```js
const MyPage = lazy(() => import('./pages/MyPage'));
```

3. Add a `<Route>` inside `<Routes>`:

```jsx
<Route
  path="/my-page"
  element={
    <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
      <MyPage />
    </ProtectedRoute>
  }
/>
```

4. Add a sidebar entry in `DashboardLayout.jsx` → `getNavCategories()`:

```js
{ label: 'My Page', icon: 'your_icon', href: '/my-page', roles: ['hospital_admin', 'admin', 'superadmin'] },
```

---

## 5. Firebase Firestore Structure

```
/users/{uid}
  uid: string
  email: string
  name: string
  role: 'user' | 'hospital_admin' | 'admin' | 'superadmin'
  organization: string
  hospitalId: string
  emailVerified: boolean
  createdAt: ISO string
```

Additional collections can be added freely. Always write **Firestore Security Rules** before reading/writing new collections.

---

## 6. Key Files Reference

| File | Purpose |
|---|---|
| `src/App.jsx` | Route definitions, lazy imports, `ProtectedRoute` |
| `src/context/AuthContext.jsx` | Firebase auth state, login, register, logout |
| `src/firebase.js` | `auth` and `db` exports from Firebase SDK |
| `src/components/DashboardLayout.jsx` | Sidebar nav, header, dark mode toggle |
| `src/index.css` | CSS custom properties, Tailwind layers, animations |
| `tailwind.config.js` | Token → Tailwind class mapping |
| `vite.config.js` | Code splitting, build options |
| `firebase.json` | Hosting config (SPA rewrites to `index.html`) |

---

## 7. Environment Variables

Copy `.env.example` → `.env` and fill in your Firebase project values.  
All values prefixed with `VITE_` are inlined at build time and visible in the bundle — see [SECURITY.md](SECURITY.md) for hardening steps.

---

## 8. Scripts

```bash
npm run dev        # Dev server on :5173 with HMR
npm run build      # Production bundle → dist/
npm run preview    # Serve dist/ locally
npm run lint       # ESLint (zero warnings policy)
```

---

## 9. Deployment

### Firebase Hosting (Recommended)

```bash
npm run build
npx firebase deploy --only hosting
```

`firebase.json` is already configured with SPA rewrites so all paths return `index.html`.

### Any Static Host (Netlify, Vercel, etc.)

Set the build command to `npm run build` and the publish directory to `dist/`.  
Configure a catch-all redirect: `/* → /index.html` (200).

---

## 10. Common Issues

| Issue | Fix |
|---|---|
| Blank page after deploy | Ensure `base: '/'` in `vite.config.js` and SPA rewrite is configured |
| Firebase auth errors | Check `.env` values and Firebase project's authorized domains |
| Dark mode flash on load | `DashboardLayout` reads `localStorage` on mount — ensure it runs client-side only |
| Google Sign-In popup blocked | Enable `bed-mgmt.web.app` (or your domain) in Firebase Console → Auth → Authorized Domains |
| Chart.js missing scale error | Ensure all required scales/elements are registered via `ChartJS.register(...)` |

---

*Built with ❤️ for better healthcare infrastructure by [Shaurya Tiwari](https://github.com/dr5t)*
