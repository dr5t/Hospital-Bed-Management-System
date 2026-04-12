import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Hospital, 
  Bed, 
  UserPlus, 
  ArrowRight, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Activity, 
  ShieldCheck, 
  ChevronRight,
  Stethoscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { firebaseService } from '../services/firebaseService';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [stats, setStats] = useState({ hospitals: 0, beds: 0, users: 450 });

  useEffect(() => {
    // Live stats from Firestore
    const unsubHospitals = firebaseService.getHospitals((data) => {
      setStats(prev => ({ ...prev, hospitals: data.length }));
    });
    // This is a simplification; in a real app you might have a dedicated stats doc
    const unsubBeds = firebaseService.getHospitals((hospitals) => {
      const total = hospitals.reduce((acc, h) => acc + (h.totalBeds || 0), 0);
      setStats(prev => ({ ...prev, beds: total }));
    });

    return () => {
      unsubHospitals();
      unsubBeds();
    };
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'light' : 'dark');
  };

  const navLinks = [
    { name: 'Solutions', href: '#' },
    { name: 'Hospitals', href: '#' },
    { name: 'Resources', href: '#' },
    { name: 'Support', href: '#' },
  ];

  return (
    <div className="min-h-screen page-fade-in relative">
      <div className="hero-gradient" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center bg-white/40 dark:bg-black/40">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2.5 rounded-2xl shadow-lg shadow-primary/20">
            <Hospital className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            BedManage
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm text-text-secondary hover:text-primary font-semibold transition-all">
                {link.name}
              </a>
            ))}
          </div>
          <div className="h-6 w-px bg-gray-200 dark:bg-zinc-800" />
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2.5 rounded-2xl hover:bg-white/50 dark:hover:bg-zinc-800/50 transition-all border border-transparent hover:border-glass-border">
              {isDarkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-primary" />}
            </button>
            <Link to="/login" className="btn-primary px-8">Sign In</Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 rounded-xl glass" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-8 border border-primary/20">
              <ShieldCheck size={16} /> Now supporting 500+ Medical Centers
            </div>
            <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] mb-8 text-text-primary">
              Real-time <span className="text-primary">Life</span> <br />
               Integration.
            </h1>
            <p className="text-xl text-text-secondary mb-10 max-w-lg leading-relaxed">
              Experience the future of healthcare logistics. Instantly locate ICU, Emergency, and Ward beds with live vacancy updates and verified hospital credentials.
            </p>
            <div className="flex flex-wrap gap-5">
              <button className="btn-primary shadow-xl shadow-primary/20 group">
                Find a Bed Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 glass border-primary/30 text-primary font-bold rounded-2xl hover:bg-primary/10 transition-all">
                How it Works
              </button>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ duration: 1 }}
             className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-15px_rgba(0,0,0,0.3)] border-[8px] border-white dark:border-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
                alt="Hospital Bed" 
                className="w-full h-[550px] object-cover"
              />
            </div>
            
            {/* Achievement Card */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -right-8 top-20 glass p-6 rounded-3xl shadow-2xl flex items-center gap-5 border-l-4 border-secondary max-w-[280px]"
            >
              <div className="bg-secondary/20 p-4 rounded-2xl">
                <Stethoscope className="text-secondary" size={32} />
              </div>
              <div>
                <p className="text-xs font-bold text-text-secondary uppercase tracking-[0.1em]">Verified Accuracy</p>
                <p className="text-lg font-bold">99.9% Up-time</p>
              </div>
            </motion.div>

            {/* Live Counter Card */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute -left-10 -bottom-8 glass p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 border-b-4 border-primary"
            >
              <div className="relative">
                <div className="bg-primary/20 p-5 rounded-2xl">
                  <Activity className="text-primary" size={36} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white animate-pulse" />
              </div>
              <div>
                <p className="text-sm font-bold text-text-secondary">Live Vacancy</p>
                <p className="text-3xl font-black text-primary">{stats.beds} <span className="text-xl text-text-secondary">Beds</span></p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Modern Search Pill */}
      <section className="px-6 -mt-16 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="glass p-4 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-2 border-white/50">
            <div className="flex-1 w-full flex items-center gap-4 px-8 py-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-3xl transition-all group">
              <MapPin className="text-primary" size={24} />
              <div className="flex flex-col flex-1">
                <span className="text-[10px] uppercase font-black text-text-secondary tracking-wider">Location</span>
                <input type="text" placeholder="Where are you looking?" className="bg-transparent border-none outline-none font-bold text-lg w-full placeholder:text-gray-400" />
              </div>
            </div>
            
            <div className="w-px h-10 bg-gray-200 dark:bg-zinc-800 hidden md:block" />

            <div className="flex-1 w-full flex items-center gap-4 px-8 py-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-3xl transition-all">
              <Hospital className="text-secondary" size={24} />
              <div className="flex flex-col flex-1">
                <span className="text-[10px] uppercase font-black text-text-secondary tracking-wider">Facility</span>
                <input type="text" placeholder="Search Hospital Name" className="bg-transparent border-none outline-none font-bold text-lg w-full placeholder:text-gray-400" />
              </div>
            </div>

            <button className="w-full md:w-auto p-6 bg-primary text-white rounded-[2rem] hover:bg-primary-hover shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-3 active:scale-95">
              <Search size={28} />
              <span className="md:hidden font-bold">Search Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="px-6 pt-40 pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            { label: 'Network Providers', value: stats.hospitals, icon: <Hospital />, color: 'bg-primary/10 text-primary', sub: 'Verified medical facilities' },
            { label: 'Available Inventory', value: stats.beds, icon: <Bed />, color: 'bg-secondary/10 text-secondary', sub: 'Updated every 5 seconds' },
            { label: 'Patient Inquiries', value: '45.2k', icon: <UserPlus />, color: 'bg-red-500/10 text-red-500', sub: 'Successfully routed cases' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="premium-card group"
            >
              <div className={`${stat.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
              <h3 className="text-5xl font-black mb-2">{stat.value}</h3>
              <p className="text-lg font-bold">{stat.label}</p>
              <p className="text-sm text-text-secondary mt-1">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hospital Platform Preview */}
      <section className="px-6 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl font-black mb-8 leading-tight">
                  A Complete Management <span className="text-primary italic">OS</span> for Hospitals.
                </h2>
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1"><ChevronRight size={14} className="text-white"/></div>
                    <p className="text-lg font-medium">Real-time bed tracking with customizable ward types.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1"><ChevronRight size={14} className="text-white"/></div>
                    <p className="text-lg font-medium">Unified dashboard for admisions and patient tracking.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1"><ChevronRight size={14} className="text-white"/></div>
                    <p className="text-lg font-medium">Predictive analytics for occupancy forecasting.</p>
                  </div>
                </div>
                <Link to="/register" className="btn-primary flex items-center gap-3 !rounded-[2rem]">
                  Get Hospital Access <ArrowRight size={20} />
                </Link>
              </div>
              <div className="relative group">
                 <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
                 <img src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=800" alt="Hospital Workflow" className="rounded-[2.5rem] shadow-2xl relative" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-20 bg-white dark:bg-zinc-950/5 border-t border-gray-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20 text-left">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
               <div className="bg-primary p-2 rounded-xl"><Hospital className="text-white" size={20} /></div>
               <span className="text-xl font-bold tracking-tight">BedManage</span>
            </div>
            <p className="text-text-secondary max-w-sm mb-8 font-medium">
              Revolutionizing emergency response and healthcare logistics with instant, verified bed availability tracking.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Network</h4>
            <ul className="space-y-4 text-sm text-text-secondary font-semibold">
              <li><a href="#" className="hover:text-primary transition-colors">Find Hospitals</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Emergency Search</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Ambulance Routing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Corporate</h4>
            <ul className="space-y-4 text-sm text-text-secondary font-semibold">
              <li><a href="#" className="hover:text-primary transition-colors">For Providers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Docs</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-10 border-t border-gray-50 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-bold text-text-secondary">&copy; 2024 BedManage Global. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-bold text-text-secondary">
             <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
