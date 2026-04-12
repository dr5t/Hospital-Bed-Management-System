import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Hospital, 
  Bed, 
  Users, 
  Activity, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Search,
  CheckCircle,
  Clock,
  PieChart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ icon: Icon, label, href, active, onClick }) => (
  <Link 
    to={href}
    onClick={onClick}
    className={`flex items-center gap-4 px-6 py-4 transition-all duration-300 ${
      active 
      ? 'bg-[#004983]/10 text-[#004983] border-r-4 border-[#004983] font-bold' 
      : 'text-[#424752] hover:bg-white/50'
    }`}
  >
    <Icon size={22} />
    <span>{label}</span>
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
      { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', roles: ['user', 'hospital_admin', 'admin', 'superadmin'] },
    ];
    
    const roleBased = [
      { label: 'Find Beds', icon: Search, href: '/search', roles: ['user'] },
      { label: 'My Hospital', icon: Hospital, href: '/hospital-manage', roles: ['hospital_admin'] },
      { label: 'Manage Beds', icon: Bed, href: '/bed-manage', roles: ['hospital_admin'] },
      { label: 'Admissions', icon: Activity, href: '/patients', roles: ['hospital_admin'] },
      { label: 'Hospital Approvals', icon: CheckCircle, href: '/approvals', roles: ['admin', 'superadmin'] },
      { label: 'User Management', icon: Users, href: '/users', roles: ['admin', 'superadmin'] },
      { label: 'System Logs', icon: Clock, href: '/logs', roles: ['superadmin'] },
      { label: 'Analytics', icon: PieChart, href: '/analytics', roles: ['admin', 'superadmin'] },
    ];

    return [...common, ...roleBased].filter(link => link.roles.includes(user?.role));
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] dark:bg-zinc-950 transition-colors">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed md:relative z-40 w-72 h-screen glass bg-white dark:bg-zinc-900 border-r border-gray-100 dark:border-zinc-800 flex flex-col"
          >
            <div className="p-8 flex items-center gap-3">
              <div className="bg-[#004983] p-2 rounded-xl shadow-lg shadow-[#004983]/20">
                <Activity className="text-white" size={20} />
              </div>
              <span className="text-xl font-extrabold text-[#004983] font-['Manrope'] tracking-tight">Clinical Horizon</span>
            </div>

            <nav className="flex-1 mt-4 overflow-y-auto">
              {getNavLinks().map((link) => (
                <SidebarLink 
                  key={link.label}
                  {...link}
                  active={location.pathname === link.href}
                />
              ))}
            </nav>

            <div className="p-6 border-t border-gray-100 dark:border-zinc-800">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-4 px-6 py-4 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all"
              >
                <LogOut size={22} />
                <span className="font-semibold">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto relative">
        {/* Header */}
        <header className="sticky top-0 z-30 glass py-4 px-8 flex justify-between items-center">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-all"
          >
            {isSidebarOpen ? <X size={24}/> : <Menu size={24}/>}
          </button>

          <div className="flex items-center gap-6">
             <div className="text-right hidden sm:block">
               <p className="font-bold text-sm">{user?.name}</p>
               <p className="text-xs text-text-secondary capitalize">{user?.role?.replace('_', ' ')}</p>
             </div>
              <div className="w-10 h-10 rounded-full bg-[#004983]/10 flex items-center justify-center text-[#004983] font-bold border border-[#004983]/10">
                {user?.name?.charAt(0)}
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
