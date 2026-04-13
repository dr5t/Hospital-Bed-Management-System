import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ icon, label, href, active, onClick }) => (
  <Link 
    to={href}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 transition-all ${
      active 
      ? 'bg-white dark:bg-slate-800 text-[#004983] dark:text-blue-300 rounded-l-xl shadow-sm' 
      : 'text-slate-600 dark:text-slate-400 hover:text-[#004983] dark:hover:text-blue-200'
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

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavLinks = () => {
    const common = [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
    ];
    
    const roleBased = [
      { label: 'Ward Management', icon: 'bed', href: '/bed-manage', roles: ['hospital_admin'] },
      { label: 'Patient List', icon: 'group', href: '/patients', roles: ['hospital_admin'] },
      { label: 'Admissions', icon: 'input', href: '/admissions', roles: ['hospital_admin'] },
      { label: 'Approvals', icon: 'verified', href: '/approvals', roles: ['admin', 'superadmin'] },
      { label: 'Staff Directory', icon: 'groups', href: '/users', roles: ['admin', 'superadmin'] },
    ];

    return [...common, ...roleBased].filter(link => link.roles.includes(user?.role));
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* SideNavBar */}
      <aside className={`bg-[#f3f4f5] dark:bg-slate-900 border-r border-outline-variant/10 h-screen w-64 fixed left-0 top-0 pt-0 flex flex-col transition-all duration-300 z-[60] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 pb-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-[#004983] rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                </div>
                <span className="font-bold text-lg text-[#004983] dark:text-blue-300 truncate tracking-tight">{user?.organization || 'Clinical Horizon'}</span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest px-1">
                {user?.role === 'hospital_admin' ? 'Facility Command' : 'System Hub'}
            </p>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-6">
          {getNavLinks().map((link) => (
            <SidebarLink 
              key={link.label}
              {...link}
              active={location.pathname === link.href}
            />
          ))}
        </nav>

        <div className="mt-auto px-4 pb-8 space-y-4">
            <button 
                onClick={() => navigate('/patients')}
                className="w-full py-4 horizon-gradient text-white rounded-xl font-bold font-headline shadow-lg shadow-[#004983]/20 flex items-center justify-center gap-2 transition-transform active:scale-95 text-sm"
            >
                <span className="material-symbols-outlined text-xl">person_add</span>
                New Intake
            </button>
            <div className="pt-4 border-t border-outline-variant/20">
                <button className="flex items-center gap-3 px-4 py-2 w-full text-slate-600 dark:text-slate-400 hover:text-[#004983] transition-all text-sm font-medium">
                    <span className="material-symbols-outlined">help</span>
                    Support
                </button>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 w-full text-slate-600 hover:text-red-600 transition-all text-sm font-medium"
                >
                    <span className="material-symbols-outlined">logout</span>
                    Logout
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
        {/* TopNavBar */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/10 shadow-sm shadow-blue-900/5">
          <div className="flex justify-between items-center px-8 py-4 w-full">
            <div className="flex items-center gap-8">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-primary"
              >
                <span className="material-symbols-outlined">{isSidebarOpen ? 'menu_open' : 'menu'}</span>
              </button>
              
              <div className="hidden lg:flex items-center bg-[#edeeef] rounded-full px-5 py-2.5 w-96 group focus-within:ring-2 focus-within:ring-[#004983]/10 transition-all">
                <span className="material-symbols-outlined text-outline group-focus-within:text-[#004983]">search</span>
                <input 
                    className="bg-transparent border-none focus:ring-0 text-sm w-full font-body ml-3 placeholder:text-outline/70" 
                    placeholder="Search patients, wards, or staff..." 
                    type="text"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-outline">
                <Link to="/dashboard" className={`${location.pathname === '/dashboard' ? 'text-[#004983] border-b-2 border-[#004983] pb-1' : 'hover:text-[#004983]'}`}>Overview</Link>
                <Link to="/patients" className={`${location.pathname === '/patients' ? 'text-[#004983] border-b-2 border-[#004983] pb-1' : 'hover:text-[#004983]'}`}>Patients</Link>
                <Link to="/bed-manage" className={`${location.pathname === '/bed-manage' ? 'text-[#004983] border-b-2 border-[#004983] pb-1' : 'hover:text-[#004983]'}`}>Staff Hub</Link>
              </nav>

              <div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
                <button className="material-symbols-outlined text-outline hover:bg-slate-100 p-2 rounded-full transition-colors">notifications</button>
                <div className="flex items-center gap-4 ml-4">
                    <div className="text-right hidden sm:block">
                         <p className="font-headline font-bold text-[#191c1d] text-sm leading-tight">{user?.name || 'Medical Staff'}</p>
                         <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1 opacity-70">Senior Resident</p>
                    </div>
                    <div className="relative group cursor-pointer">
                        <img 
                            alt="Profile" 
                            className="w-11 h-11 rounded-full object-cover border-2 border-primary-fixed shadow-sm" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ_CCMQnndY2fyzB2-0m5pZ-EZXI2_Va3VT7k6PDI__zs27hbLGi0UtMwmFNh8XVDYbO_Kp4LJ3GdwcHCWbzLqvogyspcxF8L0SaFohR-BYSoaRNwsUqFrozN2scXhYadymPsIv0Mvc89HjKY0jZUhPMRYu7rfgDDudTz-HBJHeevqk1sFRfrNg3bxQggJ5fyobF15eWDB5WuXQPerXYUdsjdiWFBXlKcvjVG_VRrKg1zbuqIGXJ08uCLcFxgTBUJJ9yBSk8ncNDSj"
                        />
                        <div className="absolute inset-0 rounded-full bg-[#004983]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-8 min-h-0 bg-surface">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
