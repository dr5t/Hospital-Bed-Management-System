import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const UserDashboardView = () => {
    const navigate = useNavigate();
    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-10">

                <header className="text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl font-black font-headline tracking-tighter text-primary uppercase leading-tight"
                        >
                            Nearby Care<br/>Horizons
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-on-surface-variant text-lg font-medium mt-4 max-w-xl leading-relaxed"
                        >
                            Locate approved medical facilities with real-time capacity and bed availability across the institutional network.
                        </motion.p>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
                    <div className="md:col-span-8 bg-white rounded-[2.5rem] p-2 flex items-center shadow-2xl shadow-blue-900/5 border border-white/60">
                        <div className="flex-1 flex items-center px-6">
                            <span className="material-symbols-outlined text-outline text-2xl" style={{ fontVariationSettings: "'wght' 300" }}>search</span>
                            <input
                                className="w-full border-none focus:ring-0 bg-transparent text-on-surface font-bold placeholder:text-outline/40 py-5 text-sm ml-3"
                                placeholder="Search hospitals, zip codes, or specialties..."
                                type="text"
                            />
                        </div>
                        <button 
                            onClick={() => navigate('/nearby')}
                            className="btn-neon-flow bg-primary text-white px-10 py-4 rounded-[1.75rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center gap-3"
                        >
                            <span>Locate Units</span>
                            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>near_me</span>
                        </button>
                    </div>

                    <div className="md:col-span-4 flex gap-4">
                        <div className="flex-1 bg-surface-container-low/50 rounded-[2rem] p-6 flex flex-col justify-center border border-white/40 shadow-inner text-left">
                            <span className="text-[10px] font-black text-on-secondary-container uppercase tracking-[0.3em] mb-2 opacity-60">Active Filter</span>
                            <div className="text-primary font-headline font-black flex items-center justify-between group cursor-pointer">
                                <span className="tracking-tighter">Critical Care</span>
                                <span className="material-symbols-outlined text-xl group-hover:translate-y-1 transition-transform">expand_more</span>
                            </div>
                        </div>
                        <button className="btn-neon-flow w-20 bg-surface-container-low/50 rounded-[2rem] flex items-center justify-center border border-white/40 shadow-inner group">
                            <span className="material-symbols-outlined text-on-surface-variant text-2xl group-hover:rotate-90 transition-transform">tune</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">

                    <div className="xl:col-span-5 space-y-8 text-left">
                        <h2 className="text-2xl font-black font-headline text-primary tracking-tighter uppercase flex items-center gap-4">
                            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>list_alt</span>
                            Network Facilities
                        </h2>

                        <div className="space-y-6">
                            {[
                                { name: 'AIIMS New Delhi', dist: '3.8 km • South Extension', type: 'FAST TRACK', stats: [ { label: 'ICU', val: '04' }, { label: 'General', val: '12' }, { label: 'Surgery', val: '02' } ], active: true },
                                { name: 'Medanta The Medicity', dist: '7.7 km • Gurugram', type: null, stats: [ { label: 'ICU', val: '00', critical: true }, { label: 'General', val: '08' }, { label: 'Surgery', val: '05' } ], active: false },
                            ].map((hospital, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`group rounded-[2.5rem] p-8 transition-all border border-white/60 relative overflow-hidden ${hospital.active ? 'bg-white shadow-2xl shadow-blue-900/10' : 'bg-surface-container-low opacity-80'}`}
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="text-2xl font-black font-headline text-on-surface tracking-tighter leading-none">{hospital.name}</h3>
                                            <div className="flex items-center gap-2 text-on-surface-variant font-bold text-[10px] mt-3 uppercase tracking-widest opacity-60">
                                                <span className="material-symbols-outlined text-sm">location_on</span>
                                                <span>{hospital.dist}</span>
                                            </div>
                                        </div>
                                        {hospital.type && (
                                            <div className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-5 py-2 rounded-full text-[10px] font-black tracking-widest flex items-center gap-2 shadow-sm uppercase border border-tertiary-fixed-dim/20">
                                                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                                                {hospital.type}
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 mb-8">
                                        {hospital.stats.map((stat, j) => (
                                            <div key={j} className={`bg-surface-container-low/50 p-5 rounded-2xl text-center border border-white/40 shadow-inner group-hover:scale-105 transition-transform ${stat.critical ? 'opacity-50' : ''}`}>
                                                <div className={`text-4xl font-black font-headline tracking-tighter ${stat.critical ? 'text-error animate-pulse' : 'text-primary'}`}>{stat.val}</div>
                                                <div className="text-[10px] uppercase font-black text-outline mt-2 tracking-widest opacity-60">{stat.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-4">
                                        <button 
                                            onClick={() => navigate('/admissions')}
                                            className="btn-neon-flow flex-1 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 shadow-xl bg-primary text-white shadow-primary/20"
                                        >
                                            Request Admission
                                            <span className="material-symbols-outlined text-lg">clinical_notes</span>
                                        </button>
                                        <button 
                                            onClick={() => alert('Viewing specialized bed inventory for ' + hospital.name + '. Pricing starts from ₹1500/day.')}
                                            className="btn-neon-flow flex-1 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 shadow-xl bg-white text-primary border-2 border-primary/10"
                                        >
                                            Browse Beds
                                            <span className="material-symbols-outlined text-lg">bed</span>
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="xl:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-surface-container-high rounded-[3.5rem] h-[750px] relative overflow-hidden group shadow-2xl border-[12px] border-white"
                        >
                            <img
                                alt="Hospital locator map"
                                className="w-full h-full object-cover grayscale-[0.2] brightness-[0.9] transition-transform duration-[10s] group-hover:scale-110"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA71QBKMnnrLBrI9aqgqM40RwGWbgyIlVODEj0rQu0AKMXfhdPpL77nEdq1TolwQLid-Z1mIKvBEPoMUzntogtfwSi-Nd49hs4ISSoA1vPa5A2IP6HMMAViZXlFF-GOTE5HKvQpJpQ_dgVEI5g_Kzbky6X-PV1rZIZ-qcsJ5-7xQ_n0VQzu-1rwWRG0pB8OlvKncpNCO0ZD4-nNOWIRcxCItPa701PKpt2d10A8qomp2kZveq00TQB1DpTnZwWtjmOzybmou4bYadbY"
                            />

                            <div className="absolute inset-0 pointer-events-none">

                                <div className="absolute top-[35%] left-[50%] flex flex-col items-center">
                                    <div className="bg-primary text-white p-4 rounded-full shadow-2xl scale-110 animate-bounce cursor-pointer pointer-events-auto">
                                        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                                    </div>
                                    <div className="mt-4 bg-white px-6 py-2.5 rounded-full shadow-2xl font-black text-[10px] text-primary uppercase tracking-widest border border-primary/10">AIIMS NEW DELHI</div>
                                </div>

                                <div className="absolute top-[65%] left-[30%] flex flex-col items-center">
                                    <div className="bg-tertiary text-white p-3 rounded-full shadow-2xl cursor-pointer pointer-events-auto opacity-70">
                                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                                    </div>
                                    <div className="mt-4 bg-white/90 backdrop-blur-md px-6 py-2.5 rounded-full shadow-2xl font-black text-[10px] text-tertiary uppercase tracking-widest border border-white/40">MEDANTA</div>
                                </div>
                            </div>

                            <div className="absolute bottom-10 right-10 flex flex-col gap-4">
                                <button onClick={() => alert('Zoom In')} className="btn-neon-flow w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl font-black">add</span>
                                </button>
                                <button onClick={() => alert('Zoom Out')} className="btn-neon-flow w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl font-black">remove</span>
                                </button>
                            </div>

                            <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-3xl p-8 rounded-[2rem] shadow-2xl border border-white/60 text-left">
                                <h4 className="text-[10px] font-black font-headline text-primary tracking-[0.3em] uppercase mb-6 opacity-60">Saturation Key</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_12px_rgba(0,73,131,0.4)]"></div>
                                        <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">Available Units</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-4 h-4 rounded-full bg-error shadow-[0_0_12px_rgba(186,26,26,0.4)]"></div>
                                        <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">At Capacity</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default UserDashboardView;
