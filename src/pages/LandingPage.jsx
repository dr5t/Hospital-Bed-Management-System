import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Hospital, Bed, Activity, Shield, 
  ArrowRight, HeartPulse, Globe, Zap, Users, ShieldCheck,
  LayoutGrid, Menu, X, Bell, UserCircle, Moon, Sun, TrendingUp
} from 'lucide-react';
import { firebaseService } from '../services/firebaseService';

const LandingPage = () => {
    const [hospitals, setHospitals] = useState([]);
    const [stats, setStats] = useState({ totalBeds: 0, hospitalCount: 0 });
    const [searchQuery, setSearchQuery] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = firebaseService.getHospitals((data) => {
            setHospitals(data);
            const beds = data.reduce((acc, curr) => acc + (curr.totalBeds || 0), 0);
            setStats({ totalBeds: beds, hospitalCount: data.length });
        });

        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        return () => {
            unsubscribe();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const filteredHospitals = hospitals.filter(h => 
        h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.location?.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] selection:bg-[#004983]/10 font-['Inter']">
            {/* Live Activity Ticker */}
            <div className="ticker-bg z-[100] relative border-b border-white/10">
                <div className="max-w-[1440px] mx-auto px-6 py-2 overflow-hidden flex whitespace-nowrap">
                    <motion.div 
                        animate={{ x: [1000, -1500] }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="flex gap-12 items-center"
                    >
                        <span className="flex items-center gap-2"><Globe size={14} className="text-[#a3c9ff]"/> NETWORK ACTIVE: 500+ INSTITUTIONS CONNECTED</span>
                        <span className="flex items-center gap-2"><Zap size={14} className="text-[#a3c9ff]"/> LATENCY: 14MS ACROSS ALL WARDS</span>
                        <span className="flex items-center gap-2"><Activity size={14} className="text-[#a3c9ff]"/> 24,000+ BEDS SYNCHRONIZED ACROSS HORIZON</span>
                    </motion.div>
                </div>
            </div>

            {/* Navigation */}
            <header className={`fixed top-12 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 translate-y-[-3rem]' : 'py-6'}`}>
                <nav className={`max-w-7xl mx-auto px-8 py-4 flex justify-between items-center transition-all duration-500 rounded-full ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-xl shadow-blue-900/5 mx-4' : 'bg-transparent'}`}>
                    <div className="flex items-center gap-10">
                        <Link to="/" className="flex items-center gap-2 group">
                            <Activity className="text-[#004983] w-8 h-8 group-hover:scale-110 transition-transform" />
                            <span className="text-2xl font-extrabold tracking-tighter text-[#004983] font-['Manrope']">Clinical Horizon</span>
                        </Link>
                        
                        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#424752]">
                            <Link to="/" className="text-[#004983] border-b-2 border-[#004983]">Home</Link>
                            <Link to="/search" className="hover:text-[#004983] transition-colors">Find a Bed</Link>
                            <Link to="/providers" className="hover:text-[#004983] transition-colors">Providers</Link>
                            <Link to="/analytics" className="hover:text-[#004983] transition-colors">Analytics</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex items-center bg-[#edeeef]/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/50 group focus-within:bg-white transition-all">
                            <Search size={16} className="text-[#727783] group-focus-within:text-[#004983]" />
                            <input 
                                className="bg-transparent border-none focus:ring-0 text-xs w-48 ml-2" 
                                placeholder="Search hospitals..." 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="p-2.5 rounded-full hover:bg-white transition-colors"><Moon size={18} className="text-[#424752]"/></button>
                        <Link to="/login" className="btn-premium !py-2.5 !px-6 text-sm">Dashboard Access</Link>
                    </div>
                </nav>
            </header>

            <main className="pt-32">
                {/* Hero Section */}
                <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden">
                    {/* Atmospheric Background */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        <motion.div 
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 20, repeat: Infinity }}
                            className="absolute inset-0"
                        >
                            <img 
                                alt="hospital lobby" 
                                className="w-full h-full object-cover opacity-10 mix-blend-multiply transition-opacity duration-1000" 
                                src="/images/stitch/hero_lobby.jpg"
                            />
                        </motion.div>
                        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] rounded-full bg-[#004983]/5 blur-[120px]"></div>
                        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-[#004e61]/10 blur-[100px]"></div>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        className="relative z-10 max-w-5xl w-full text-center mb-16"
                    >
                        <h1 className="text-6xl md:text-8xl font-extrabold font-['Manrope'] tracking-tight text-[#191c1d] leading-[1.05] mb-8">
                            Real-time Bed <br/>
                            <span className="text-[#004983]">Aura of Care.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#424752] max-w-2xl mx-auto font-medium leading-relaxed">
                            Access live data from {stats.hospitalCount || 500}+ partner hospitals to ensure immediate patient care. 
                            Navigating healthcare flow with clinical precision.
                        </p>
                    </motion.div>

                    {/* Central Search Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative z-10 w-full max-w-4xl"
                    >
                        <div className="glass p-2 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-white">
                            <div className="bg-white rounded-[2rem] p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#727783] ml-1">Location</label>
                                    <div className="flex items-center bg-[#f8f9fa] px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                        <MapPin className="text-[#004983] mr-3 w-5 h-5" />
                                        <input className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full" placeholder="e.g. New York" type="text"/>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#727783] ml-1">Hospital</label>
                                    <div className="flex items-center bg-[#f8f9fa] px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                        <Hospital className="text-[#004983] mr-3 w-5 h-5" />
                                        <input className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full" placeholder="Any Center" type="text"/>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#727783] ml-1">Bed Type</label>
                                    <div className="flex items-center bg-[#f8f9fa] px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                        <Bed className="text-[#004983] mr-3 w-5 h-5" />
                                        <select className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full appearance-none">
                                            <option>ICU / Critical Care</option>
                                            <option>General Ward</option>
                                            <option>Emergency Room</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="pt-4 md:pt-0">
                                    <button 
                                        onClick={() => navigate('/login')}
                                        className="btn-premium w-full !py-4 rounded-2xl text-white font-bold font-['Manrope'] shadow-lg shadow-[#004983]/20 flex items-center justify-center gap-2"
                                    >
                                        <Search size={20} />
                                        Search Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* Stats Counter Section */}
                <section className="py-32 bg-[#edeeef]/40 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-8 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center">
                            <motion.div whileHover={{ scale: 1.05 }} className="space-y-3">
                                <p className="text-[#004983] font-['Manrope'] text-6xl font-extrabold tracking-tighter">{stats.hospitalCount}+</p>
                                <p className="text-[#424752] font-bold tracking-widest uppercase text-[10px]">Hospitals Registered</p>
                            </motion.div>
                            <div className="flex justify-center">
                                <div className="h-24 w-px bg-[#727783]/20 hidden md:block"></div>
                            </div>
                            <motion.div whileHover={{ scale: 1.05 }} className="space-y-3">
                                <p className="text-[#004983] font-['Manrope'] text-6xl font-extrabold tracking-tighter">{stats.totalBeds.toLocaleString()}+</p>
                                <p className="text-[#424752] font-bold tracking-widest uppercase text-[10px]">Total Beds Live</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Main Bento Grid Features */}
                <section className="py-32 px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-extrabold font-['Manrope'] text-[#191c1d] mb-6">A System Built for Precision</h2>
                            <p className="text-[#424752] max-w-xl mx-auto font-medium">Eliminating administrative bottlenecks with cutting-edge interface and clinical automation.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
                            {/* Feature 1: Large */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="md:col-span-8 bg-[#edeeef]/60 rounded-[3rem] p-10 flex flex-col justify-between overflow-hidden relative group border border-white spotlight-card"
                            >
                                <div className="relative z-10">
                                    <span className="bg-[#004983] text-white px-4 py-1 rounded-full text-[10px] font-extrabold mb-6 inline-block tracking-widest uppercase">Real-time Data</span>
                                    <h3 className="text-3xl font-extrabold font-['Manrope'] mb-4">Live Bed Tracking</h3>
                                    <p className="text-[#424752] max-w-md font-medium leading-relaxed">Every bed status change is reflected across the entire network in under 500ms.</p>
                                </div>
                                <img 
                                    className="absolute bottom-[-10%] right-[-10%] w-2/3 object-contain opacity-40 group-hover:scale-105 transition-transform duration-1000" 
                                    src="/images/stitch/monitor.jpg" 
                                />
                            </motion.div>

                            {/* Feature 2: Small */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="md:col-span-4 bg-[#004e61] rounded-[3rem] p-10 text-white flex flex-col items-center justify-center text-center shadow-xl shadow-teal-900/10"
                            >
                                <ShieldCheck size={64} className="mb-6 opacity-80" />
                                <h3 className="text-2xl font-extrabold font-['Manrope'] mb-4">HIPAA Compliant</h3>
                                <p className="opacity-70 text-sm font-medium">Bank-grade encryption for all patient and facility data shared across Horizon.</p>
                            </motion.div>

                            {/* Feature 3: Small */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="md:col-span-4 bg-[#a3c9ff] rounded-[3rem] p-10 flex flex-col justify-end text-[#004983]"
                            >
                                <TrendingUp size={48} className="mb-6" />
                                <h3 className="text-2xl font-extrabold font-['Manrope'] mb-2">Automated Flow</h3>
                                <p className="text-sm font-bold opacity-80 uppercase tracking-tighter">AI-driven predictive analytics for patient surges.</p>
                            </motion.div>

                            {/* Feature 4: Large */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="md:col-span-8 bg-white rounded-[3rem] p-10 flex items-center gap-10 group border border-[#edeeef] shadow-2xl shadow-blue-900/5 spotlight-card"
                            >
                                <div className="flex-1">
                                    <h3 className="text-3xl font-extrabold font-['Manrope'] mb-4 text-[#004983]">Multi-Facility Control</h3>
                                    <p className="text-sm text-[#424752] font-semibold leading-relaxed">Manage entire hospital chains from a single, unified "Clinical Horizon" dashboard.</p>
                                </div>
                                <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl transform rotate-6 group-hover:rotate-0 transition-transform duration-500">
                                    <img className="w-full h-full object-cover" src="/images/stitch/dr_elena.jpg" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Hospital CTA Section */}
                <section className="py-32 px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="relative rounded-[4rem] overflow-hidden bg-[#004983] p-12 md:p-24 text-white flex flex-col md:flex-row items-center justify-between gap-16 border-[8px] border-white shadow-2xl">
                            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
                                <img className="w-full h-full object-cover" src="/images/stitch/hero_hallway.jpg" />
                            </div>
                            <div className="relative z-10 max-w-xl">
                                <h2 className="text-5xl md:text-6xl font-extrabold font-['Manrope'] leading-tight mb-8">
                                    Join the Network of Care.
                                </h2>
                                <p className="text-[#c5dbff] text-xl mb-12 leading-relaxed font-light">
                                    Empower your facility with real-time analytics, automated bed tracking, and seamless patient flow management.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-6">
                                    <Link to="/register" className="bg-white text-[#004983] px-10 py-5 rounded-full font-bold font-['Manrope'] hover:bg-[#c5dbff] transition-all flex items-center justify-center gap-3 group">
                                        Register Your Hospital
                                        <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                                    </Link>
                                    <button className="border-2 border-white/20 backdrop-blur-md px-10 py-5 rounded-full font-bold font-['Manrope'] hover:bg-white/10 transition-colors">
                                        View Case Studies
                                    </button>
                                </div>
                            </div>

                            <div className="relative z-10 grid grid-cols-2 gap-4">
                                <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-[2rem] border border-white/10 flex flex-col items-center hover:bg-white/20 transition-all">
                                    <TrendingUp className="text-white w-10 h-10 mb-3" />
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest">Analytics</span>
                                </div>
                                <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-[2rem] border border-white/10 flex flex-col items-center mt-8 hover:bg-white/20 transition-all">
                                    <Activity className="text-white w-10 h-10 mb-3" />
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest">Live Sync</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="w-full py-16 bg-[#f8f9fa] border-t border-[#edeeef]">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                        <div className="flex flex-col items-center md:items-start gap-4">
                            <div className="flex items-center gap-2">
                                <Activity className="text-[#004983]" />
                                <span className="text-2xl font-extrabold tracking-tighter text-[#004983] font-['Manrope']">Clinical Horizon</span>
                            </div>
                            <p className="text-xs text-[#727783] font-medium">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                        </div>
                        <div className="flex items-center gap-10">
                            <button className="text-[10px] font-bold text-[#727783] uppercase tracking-widest hover:text-[#004983]">Privacy Policy</button>
                            <button className="text-[10px] font-bold text-[#727783] uppercase tracking-widest hover:text-[#004983]">Terms of Service</button>
                            <button className="text-[10px] font-bold text-[#727783] uppercase tracking-widest hover:text-[#004983]">Security Compliance</button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
