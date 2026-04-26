import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/Login'));
const RegisterPage = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const BedManagement = lazy(() => import('./pages/BedManagement'));
const PatientManagement = lazy(() => import('./pages/PatientManagement'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Approvals = lazy(() => import('./pages/Approvals'));
const SystemAdmin = lazy(() => import('./pages/SystemAdmin'));
const BedGridView = lazy(() => import('./pages/BedGridView'));
const HospitalOverview = lazy(() => import('./pages/HospitalOverview'));
const UserDashboardView = lazy(() => import('./pages/UserDashboardView'));
const MaintenanceQueue = lazy(() => import('./pages/MaintenanceQueue'));
const DischargeFlow = lazy(() => import('./pages/DischargeFlow'));
const AuditLogs = lazy(() => import('./pages/AuditLogs'));
const NotificationCenter = lazy(() => import('./pages/NotificationCenter'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const StaffRoster = lazy(() => import('./pages/StaffRoster'));
const AccountSettings = lazy(() => import('./pages/AccountSettings'));
const PasswordReset = lazy(() => import('./pages/PasswordReset'));
const PrivacyTerms = lazy(() => import('./pages/PrivacyTerms'));
const HighFidelityNotFound = lazy(() => import('./pages/NotFound'));
const AdmissionsHistory = lazy(() => import('./pages/AdmissionsHistory'));
const BillingInsurance = lazy(() => import('./pages/BillingInsurance'));
const PatientTransfer = lazy(() => import('./pages/PatientTransfer'));
const VisitorManagement = lazy(() => import('./pages/VisitorManagement'));
const StaffChat = lazy(() => import('./pages/StaffChat'));
const AssetTracker = lazy(() => import('./pages/AssetTracker'));
const KBArticle = lazy(() => import('./pages/KBArticle'));
const APIDocs = lazy(() => import('./pages/APIDocs'));
const HospitalNetwork = lazy(() => import('./pages/HospitalNetwork'));
const ResourceHub = lazy(() => import('./pages/ResourceHub'));
const PatientBedSelection = lazy(() => import('./pages/PatientBedSelection'));

const InstitutionalLoader = () => (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background/80 backdrop-blur-xl transition-all">
        <div className="relative">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl animate-pulse flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
            </div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-primary/20 rounded-3xl border-t-primary animate-spin"></div>
        </div>
        <div className="mt-8 text-center animate-pulse">
            <h2 className="text-primary font-headline font-black text-xl tracking-tighter">Clinical Horizon</h2>
            <div className="flex items-center gap-1.5 justify-center mt-2">
                <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce delay-75"></span>
                <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce delay-150"></span>
                <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce delay-300"></span>
            </div>
        </div>
    </div>
);

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <InstitutionalLoader />;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<InstitutionalLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['user', 'hospital_admin', 'admin', 'superadmin']}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/bed-manage"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <BedManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/patients"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <PatientManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admissions"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <Admissions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/approvals"
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <Approvals />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <SystemAdmin />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/bed-grid"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <BedGridView />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/hospital-overview"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <HospitalOverview />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/hospital-network"
                element={<HospitalNetwork />}
              />
              <Route
                path="/resources"
                element={<ResourceHub />}
              />
              <Route
                path="/nearby"
                element={
                  <UserDashboardView />
                }
              />
              <Route
                path="/bed-selection"
                element={
                  <ProtectedRoute allowedRoles={['user', 'hospital_admin', 'superadmin']}>
                    <PatientBedSelection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/maintenance"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <MaintenanceQueue />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/discharge"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <DischargeFlow />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/logs"
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <AuditLogs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute>
                    <NotificationCenter />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/help"
                element={
                  <ProtectedRoute>
                    <HelpCenter />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/staffing"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <StaffRoster />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <AccountSettings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admissions-history"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <AdmissionsHistory />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/billing"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <BillingInsurance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/transfer"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <PatientTransfer />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/visitors"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <VisitorManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chat"
                element={
                  <ProtectedRoute>
                    <StaffChat />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/assets"
                element={
                  <ProtectedRoute allowedRoles={['hospital_admin', 'admin', 'superadmin']}>
                    <AssetTracker />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/kb/:id"
                element={
                  <ProtectedRoute>
                    <KBArticle />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/api-docs"
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <APIDocs />
                  </ProtectedRoute>
                }
              />
              <Route path="/privacy" element={<PrivacyTerms />} />
              <Route path="/password-reset" element={<PasswordReset />} />
              <Route path="*" element={<HighFidelityNotFound />} />
            </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;
