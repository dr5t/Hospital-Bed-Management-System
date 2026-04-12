import React, { useState, useEffect, useMemo } from 'react';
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
  HeartPulse,
  Monitor,
  Calendar,
  Lock,
  Globe,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { firebaseService } from '../services/firebaseService';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [stats, setStats] = useState({ hospitals: 0, beds: 0, users: 450 });
  const [hospitals, setHospitals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const unsubHospitals = firebaseService.getHospitals((data) => {
      setHospitals(data.filter(h => h.status === 'approved'));
      setStats(prev => ({ ...prev, hospitals: data.length }));
      const total = data.reduce((acc, h) => acc + (h.totalBeds || 0), 0);
      setStats(prev => ({ ...prev, beds: total }));
    });

    return () => unsubHospitals();
  }, []);

  const filteredHospitals = useMemo(() => {
    return hospitals.filter(h => 
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      h.location.toLowerCase().includes(locationQuery.toLowerCase())
    ).slice(0, 4);
  }, [hospitals, searchQuery, locationQuery]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'light' : 'dark');
  };

  const navLinks = [
    { name: 'For Hospitals', href: '#' },
    { name: 'Patient Search', href: '#' },
    { name: 'Global Impact', href: '#' },
    { name: 'Resources', href: '#' },
  ];

  return (
    <div className="min-h-screen page-fade-in relative bg-background selection:bg-primary selection:text-white">
      {/* Dynamic Activity Ticker */}
      <div className="ticker-container z-[60] relative">
        <div className="ticker-content">
          <span>&bull; LIVE NEWS: CITY GENERAL ADDED 5 ICU BEDS &bull; VERIFIED: MERCY MEDICAL CENTER JOINED THE NETWORK &bull; REAL-TIME DATA ACTIVE &bull; 99% ACCURACY GUARANTEED &bull; EMERGENCY SEARCH SYSTEM OPERATIONAL &bull; 242 NEW BEDS ADDED IN THE LAST HOUR &bull;</span>
        </div>
      </div>

      <div className="hero-gradient" />
      
      {/* Navigation */}
      <nav className="fixed top-10 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 glass px-8 py-4 flex justify-between items-center rounded-full">
        <div className="flex items-center gap-3">
          <div className="bg-text-primary p-2.5 rounded-2xl shadow-xl">
            <Hospital className="text-background" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight text-bolted">
            BEDMANAGE
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-10">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-xs text-text-secondary hover:text-text-primary uppercase tracking-[0.2em] font-black transition-all">
                {link.name}
              </a>
            ))}
          </div>
          <div className="h-4 w-px bg-gray-200 dark:bg-zinc-800" />
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2.5 rounded-2xl hover:bg-white/10 transition-all">
              {isDarkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-primary" />}
            </button>
            <Link to="/login" className="btn-primary !py-3 !px-6 !text-sm">Connect Application</Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 rounded-xl glass" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-60 pb-40 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-zinc-900 shadow-2xl text-primary text-xs font-black uppercase tracking-[0.2em] mb-12 border border-glass-border">
              <Plus size={16} /> 1,240+ Hospitals Successfully Verified
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-serif leading-[0.9] text-text-primary mb-12">
              Classic Care. <br />
              <span className="italic font-normal opacity-40">Modern Reach.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary mb-16 max-w-3xl mx-auto leading-relaxed font-medium">
               The digital epicenter for hospital logistics and critical bed management. <br />
               <span className="text-text-primary font-bold">Fast. Verified. Decisive.</span>
            </p>

            <div className="flex flex-wrap justify-center gap-8 mb-24">
              <button className="btn-primary !px-12 !py-6 !text-xl group">
                Begin Life-Search <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="px-10 py-6 glass border-glass-border text-text-primary font-black uppercase tracking-[0.1em] text-sm rounded-full hover:bg-white/20 transition-all">
                The Network Standard
              </button>
            </div>
          </motion.div>

          <motion.div 
            style={{ opacity }}
            className="w-full max-w-6xl relative"
          >
             <div className="rounded-[4rem] overflow-hidden shadow-[0_50px_150px_-20px_rgba(0,0,0,0.4)] border-[12px] border-white dark:border-zinc-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
                  alt="Classic Hospital Architecture" 
                  className="w-full h-[700px] object-cover group-hover:scale-105 transition-transform duration-[2s]"
                />
             </div>
             
             {/* Dynamic Badge */}
             <div className="absolute top-10 right-10 glass p-6 rounded-[2rem] shadow-3xl text-left max-w-[200px] border-t-4 border-primary">
                <span className="text-[10px] font-black uppercase text-primary tracking-widest mb-2 block">Live Protocol</span>
                <p className="text-sm font-bold text-text-primary">All systems are currently operational and synchronized.</p>
             </div>
          </motion.div>
        </div>
      </header>

      {/* Ultra-Modern Bento Grid Features */}
      <section className="px-6 py-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
             <div>
                <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">System Capabilities</span>
                <h2 className="text-6xl font-serif">A Multi-Tenant <br /> <span className="opacity-40 italic font-normal">Foundation.</span></h2>
             </div>
             <p className="text-text-secondary max-w-sm text-right font-medium">Engineered for absolute reliability under peak load conditions. Providing transparency when it matters most.</p>
          </div>

          <div className="bento-grid">
             <motion.div whileHover={{ y: -10 }} className="premium-card bento-2-2 justify-center items-center text-center bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="relative mb-8">
                   <div className="w-32 h-32 bg-primary/20 rounded-full blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                   <Globe size={64} className="text-primary relative" />
                </div>
                <h3 className="text-4xl font-serif mb-4">Nationwide Routing</h3>
                <p className="text-text-secondary font-medium px-10">Intelligent bed allocation across state and city borders with instant verified validation.</p>
             </motion.div>

             <motion.div whileHover={{ y: -10 }} className="premium-card bento-2-1 flex-row items-center gap-8">
                <div className="bg-secondary/10 p-6 rounded-3xl">
                   <Lock size={32} className="text-secondary" />
                </div>
                <div>
                   <h4 className="text-2xl font-serif mb-2">Tier-4 Security</h4>
                   <p className="text-sm text-text-secondary font-medium">HIPAA compliant data architecture with military-grade encryption.</p>
                </div>
             </motion.div>

             <motion.div whileHover={{ y: -10 }} className="premium-card bento-1-2 justify-between">
                <div>
                   <Monitor size={32} className="text-primary mb-6" />
                   <h4 className="text-2xl font-serif leading-tight">Instant Monitoring</h4>
                </div>
                <div className="space-y-4">
                   <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-primary" />
                   </div>
                   <p className="text-[10px] font-black text-text-secondary uppercase">Capacity: 82.4% Full</p>
                </div>
             </motion.div>

             <motion.div whileHover={{ y: -10 }} className="premium-card bento-1-1 justify-center items-center">
                <Calendar size={32} className="text-secondary" />
                <p className="mt-4 font-black text-sm uppercase">Planning</p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Dynamic Search Platform */}
      <section className="px-6 py-40 glass bg-white/20 dark:bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-24">
             <h2 className="text-5xl font-serif mb-12">Search the <span className="text-primary italic">Live Network</span></h2>
             
             {/* Classic Search Bar */}
             <div className="glass p-3 rounded-full flex flex-col md:flex-row gap-2 border-primary/20 bg-white/60 dark:bg-zinc-900/60 shadow-3xl">
                <div className="flex-1 flex items-center gap-4 px-10 py-5">
                   <Search className="text-primary" size={24} />
                   <input 
                     type="text" 
                     placeholder="Name of Medical Facility..." 
                     className="bg-transparent border-none outline-none font-bold text-xl w-full text-text-primary"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                   />
                </div>
                <div className="w-px h-10 bg-gray-200 dark:bg-zinc-800 hidden md:block" />
                <div className="flex-1 flex items-center gap-4 px-10 py-5">
                   <MapPin className="text-secondary" size={24} />
                   <input 
                     type="text" 
                     placeholder="City or Zip Code..." 
                     className="bg-transparent border-none outline-none font-bold text-xl w-full text-text-primary"
                     value={locationQuery}
                     onChange={(e) => setLocationQuery(e.target.value)}
                   />
                </div>
             </div>
          </div>

          {/* Dynamic Results Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode='popLayout'>
              {filteredHospitals.length > 0 ? filteredHospitals.map((hospital) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={hospital.id} 
                  className="premium-card !p-0 group overflow-hidden"
                >
                   <img src={hospital.image} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700" alt={hospital.name} />
                   <div className="p-8">
                      <h4 className="text-xl font-serif mb-4">{hospital.name}</h4>
                      <p className="text-sm text-text-secondary mb-6 flex items-center gap-2 font-bold uppercase tracking-wider">
                         <MapPin size={14} /> {hospital.location}
                      </p>
                      <div className="flex justify-between items-center pt-6 border-t border-glass-border">
                         <div className="flex flex-col">
                            <span className="text-[10px] font-black text-text-secondary uppercase">Availability</span>
                            <span className="text-2xl font-black text-primary">{hospital.availableBeds || 0}</span>
                         </div>
                         <button className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-2xl hover:bg-primary hover:text-white transition-all">
                            <ArrowRight size={20} />
                         </button>
                      </div>
                   </div>
                </motion.div>
              )) : (
                <div className="col-span-full py-20 text-center">
                   <Activity size={48} className="text-gray-300 mx-auto mb-6 animate-pulse" />
                   <p className="text-text-secondary font-bold text-xl">Searching live medical frequencies...</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Bolted Metrics */}
      <section className="px-6 py-40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          {[
            { label: 'Active Facilities', value: stats.hospitals, icon: <Hospital /> },
            { label: 'Verified Beds', value: stats.beds, icon: <Bed /> },
            { label: 'System Uptime', value: '99.9%', icon: <ShieldCheck /> },
            { label: 'Daily Transfers', value: '2.4k', icon: <HeartPulse /> },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-left"
            >
               <div className="text-primary mb-6">{stat.icon}</div>
               <p className="text-7xl font-black text-bolted mb-2">{stat.value}</p>
               <p className="text-sm font-black text-text-secondary uppercase tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Deep Footer */}
      <footer className="px-6 py-40 border-t border-glass-border bg-text-primary text-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-20 mb-32">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                 <div className="bg-primary p-3 rounded-2xl"><Hospital className="text-white" size={24} /></div>
                 <span className="text-3xl font-black tracking-tight uppercase">BedManage</span>
              </div>
              <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-sm">
                Redefining the standard of care through data-driven logistics and real-time medical network synchronization.
              </p>
            </div>
            <div>
               <h5 className="font-black uppercase tracking-widest text-xs mb-10 text-primary">Global Network</h5>
               <ul className="space-y-6 text-lg font-bold">
                  <li><a href="#" className="hover:text-primary transition-colors">Emergency Protocol</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Hospital Onboarding</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Ambulance Integrated</a></li>
               </ul>
            </div>
            <div>
               <h5 className="font-black uppercase tracking-widest text-xs mb-10 text-primary">Intelligence</h5>
               <ul className="space-y-6 text-lg font-bold">
                  <li><a href="#" className="hover:text-primary transition-colors">Live Analytics</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Privacy Standard</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Developer API</a></li>
               </ul>
            </div>
            <div>
               <h5 className="font-black uppercase tracking-widest text-xs mb-10 text-primary">Legal</h5>
               <ul className="space-y-6 text-lg font-bold">
                  <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Terms & Service</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">HIPAA Compliance</a></li>
               </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-20 border-t border-white/10 opacity-50">
             <p className="text-sm font-black">&copy; 2024 BEDMANAGE INFRASTRUCTURE GROUP. ALL SYSTEMS NOMINAL.</p>
             <div className="flex gap-10">
                <Globe size={20} />
                <Lock size={20} />
                <ShieldCheck size={20} />
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
