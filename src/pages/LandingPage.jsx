import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { firebaseService } from '../services/firebaseService';

const LandingPage = () => {
    const [stats, setStats] = useState({ totalBeds: 0, hospitalCount: 0 });
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = firebaseService.getHospitals((data) => {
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
        <div className="bg-surface font-body text-on-surface antialiased">
            {/* TopNavBar */}
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-xl shadow-blue-900/5' : 'bg-transparent py-2'}`}>
                <nav className="flex justify-between items-center px-8 py-4 w-full">
                    <div className="flex items-center gap-8">
                        <span className="text-2xl font-extrabold tracking-tight text-[#004983] font-headline">Clinical Horizon</span>
                        <div className="hidden md:flex gap-6 items-center">
                            <Link className="text-[#004983] font-bold border-b-2 border-[#004983] font-headline text-lg" to="/">Dashboard</Link>
                            <Link className="text-slate-500 hover:text-[#004983] transition-all duration-300 font-headline text-lg" to="#">Hospital Network</Link>
                            <Link className="text-slate-500 hover:text-[#004983] transition-all duration-300 font-headline text-lg" to="#">Resources</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex bg-slate-100/50 rounded-full px-4 py-2 items-center gap-2">
                            <span className="material-symbols-outlined text-slate-500 text-sm">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-sm w-48 text-on-surface" placeholder="Search facilities..." type="text"/>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90">
                                <span className="material-symbols-outlined text-slate-600">dark_mode</span>
                            </button>
                            <button className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90">
                                <span className="material-symbols-outlined text-slate-600">notifications</span>
                            </button>
                            <Link to="/login" className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90">
                                <span className="material-symbols-outlined text-slate-600">account_circle</span>
                            </Link>
                        </div>
                    </div>
                </nav>
            </header>

            <main className="pt-24 min-h-screen">
                {/* Hero Section: Split Layout */}
                <section className="max-w-[1440px] mx-auto px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#d3e4ff] text-[#004882] text-xs font-bold tracking-widest uppercase">
                            System Version 4.0 Live
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-extrabold font-headline leading-[1.1] tracking-tight text-on-surface">
                            The Horizon of <span className="text-gradient">Patient Care</span>
                        </h1>
                        <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
                            Optimize facility workflows with real-time bed tracking, predictive occupancy analytics, and seamless patient flow orchestration.
                        </p>
                        
                        {/* Integrated Search Card */}
                        <div className="glass-panel p-6 rounded-full shadow-2xl shadow-primary/10 border border-white/40 max-w-2xl">
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#edeeef] rounded-full">
                                    <span className="material-symbols-outlined text-[#004983]">local_hospital</span>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Facility</span>
                                        <input className="bg-transparent border-none p-0 focus:ring-0 text-on-surface placeholder:text-outline text-sm" placeholder="Select Hospital" type="text"/>
                                    </div>
                                </div>
                                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#edeeef] rounded-full">
                                    <span className="material-symbols-outlined text-[#004983]">bed</span>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Department</span>
                                        <input className="bg-transparent border-none p-0 focus:ring-0 text-on-surface placeholder:text-outline text-sm" placeholder="ICU / Emergency" type="text"/>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => navigate('/login')}
                                    className="btn-gradient text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-[#004983]/20 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2"
                                >
                                    <span>Analyze</span>
                                    <span className="material-symbols-outlined text-sm">trending_up</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* High-Quality Visual Anchor */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-tr from-[#004983]/10 to-[#004e61]/10 blur-3xl opacity-50 rounded-full"></div>
                        <div className="relative rounded-full overflow-hidden aspect-square border-[12px] border-[#edeeef] shadow-2xl">
                            <img 
                                className="w-full h-full object-cover" 
                                alt="hospital hallway" 
                                src="/images/stitch/hero_hallway.jpg" 
                            />
                            {/* Glass Data Overlay */}
                            <div className="absolute bottom-12 left-12 glass-panel p-6 rounded-xl border border-white/20 shadow-xl max-w-xs bg-white/80">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-[#d3e4ff] rounded-xl text-[#004882]">
                                        <span className="material-symbols-outlined">insights</span>
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-headline font-bold text-sm">Live Occupancy</h4>
                                        <p className="text-xs text-on-surface-variant">Central Metropolitan</p>
                                    </div>
                                </div>
                                <div className="h-2 w-full bg-[#e1e3e4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#004983] w-[82%]"></div>
                                </div>
                                <p className="mt-2 text-right text-xs font-bold text-[#004983]">82% Capacity</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Counter Section */}
                <section className="bg-surface-container-low py-16">
                    <div className="max-w-[1440px] mx-auto px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-32 h-32 rounded-full border-4 border-[#004983]/20 flex items-center justify-center relative">
                                    <div className="absolute inset-0 border-4 border-[#004983] border-t-transparent rounded-full rotate-45"></div>
                                    <span className="text-3xl font-extrabold font-headline text-on-surface">98.4%</span>
                                </div>
                                <div className="space-y-1">
                                    <h5 className="font-bold text-sm text-on-surface uppercase tracking-widest">Uptime</h5>
                                    <p className="text-xs text-on-surface-variant">Mission critical reliability</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-32 h-32 rounded-full border-4 border-[#004e61]/20 flex items-center justify-center relative">
                                    <div className="absolute inset-0 border-4 border-[#004e61] border-b-transparent rounded-full -rotate-12"></div>
                                    <span className="text-3xl font-extrabold font-headline text-on-surface">14ms</span>
                                </div>
                                <div className="space-y-1">
                                    <h5 className="font-bold text-sm text-on-surface uppercase tracking-widest">Latency</h5>
                                    <p className="text-xs text-on-surface-variant">Real-time synchronization</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-32 h-32 rounded-full border-4 border-[#28619e]/20 flex items-center justify-center relative">
                                    <div className="absolute inset-0 border-4 border-[#28619e] border-l-transparent rounded-full rotate-180"></div>
                                    <span className="text-3xl font-extrabold font-headline text-on-surface">{stats.hospitalCount || 520}+</span>
                                </div>
                                <div className="space-y-1">
                                    <h5 className="font-bold text-sm text-on-surface uppercase tracking-widest">Hospitals</h5>
                                    <p className="text-xs text-on-surface-variant">Global network integration</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-32 h-32 rounded-full border-4 border-[#ba1a1a]/20 flex items-center justify-center relative">
                                    <div className="absolute inset-0 border-4 border-[#ba1a1a] border-r-transparent rounded-full"></div>
                                    <span className="text-3xl font-extrabold font-headline text-on-surface">24%</span>
                                </div>
                                <div className="space-y-1">
                                    <h5 className="font-bold text-sm text-on-surface uppercase tracking-widest">Efficiency</h5>
                                    <p className="text-xs text-on-surface-variant">Average increase in flow</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hospital CTA: Clinical Precision Section */}
                <section className="py-24 px-8">
                    <div className="max-w-7xl mx-auto rounded-[3rem] bg-[#004983] relative overflow-hidden group shadow-2xl">
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white to-transparent"></div>
                        </div>
                        <div className="relative px-8 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between gap-12 text-left">
                            <div className="max-w-2xl space-y-6">
                                <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-white leading-tight">
                                    Ready to Orchestrate Your Facility?
                                </h2>
                                <p className="text-[#c5dbff] text-lg">
                                    Join the leading healthcare institutions using Clinical Horizon to reduce wait times and improve patient outcomes through intelligent logistics.
                                </p>
                                <div className="flex flex-wrap gap-4 pt-4">
                                    <Link to="/register" className="bg-white text-[#004983] px-8 py-4 rounded-full font-bold shadow-xl hover:bg-[#d3e4ff] transition-colors flex items-center gap-2">
                                        Request Facility Demo
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </Link>
                                    <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
                                        View Case Studies
                                    </button>
                                </div>
                            </div>
                            <div className="w-full md:w-auto">
                                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-left">
                                    <div className="flex items-center gap-4 mb-6">
                                        <img className="w-16 h-16 rounded-full object-cover border-2 border-white/40" src="/images/stitch/dr_elena.jpg" />
                                        <div>
                                            <p className="text-white font-bold">Dr. Elena Rodriguez</p>
                                            <p className="text-[#c5dbff] text-xs">Chief of Operations, Metro Health</p>
                                        </div>
                                    </div>
                                    <p className="text-white/90 italic font-body leading-relaxed max-w-xs">
                                        "Clinical Horizon transformed our patient flow. We've seen a 30% reduction in ED boarding times in just six months."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="w-full py-8 mt-auto bg-slate-50 border-t border-slate-200/50">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <span className="text-[#004983] font-extrabold font-headline">Clinical Horizon</span>
                        <p className="font-['Inter'] text-xs text-slate-500">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                    </div>
                    <div className="flex gap-6">
                        <Link className="font-['Inter'] text-xs text-slate-500 hover:text-slate-600 underline decoration-blue-500/30 opacity-80 hover:opacity-100 transition-opacity" to="#">Privacy Policy</Link>
                        <Link className="font-['Inter'] text-xs text-slate-500 hover:text-slate-600 underline decoration-blue-500/30 opacity-80 hover:opacity-100 transition-opacity" to="#">Terms of Service</Link>
                        <Link className="font-['Inter'] text-xs text-slate-500 hover:text-slate-600 underline decoration-blue-500/30 opacity-80 hover:opacity-100 transition-opacity" to="#">Security Compliance</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
