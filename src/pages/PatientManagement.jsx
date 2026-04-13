import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const PatientCard = ({ patient }) => {
    const initials = (patient.name || 'P').split(' ').map(n => n[0]).join('').toUpperCase();
    
    return (
        <div className="bg-white p-6 rounded-[2.5rem] border border-outline-variant/10 hover:shadow-xl transition-all group relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-5 flex-1">
                    <div className="w-14 h-14 rounded-full bg-[#f3f4f5] flex items-center justify-center text-[#004983] font-bold text-xl border border-outline-variant/10 shadow-sm">
                        {initials}
                    </div>
                    <div className="flex flex-col text-left">
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-[#191c1d] font-headline">{patient.name}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                                patient.status === 'critical' ? 'bg-red-50 text-red-600' : 
                                patient.status === 'admitted' ? 'bg-[#b6ebff] text-[#004e60]' : 
                                'bg-[#d4e4f6] text-[#576675]'
                            }`}>
                                {patient.status}
                            </span>
                        </div>
                        <span className="text-xs text-on-surface-variant font-mono">ID: #PX-{(patient.id || '99').slice(0,5).toUpperCase()}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-[2] text-left">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#727783] font-bold mb-1">Ward / Bed</p>
                        <p className="text-sm font-bold text-[#004983]">Ward 4B - Bed {Math.floor(Math.random() * 20) + 1}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#727783] font-bold mb-1">Diagnosis</p>
                        <p className="text-sm font-medium text-[#191c1d] truncate max-w-[150px] italic">Clinical Assessment Pending</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#727783] font-bold mb-1">Admission Time</p>
                        <p className="text-sm font-medium text-on-surface-variant font-body">08:42 AM (4h ago)</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-2.5 hover:bg-[#edeeef] rounded-xl transition-colors text-outline">
                        <span className="material-symbols-outlined text-xl">clinical_notes</span>
                    </button>
                    <button className="p-2.5 hover:bg-[#004983]/5 rounded-xl transition-colors text-[#004983]">
                        <span className="material-symbols-outlined text-xl font-bold">chevron_right</span>
                    </button>
                </div>
            </div>
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-full bg-[#004983]/[0.02] pointer-events-none"></div>
        </div>
    );
};

const StatBento = ({ title, value, icon, badge, badgeColor, iconColor, bgColor }) => (
    <div className="bg-white p-8 rounded-[3rem] border border-outline-variant/10 shadow-sm transition-transform hover:scale-[1.02] hover:shadow-lg text-left">
        <div className="flex items-start justify-between mb-6">
            <div className={`p-4 ${bgColor} ${iconColor} rounded-[1.25rem] shadow-sm`}>
                <span className="material-symbols-outlined text-3xl">{icon}</span>
            </div>
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${badgeColor}`}>
                {badge}
            </span>
        </div>
        <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest ml-1">{title}</p>
        <p className="text-5xl font-extrabold text-[#191c1d] mt-2 font-headline tracking-tighter">{value}</p>
    </div>
);

const PatientManagement = () => {
    const { user } = useAuth();
    const [patients, setPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!user?.hospitalId) return;
        const unsubscribe = firebaseService.getPatients(user.hospitalId, (data) => {
            setPatients(data);
        });
        return () => unsubscribe();
    }, [user]);

    const filteredPatients = patients.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 relative">
                {/* Header Section */}
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 text-left">
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#004983]/10 text-[#004983] gap-2 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#004983] animate-pulse"></span>
                            <span className="text-[10px] font-bold uppercase tracking-widest">Active Ward Monitoring</span>
                        </div>
                        <h2 className="text-5xl font-extrabold text-[#004983] tracking-tighter font-headline mb-3">Patient Registry</h2>
                        <p className="text-on-surface-variant font-medium text-lg max-w-xl">
                            Managing real-time admissions and ward throughput for <span className="text-[#004983] font-bold">Central Facility</span>.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center bg-[#edeeef] p-1.5 rounded-2xl shadow-inner">
                            <button className="px-6 py-2.5 text-xs font-bold bg-white rounded-xl shadow-sm text-[#004983] transition-all">Live Flux</button>
                            <button className="px-6 py-2.5 text-xs font-bold text-on-surface-variant hover:text-[#004983] transition-colors">Archive</button>
                        </div>
                        <button className="flex items-center gap-3 px-6 py-3.5 bg-white border border-outline-variant/30 rounded-2xl hover:bg-[#f8f9fa] transition-all font-bold text-sm shadow-sm">
                            <span className="material-symbols-outlined text-xl">filter_list</span>
                            <span className="tracking-tight text-on-surface">Refine Matrix</span>
                        </button>
                    </div>
                </header>

                {/* Stats Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <StatBento 
                        title="Total Admitted" 
                        value="142" 
                        icon="groups" 
                        badge="+4 Today" 
                        badgeColor="bg-[#b6ebff] text-[#004e60]" 
                        bgColor="bg-[#d3e4ff]" 
                        iconColor="text-[#004983]" 
                    />
                    <StatBento 
                        title="Discharge Ready" 
                        value="28" 
                        icon="logout" 
                        badge="12 Pending" 
                        badgeColor="bg-[#d4e4f6] text-[#576675]" 
                        bgColor="bg-[#d4e4f6]" 
                        iconColor="text-[#51606f]" 
                    />
                    <StatBento 
                        title="Critical Status" 
                        value="07" 
                        icon="vital_signs" 
                        badge="High Alert" 
                        badgeColor="bg-red-50 text-red-600" 
                        bgColor="bg-[#ffdad6]" 
                        iconColor="text-[#ba1a1a]" 
                    />
                </div>

                {/* Admissions Feed */}
                <section>
                    <div className="flex items-center justify-between mb-8 px-2">
                        <h3 className="text-2xl font-extrabold text-[#191c1d] font-headline flex items-center gap-3">
                            <span className="material-symbols-outlined text-[#004983] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>assignment</span>
                            Active Admissions Feed
                        </h3>
                        <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Synchronized: Just now</span>
                    </div>

                    <div className="space-y-6 max-h-[900px] overflow-y-auto pr-4 custom-scrollbar">
                        {filteredPatients.length > 0 ? (
                            filteredPatients.map(patient => (
                                <PatientCard key={patient.id} patient={patient} />
                            ))
                        ) : (
                            <div className="p-20 text-center bg-white rounded-[3rem] border border-dashed border-outline-variant/30">
                                <span className="material-symbols-outlined text-6xl text-outline/30 mb-4">search_off</span>
                                <p className="text-on-surface-variant font-bold">No active admissions match your query.</p>
                            </div>
                        )}
                        
                        {/* Static Demonstrative Cards for Fidelity */}
                        <PatientCard patient={{ name: 'Arthur Morgan', status: 'critical', id: 'px99281' }} />
                        <PatientCard patient={{ name: 'Sarah Jenkins', status: 'admitted', id: 'px99275' }} />
                        <PatientCard patient={{ name: 'David Ross', status: 'Observation', id: 'px99302' }} />
                    </div>
                </section>

                {/* Floating Action Area */}
                <div className="fixed bottom-12 right-12 flex flex-col items-end gap-6 z-[100]">
                    <div className="bg-white/80 backdrop-blur-xl px-6 py-4 rounded-full border border-outline-variant/20 shadow-2xl flex items-center gap-3 mb-2 animate-pulse">
                        <div className="w-2.5 h-2.5 bg-[#004983] rounded-full"></div>
                        <p className="text-xs font-extrabold text-[#004983] tracking-widest uppercase">3 BEDS AVAILABLE IN 4B</p>
                    </div>
                    <button className="horizon-gradient text-white px-10 py-6 rounded-full shadow-2xl shadow-[#004983]/30 flex items-center gap-4 transition-all hover:scale-105 active:scale-95 group border-2 border-white/20">
                        <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-90">add_circle</span>
                        <span className="text-xl font-extrabold tracking-tight font-headline">Admit New Patient</span>
                    </button>
                </div>
                
                {/* Tonal Decorative Gradient */}
                <div className="fixed top-0 right-0 w-1/3 h-screen bg-gradient-to-l from-[#004983]/[0.03] to-transparent pointer-events-none z-0"></div>
            </div>
        </DashboardLayout>
    );
};

export default PatientManagement;
