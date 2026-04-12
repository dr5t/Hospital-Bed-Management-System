import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ icon, label, href, active, onClick }) => (
  <Link 
    to={href}
    onClick={onClick}
    className={`flex items-center gap-4 px-6 py-4 transition-all duration-300 ${
      active 
      ? 'bg-[#004983]/10 text-[#004983] border-r-4 border-[#004983] font-bold' 
      : 'text-[#424752] hover:bg-white/50'
    }`}
  >
    <span className="material-symbols-outlined text-xl">{icon}</span>
    <span className="font-body text-sm font-semibold">{label}</span>
  </Link>
);

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavLinks = () => {
    const common = [
      { label: 'Dashboard', icon: 'grid_view', href: '/dashboard', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
    ];
    
    const roleBased = [
      { label: 'Find Beds', icon: 'search', href: '/search', roles: ['user'] },
      { label: 'My Hospital', icon: 'hospital', href: '/hospital-manage', roles: ['hospital_admin'] },
      { label: 'Manage Beds', icon: 'bed', href: '/bed-manage', roles: ['hospital_admin'] },
      { label: 'Admissions', icon: 'activity', href: '/patients', roles: ['hospital_admin'] },
      { label: 'Approvals', icon: 'verified', href: '/approvals', roles: ['admin', 'superadmin'] },
      { label: 'Users', icon: 'group', href: '/users', roles: ['admin', 'superadmin'] },
      { label: 'System Logs', icon: 'history', href: '/logs', roles: ['superadmin'] },
      { label: 'Analytics', icon: 'analytics', href: '/analytics', roles: ['admin', 'superadmin'] },
    ];

    return [...common, ...roleBased].filter(link => link.roles.includes(user?.role));
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] transition-colors">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -288 }}
            animate={{ x: 0 }}
            exit={{ x: -288 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed md:relative z-40 w-72 h-screen bg-white border-r border-outline-variant/30 flex flex-col shadow-sm shadow-blue-900/5"
          >
            <div className="p-8 flex items-center gap-3">
              <div className="bg-[#004983] p-2 rounded-xl shadow-lg shadow-[#004983]/20">
                <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
              </div>
              <span className="text-xl font-extrabold text-[#004983] font-headline tracking-tighter leading-none">Clinical Horizon</span>
            </div>

            <nav className="flex-1 mt-4 overflow-y-auto no-scrollbar">
              {getNavLinks().map((link) => (
                <SidebarLink 
                  key={link.label}
                  {...link}
                  active={location.pathname === link.href}
                />
              ))}
            </nav>

            <div className="p-6 border-t border-outline-variant/20">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-4 px-6 py-4 w-full text-red-600 hover:bg-red-50 rounded-xl transition-all"
              >
                <span className="material-symbols-outlined">logout</span>
                <span className="font-headline font-bold text-sm">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto relative bg-[#f8f9fa]">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md py-4 px-8 flex justify-between items-center border-b border-outline-variant/20 shadow-sm shadow-blue-900/5">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all text-[#004983]"
          >
            <span className="material-symbols-outlined">{isSidebarOpen ? 'close' : 'menu'}</span>
          </button>

          <div className="flex items-center gap-6">
             <div className="text-right hidden sm:block">
               <p className="font-headline font-bold text-[#191c1d] text-sm leading-tight">{user?.name || 'Medical Staff'}</p>
               <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1 opacity-70">{user?.role?.replace('_', ' ')}</p>
             </div>
              <div className="w-10 h-10 rounded-full bg-[#004983]/10 flex items-center justify-center text-[#004983] font-headline font-extrabold border border-[#004983]/10">
                {(user?.name || 'M').charAt(0)}
              </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
