import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';

const PatientManagement = () => {
    const patients = [
        { name: 'Arthur Morgan', id: 'PX-99281', status: 'Critical', ward: 'Ward 4B - Bed 12', diagnosis: 'Acute Respiratory Distress', time: '08:42 AM (4h ago)', initials: 'AM', statusColor: 'bg-error-container text-error' },
        { name: 'Sarah Jenkins', id: 'PX-99275', status: 'Stable', ward: 'Ward 4B - Bed 05', diagnosis: 'Post-Op Recovery (Cardiac)', time: 'Yesterday, 10:15 PM', initials: 'SJ', statusColor: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
        { name: 'David Ross', id: 'PX-99302', status: 'Observation', ward: 'ER Transit - Bed A2', diagnosis: 'Suspected Concussion', time: '02:10 PM (Just now)', initials: 'DR', statusColor: 'bg-secondary-container text-on-secondary-container' },
        { name: 'Linda Lawson', id: 'PX-99212', status: 'Critical', ward: 'ICU - Bed 02', diagnosis: 'Septic Shock', time: '12:30 PM (2h ago)', initials: 'LL', statusColor: 'bg-error-container text-error' },
    ];

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 text-left">
                    <div>
                        <h2 className="text-4xl font-extrabold text-primary tracking-tight mb-3 font-headline">Patient Registry</h2>
                        <p className="text-on-surface-variant font-medium">Managing current admissions and ward occupancy for <span className="font-bold text-on-surface">Ward 4B</span>.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant/10 shadow-inner">
                            <button className="px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-white rounded-xl shadow-lg text-primary">Active</button>
                            <button className="px-6 py-2.5 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Archived</button>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3.5 border border-outline-variant/20 rounded-2xl hover:bg-white hover:shadow-xl transition-all font-black text-xs uppercase tracking-[0.2em] transform active:scale-95 shadow-sm bg-white/50">
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            <span>Filters</span>
                        </button>
                    </div>
                </header>

                {/* Stats Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 transition-all hover:scale-[1.02] text-left group">
                        <div className="flex items-start justify-between mb-6">
                            <div className="p-4 bg-primary-fixed text-primary rounded-2xl shadow-sm group-hover:rotate-6 transition-transform">
                                <span className="material-symbols-outlined text-3xl">groups</span>
                            </div>
                            <span className="text-[10px] font-black text-tertiary px-3 py-1.5 bg-tertiary-fixed rounded-full tracking-[0.1em] shadow-sm uppercase">+4 Today</span>
                        </div>
                        <p className="text-xs font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Total Admitted</p>
                        <p className="text-6xl font-black text-on-surface mt-1 font-headline tracking-tighter">142</p>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 transition-all hover:scale-[1.02] text-left group">
                        <div className="flex items-start justify-between mb-6">
                            <div className="p-4 bg-secondary-fixed text-secondary rounded-2xl shadow-sm group-hover:rotate-6 transition-transform">
                                <span className="material-symbols-outlined text-3xl">logout</span>
                            </div>
                            <span className="text-[10px] font-black text-secondary px-3 py-1.5 bg-secondary-container rounded-full tracking-[0.1em] shadow-sm uppercase">12 Pending</span>
                        </div>
                        <p className="text-xs font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Discharge Ready</p>
                        <p className="text-6xl font-black text-on-surface mt-1 font-headline tracking-tighter">28</p>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/10 transition-all hover:scale-[1.02] text-left group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-error/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="flex items-start justify-between mb-6 relative z-10">
                            <div className="p-4 bg-error-container text-error rounded-2xl shadow-sm group-hover:rotate-6 transition-transform">
                                <span className="material-symbols-outlined text-3xl">vital_signs</span>
                            </div>
                            <span className="text-[10px] font-black text-error px-3 py-1.5 bg-error-container/50 rounded-full tracking-[0.1em] shadow-sm uppercase">Review Req.</span>
                        </div>
                        <p className="text-xs font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60 relative z-10">Critical Status</p>
                        <p className="text-6xl font-black text-error mt-1 font-headline tracking-tighter relative z-10">07</p>
                    </div>
                </div>

                {/* Admissions Feed Area */}
                <section className="text-left">
                    <div className="flex items-center justify-between mb-8 px-2">
                        <h3 className="text-2xl font-black text-primary font-headline tracking-tight flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-3xl">assignment</span>
                            Active Admissions Feed
                        </h3>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em] text-on-surface-variant opacity-60 italic">Real-time Telemetry Active</span>
                    </div>

                    <div className="space-y-6">
                        {patients.map((patient, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/70 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/60 hover:shadow-2xl transition-all group cursor-pointer relative overflow-hidden"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                                    <div className="flex items-center gap-6 flex-1">
                                        <div className="w-16 h-16 rounded-[1.5rem] bg-surface-container-high flex items-center justify-center text-primary font-black text-2xl shadow-inner border border-outline-variant/10 group-hover:rotate-3 transition-transform">
                                            {patient.initials}
                                        </div>
                                        <div className="flex flex-col text-left">
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="text-xl font-black text-on-surface font-headline tracking-tight">{patient.name}</span>
                                                <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-[0.2em] border border-transparent shadow-sm ${patient.statusColor}`}>
                                                    {patient.status}
                                                </span>
                                            </div>
                                            <span className="text-[10px] font-black text-on-surface-variant font-mono uppercase tracking-[0.2em] opacity-50">Resident ID: {patient.id}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-10 flex-[2] text-left">
                                        <div className="group/item">
                                            <p className="text-[10px] uppercase tracking-[0.25em] text-outline font-black mb-2 opacity-60">Ward / Bed</p>
                                            <p className="text-sm font-black text-primary font-headline group-hover/item:translate-x-1 transition-transform">{patient.ward}</p>
                                        </div>
                                        <div className="group/item">
                                            <p className="text-[10px] uppercase tracking-[0.25em] text-outline font-black mb-2 opacity-60">Primary Diagnosis</p>
                                            <p className="text-sm font-bold text-on-surface truncate max-w-[180px] group-hover/item:translate-x-1 transition-transform">{patient.diagnosis}</p>
                                        </div>
                                        <div className="group/item">
                                            <p className="text-[10px] uppercase tracking-[0.25em] text-outline font-black mb-2 opacity-60">Intake Time</p>
                                            <p className="text-sm font-bold text-on-surface-variant group-hover/item:translate-x-1 transition-transform">{patient.time}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <button className="w-12 h-12 flex items-center justify-center hover:bg-primary/5 rounded-2xl transition-all text-outline hover:text-primary">
                                            <span className="material-symbols-outlined text-2xl">clinical_notes</span>
                                        </button>
                                        <button className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 transition-all hover:scale-110 active:scale-95">
                                            <span className="material-symbols-outlined text-2xl font-bold">chevron_right</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/[0.02] to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none"></div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Contextual Floating Actions */}
            <div className="fixed bottom-10 right-10 flex flex-col items-end gap-6 z-[120]">
                {/* Visual Telemetry Bubble */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="bg-white/80 backdrop-blur-2xl px-8 py-5 rounded-[2rem] border border-white relative shadow-2xl flex items-center gap-4 group cursor-help transition-all hover:translate-y-[-4px]"
                >
                    <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                    </div>
                    <p className="text-[10px] font-black text-primary tracking-[0.25em] uppercase">Status: 3 Vacant Units in 4B</p>
                    <div className="absolute -inset-1 bg-gradient-to-tr from-primary/10 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>

                <button className="bg-primary p-1 bg-gradient-to-br from-primary to-primary-container text-white px-10 py-6 rounded-full shadow-[0_20px_50px_rgba(0,73,131,0.3)] flex items-center gap-4 transition-all hover:scale-[1.05] active:scale-95 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <span className="material-symbols-outlined text-4xl transition-transform group-hover:rotate-90 relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
                    <span className="text-xl font-black font-headline tracking-tighter relative z-10">Admit New Patient</span>
                </button>
            </div>
        </DashboardLayout>
    );
};

export default PatientManagement;
