import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ icon, label, href, active, onClick }) => (
  <Link
    to={href}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 transition-all ${
      active
      ? 'bg-white dark:bg-slate-800 text-[#004983] dark:text-blue-300 rounded-l-xl shadow-sm translate-x-1'
      : 'text-slate-600 dark:text-slate-400 hover:text-[#004983] dark:hover:text-blue-200 hover:translate-x-1'
    }`}
  >
    <span className="material-symbols-outlined" style={{ fontVariationSettings: active ? "'FILL' 1" : "" }}>{icon}</span>
    <span className="font-medium">{label}</span>
  </Link>
);

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuMapping = {
    '/dashboard': { label: 'Capacity Overview', parent: 'Central Command' },
    '/bed-manage': { label: 'Ward Inventory', parent: 'Asset Hub' },
    '/patients': { label: 'Patient Registry', parent: 'Care Matrix' },
    '/admissions': { label: 'Patient Intake', parent: 'Workflow' },
    '/approvals': { label: 'Workflow Approval', parent: 'System Admin' },
    '/admin': { label: 'Network Control', parent: 'Global Command' },
    '/bed-grid': { label: 'Inventory Grid', parent: 'Asset Hub' },
    '/hospital-network': { label: 'Facility Analysis', parent: 'Network' },
    '/resources': { label: 'Protocol Hub', parent: 'Network' },
    '/maintenance': { label: 'Maintenance Queue', parent: 'Asset Hub' },
    '/discharge': { label: 'Discharge Flow', parent: 'Care Matrix' },
    '/logs': { label: 'System Activity', parent: 'Global Command' },
    '/notifications': { label: 'Alert Center', parent: 'Account Hub' },
    '/staffing': { label: 'Workforce Roster', parent: 'Workflow' },
    '/settings': { label: 'Institutional Profile', parent: 'Account Hub' },
    '/nearby': { label: 'Facility Search', parent: 'Account Hub' },
  };

  const currentMeta = menuMapping[location.pathname] || { label: 'Dashboard', parent: 'System' };

  const getNavCategories = () => {
    const roles = user?.role ? [user.role] : [];

    return [
      {
        id: 'command',
        label: 'Command',
        links: [
          { label: 'Hospital Network', icon: 'hub', href: '/hospital-network', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'Resources Hub', icon: 'library_books', href: '/resources', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'Dashboard', icon: 'dashboard', href: '/dashboard', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'History Report', icon: 'analytics', href: '/admissions-history', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'System Admin', icon: 'admin_panel_settings', href: '/admin', roles: ['admin', 'superadmin'] },
          { label: 'Audit Logs', icon: 'history_edu', href: '/logs', roles: ['admin', 'superadmin'] },
        ]
      },
      {
        id: 'clinical',
        label: 'Clinical',
        links: [
          { label: 'Patient List', icon: 'group', href: '/patients', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Admissions', icon: 'assignment_turned_in', href: '/admissions', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Transfers', icon: 'swap_horiz', href: '/transfer', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Discharge', icon: 'logout', href: '/discharge', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Staff Chat', icon: 'forum', href: '/chat', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'Staffing', icon: 'groups', href: '/staffing', roles: ['hospital_admin', 'admin', 'superadmin'] },
        ]
      },
      {
        id: 'assets',
        label: 'Assets',
        links: [
          { label: 'Ward Management', icon: 'domain', href: '/bed-manage', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Bed Grid', icon: 'grid_view', href: '/bed-grid', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Asset Tracker', icon: 'inventory_2', href: '/assets', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Maintenance', icon: 'build_circle', href: '/maintenance', roles: ['hospital_admin', 'admin', 'superadmin'] },
        ]
      },
      {
        id: 'account',
        label: 'Hub',
        links: [
          { label: 'Notifications', icon: 'notifications_active', href: '/notifications', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'Visitor Map', icon: 'badge', href: '/visitors', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Billing/Insurance', icon: 'receipt_long', href: '/billing', roles: ['hospital_admin', 'admin', 'superadmin'] },
          { label: 'Settings', icon: 'settings', href: '/settings', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
          { label: 'API Docs', icon: 'terminal', href: '/api-docs', roles: ['admin', 'superadmin'] },
          { label: 'Patient Locator', icon: 'near_me', href: '/nearby', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
        ]
      }
    ].map(cat => ({
      ...cat,
      links: cat.links.filter(link => link.roles.includes(user?.role))
    })).filter(cat => cat.links.length > 0);
  };

  return (
    <div className="flex min-h-screen bg-surface">

      <aside className={`bg-[#f3f4f5] dark:bg-slate-900 border-r border-outline-variant/10 h-screen w-64 fixed left-0 top-0 pt-0 flex flex-col transition-all duration-300 z-[60] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 pb-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-neon-pulse shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                </div>
                <span className="font-black text-xl text-gradient text-neon truncate tracking-tighter">Clinical Horizon</span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest px-1">
                {user?.role === 'hospital_admin' ? 'Facility Command' : 'System Hub'}
            </p>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-6 overflow-y-auto no-scrollbar pb-10">
          {getNavCategories().map((category) => (
            <div key={category.id} className="space-y-1">
              <h3 className="px-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{category.label}</h3>
              {category.links.map((link) => (
                <SidebarLink
                  key={link.label}
                  {...link}
                  active={location.pathname === link.href}
                />
              ))}
            </div>
          ))}
        </nav>

        <div className="mt-auto px-4 pb-8 space-y-4">
            <button
                onClick={() => navigate('/patients')}
                className="w-full py-4 btn-neon-flow horizon-gradient text-white rounded-xl shadow-lg shadow-primary/20"
            >
                <span className="material-symbols-outlined text-xl">person_add</span>
                New Intake
            </button>
            <div className="pt-4 border-t border-outline-variant/20">
                <button 
                    onClick={() => navigate('/resources')}
                    className="flex items-center gap-3 px-4 py-2 w-full text-slate-600 dark:text-slate-400 hover:text-[#004983] transition-all text-sm font-medium hover:translate-x-1"
                >
                    <span className="material-symbols-outlined">help</span>
                    Support
                </button>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 w-full text-slate-600 hover:text-red-600 transition-all text-sm font-medium hover:translate-x-1"
                >
                    <span className="material-symbols-outlined">logout</span>
                    Logout
                </button>
            </div>
        </div>
      </aside>

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>

        <header className="nav-gradient-animate backdrop-blur-md sticky top-0 z-50 neon-border animate-neon-pulse shadow-sm">
          <div className="flex justify-between items-center px-8 py-4 w-full">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-primary"
              >
                <span className="material-symbols-outlined">{isSidebarOpen ? 'menu_open' : 'menu'}</span>
              </button>

              <button onClick={() => navigate(-1)} title="Go Back" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hidden sm:block">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>

              <button onClick={() => navigate('/dashboard')} title="Home Dashboard" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hidden sm:block">
                <span className="material-symbols-outlined">home</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 px-4 border-l border-outline-variant/20 ml-2">
                  <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">{currentMeta.parent}</span>
                  <span className="material-symbols-outlined text-outline-variant text-sm">chevron_right</span>
                  <span className="nav-link-flow text-[10px] font-bold text-primary uppercase tracking-widest cursor-pointer">{currentMeta.label}</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden lg:flex items-center bg-[#edeeef] rounded-full px-5 py-2 w-64 group focus-within:ring-2 focus-within:ring-[#004983]/10 transition-all">
                <span className="material-symbols-outlined text-outline group-focus-within:text-[#004983] text-lg">search</span>
                <input
                    className="bg-transparent border-none focus:ring-0 text-xs w-full font-body ml-3 placeholder:text-outline/70"
                    placeholder="Search facilities..."
                    type="text"
                    onKeyDown={(e) => { if(e.key === 'Enter') navigate('/nearby') }}
                />
              </div>

              <div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
                <button onClick={() => setIsDarkMode(!isDarkMode)} title="Toggle Dark Mode" className="material-symbols-outlined text-outline hover:bg-slate-100 p-2 rounded-full transition-colors">{isDarkMode ? 'light_mode' : 'dark_mode'}</button>
                <button onClick={() => navigate('/notifications')} title="Notifications" className="material-symbols-outlined text-outline hover:bg-slate-100 p-2 rounded-full transition-colors">notifications</button>
                <button onClick={handleLogout} title="Secure Logout" className="material-symbols-outlined text-outline hover:bg-red-50 hover:text-red-500 p-2 rounded-full transition-colors">logout</button>
                <div className="flex items-center gap-4 ml-4">
                    <div className="text-right hidden sm:block">
                         <p className="font-headline font-bold text-[#191c1d] text-xs leading-tight">{user?.name || 'Medical Staff'}</p>
                         <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-0.5 opacity-70">Facility Admin</p>
                    </div>
                    <div className="relative group cursor-pointer">
                        <img
                            alt="Profile"
                            className="w-9 h-9 rounded-full object-cover border border-outline-variant/20 shadow-sm"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ_CCMQnndY2fyzB2-0m5pZ-EZXI2_Va3VT7k6PDI__zs27hbLGi0UtMwmFNh8XVDYbO_Kp4LJ3GdwcHCWbzLqvogyspcxF8L0SaFohR-BYSoaRNwsUqFrozN2scXhYadymPsIv0Mvc89HjKY0jZUhPMRYu7rfgDDudTz-HBJHeevqk1sFRfrNg3bxQggJ5fyobF15eWDB5WuXQPerXYUdsjdiWFBXlKcvjVG_VRrKg1zbuqIGXJ08uCLcFxgTBUJJ9yBSk8ncNDSj"
                        />
                    </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 min-h-0 bg-surface">
          <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
