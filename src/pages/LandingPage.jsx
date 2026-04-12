import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { firebaseService } from '../services/firebaseService';

const LandingPage = () => {
    const [hospitals, setHospitals] = useState([]);
    const [stats, setStats] = useState({ totalBeds: 0, hospitalCount: 0 });
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = firebaseService.getHospitals((data) => {
            setHospitals(data);
            const beds = data.reduce((acc, curr) => acc + (curr.totalBeds || 0), 0);
            setStats({ totalBeds: beds, hospitalCount: data.length });
        });

        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);

        return () => {
            unsubscribe();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col">
            {/* Top Navigation */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
                <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <div className="flex items-center gap-10">
                        <Link to="/" className="flex items-center gap-2 group">
                            <span className="material-symbols-outlined text-[#004983] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
                            <span className="text-2xl font-extrabold tracking-tighter text-[#004983] font-headline">Clinical Horizon</span>
                        </Link>
                        
                        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-on-surface-variant">
                            <Link to="/" className="text-[#004983]">Home</Link>
                            <Link to="#" className="hover:text-[#004983] transition-colors">Find a Bed</Link>
                            <Link to="#" className="hover:text-[#004983] transition-colors">Providers</Link>
                            <Link to="#" className="hover:text-[#004983] transition-colors">Analytics</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex items-center bg-[#edeeef]/50 px-4 py-2 rounded-full border border-outline-variant/30 group">
                            <span className="material-symbols-outlined text-outline text-lg">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-xs w-40 ml-2 font-medium" placeholder="Search facilities..." type="text"/>
                        </div>
                        <Link to="/login" className="btn-primary !px-6 !py-2.5 text-sm shadow-lg shadow-[#004983]/10">
                            Dashboard Access
                        </Link>
                    </div>
                </nav>
            </header>

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative pt-40 pb-32 px-6 overflow-hidden min-h-[90vh] flex flex-col justify-center">
                    {/* Atmospheric Backgrounds */}
                    <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#a3c9ff]/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#d3e4ff]/30 rounded-full blur-[100px]"></div>
                    
                    <div className="max-w-5xl mx-auto text-center relative z-10 w-full">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#004983]/5 text-[#004983] font-headline font-bold text-xs uppercase tracking-widest mb-8 border border-[#004983]/10">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#004983] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#004983]"></span>
                            </span>
                            Live Bed Tracking Protocol
                        </span>
                        
                        <h1 className="text-6xl md:text-8xl font-extrabold font-headline tracking-tighter text-on-surface leading-[1.05] mb-8">
                            Optimizing Healthcare <br/>
                            <span className="text-[#004983]">Throughput Horizon.</span>
                        </h1>
                        <p className="text-xl text-on-surface-variant max-w-2xl mx-auto font-medium leading-relaxed font-body mb-12">
                            A centralized ecosystem for the digital coordination of hospital beds. Ensure clinical efficiency through real-time data transparency.
                        </p>

                        {/* Search Card Pill */}
                        <div className="max-w-4xl mx-auto">
                            <div className="glass-panel p-2 rounded-[2.5rem] shadow-2xl shadow-[#004983]/10 border border-white">
                                <div className="bg-white rounded-[2rem] p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                                    <div className="space-y-2 text-left">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Location</label>
                                        <div className="flex items-center bg-surface-container-high px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                            <span className="material-symbols-outlined text-[#004983] mr-3">map</span>
                                            <input className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full" placeholder="e.g. London" type="text"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-left">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Establishment</label>
                                        <div className="flex items-center bg-surface-container-high px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                            <span className="material-symbols-outlined text-[#004983] mr-3">hospital</span>
                                            <input className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full" placeholder="Any Center" type="text"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-left">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Criticality</label>
                                        <div className="flex items-center bg-surface-container-high px-4 py-4 rounded-2xl border border-transparent focus-within:border-[#004983]/20 transition-all">
                                            <span className="material-symbols-outlined text-[#004983] mr-3">medical_services</span>
                                            <select className="bg-transparent border-none focus:ring-0 text-sm font-bold w-full appearance-none">
                                                <option>All Bed Types</option>
                                                <option>Emergency Room</option>
                                                <option>ICU Units</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="pt-4 md:pt-0">
                                        <button 
                                            onClick={() => navigate('/login')}
                                            className="horizon-gradient w-full py-4 rounded-2xl text-white font-bold font-headline shadow-lg shadow-[#004983]/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                                        >
                                            <span className="material-symbols-outlined">pageview</span>
                                            Begin Life-Search
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stat Counters Section */}
                <section className="py-24 bg-surface-container-low border-y border-outline-variant/30">
                    <div className="max-w-7xl mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center">
                            <div className="space-y-3">
                                <p className="text-[#004983] font-headline text-5xl font-extrabold tracking-tighter">{stats.hospitalCount || 500}+</p>
                                <p className="text-on-surface-variant font-bold tracking-widest uppercase text-[10px]">Establishments Linked</p>
                            </div>
                            <div className="flex justify-center hidden md:block">
                                <div className="h-16 w-px bg-outline-variant/50"></div>
                            </div>
                            <div className="space-y-3">
                                <p className="text-[#004983] font-headline text-5xl font-extrabold tracking-tighter">{stats.totalBeds.toLocaleString()}+</p>
                                <p className="text-on-surface-variant font-bold tracking-widest uppercase text-[10px]">Beds Tracked Live</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bento Matrix Section */}
                <section className="py-32 px-8 bg-surface">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                            <div className="max-w-xl">
                                <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-on-surface mb-6 leading-tight">Precision Engineered For Clinical Environments.</h2>
                                <p className="text-on-surface-variant font-medium">Streamlining the administrative journey to prioritize critical patient care above all.</p>
                            </div>
                            <Link to="#" className="flex items-center gap-2 text-[#004983] font-bold border-b-2 border-[#004983] pb-1 hover:gap-4 transition-all">
                                Core Capabilities <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            {/* Feature 1 */}
                            <div className="md:col-span-8 bg-surface-container rounded-[2.5rem] p-10 border border-outline-variant/30 relative overflow-hidden group">
                                <div className="relative z-10 max-w-sm">
                                    <span className="material-symbols-outlined text-[#004983] text-4xl mb-6">sensors</span>
                                    <h3 className="text-3xl font-extrabold font-headline mb-4">Real-time Telemetry</h3>
                                    <p className="text-on-surface-variant font-medium leading-relaxed">Latency-free data synchronization across the entire facility network. Know exactly when a bed becomes available.</p>
                                </div>
                                <div className="absolute right-[-10%] bottom-[-10%] w-[300px] h-[300px] opacity-10 group-hover:opacity-20 transition-opacity">
                                    <img src="/images/stitch/monitor.jpg" alt="monitor" className="w-full h-full object-contain" />
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="md:col-span-4 bg-[#004e61] rounded-[2.5rem] p-10 text-white border border-white/10 flex flex-col justify-between">
                                <span className="material-symbols-outlined text-4xl opacity-50">verified_user</span>
                                <div>
                                    <h3 className="text-2xl font-extrabold font-headline mb-4 tracking-tight">HIPAA Compliant Matrix</h3>
                                    <p className="opacity-70 text-sm font-medium">Enterprise-grade encryption protecting sensitive patient flow data and institutional privacy.</p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="md:col-span-4 bg-[#d3e4ff] rounded-[2.5rem] p-10 border border-[#004983]/10 flex flex-col justify-between">
                                <span className="material-symbols-outlined text-[#004983] text-4xl">automation</span>
                                <div>
                                    <h3 className="text-2xl font-extrabold font-headline text-[#001c38] mb-4 tracking-tight">Predictive Flow</h3>
                                    <p className="text-[#004882] text-sm font-semibold uppercase tracking-tighter">AI-Driven Capacity Management</p>
                                </div>
                            </div>

                            {/* Feature 4 */}
                            <div className="md:col-span-8 glass-panel rounded-[2.5rem] p-10 border border-outline-variant/50 flex flex-col md:flex-row items-center gap-10">
                                <div className="w-48 h-48 rounded-[2rem] overflow-hidden shadow-xl border-4 border-white flex-shrink-0">
                                    <img className="w-full h-full object-cover" src="/images/stitch/hero_lobby.jpg" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-extrabold font-headline mb-4 text-[#004983]">Multi-Facility Hub</h3>
                                    <p className="text-on-surface-variant font-medium leading-relaxed">Command any number of medical centers from a unified Clinical Horizon portal.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonial Banner */}
                <section className="py-32 px-6">
                    <div className="max-w-7xl mx-auto bg-[#004983] rounded-[3.5rem] p-12 md:p-24 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.05]">
                            <img className="w-full h-full object-cover" src="/images/stitch/dr_elena.jpg" />
                        </div>
                        <div className="max-w-2xl relative z-10 text-white">
                            <span className="material-symbols-outlined text-5xl mb-8 opacity-50">format_quote</span>
                            <h2 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight mb-8">"Providing an unprecedented layer of speed to patient transitions."</h2>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden">
                                     <img src="/images/stitch/dr_elena.jpg" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="font-bold">Dr. Elena Sterling</p>
                                    <p className="text-sm opacity-60">Director of Clinical Coordination</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Global Footer */}
            <footer className="py-20 bg-surface border-t border-outline-variant/20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#004983] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
                                <span className="text-2xl font-extrabold tracking-tighter text-[#004983] font-headline">Clinical Horizon</span>
                            </div>
                            <p className="text-xs text-outline font-medium">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                        </div>
                        <div className="flex flex-wrap items-center md:justify-end gap-x-10 gap-y-4">
                            <Link to="#" className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-[#004983] transition-colors">Privacy Disclosure</Link>
                            <Link to="#" className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-[#004983] transition-colors">Service Standards</Link>
                            <Link to="#" className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-[#004983] transition-colors">Security Validation</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
