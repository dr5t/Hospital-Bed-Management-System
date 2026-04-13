import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';

const BedGridView = () => {
    const beds = [
        { id: 'GM-302', status: 'Occupied', floor: '3', wing: 'B', patient: 'Robert J. Wilson', initials: 'RJ', time: '14h 22m', color: 'error' },
        { id: 'GM-304', status: 'Available', floor: '3', wing: 'B', color: 'tertiary' },
        { id: 'GM-305', status: 'Cleaning', floor: '3', wing: 'B', progress: 65, color: 'secondary' },
        { id: 'GM-308', status: 'Occupied', floor: '3', wing: 'A', patient: 'Elena Lopez', initials: 'EL', time: '2d 04h', color: 'error' },
        { id: 'GM-309', status: 'Maintenance', floor: '3', wing: 'A', issue: 'Hardware Issue: Pump Fail', color: 'outline', maintenance: true },
        { id: 'GM-312', status: 'Occupied', floor: '3', wing: 'C', patient: 'Mark T. Simmons', initials: 'MT', time: '05h 10m', color: 'error' },
        { id: 'GM-314', status: 'Available', floor: '3', wing: 'C', color: 'tertiary' },
        { id: 'GM-401', status: 'Occupied', floor: '4', wing: 'A', patient: 'Sarah Connor', initials: 'SC', time: '12h 45m', color: 'error' },
    ];

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Header Section with Stats */}
                <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-4 text-left">
                    <div>
                        <h1 className="text-4xl font-extrabold text-primary tracking-tighter mb-4 font-headline uppercase">Bed Inventory</h1>
                        <div className="flex items-center gap-4">
                            <span className="px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">General Medicine</span>
                            <p className="text-on-surface-variant font-medium text-sm">Showing <span className="text-primary font-black">142</span> total operational units.</p>
                        </div>
                    </div>
                    
                    {/* Summary Bento */}
                    <div className="flex gap-4">
                        {[
                            { label: 'Available', val: '38', color: 'tertiary' },
                            { label: 'Occupied', val: '94', color: 'error' },
                            { label: 'Turnover', val: '10', color: 'secondary' },
                        ].map((stat, i) => (
                            <div key={i} className={`bg-white p-5 rounded-[2rem] shadow-xl shadow-blue-900/5 border-b-4 border-${stat.color} min-w-[150px] transition-all hover:translate-y-[-2px]`}>
                                <p className="text-[10px] uppercase font-black text-on-surface-variant opacity-60 mb-2 tracking-widest">{stat.label}</p>
                                <p className={`text-3xl font-black font-headline tracking-tighter text-${stat.color}`}>{stat.val}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Filter Bar */}
                <div className="bg-surface-container-low/50 backdrop-blur-md rounded-[2.5rem] p-5 border border-white/60 flex flex-wrap items-center justify-between gap-8 shadow-inner">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="relative group">
                            <select className="appearance-none bg-white border-none pl-12 pr-12 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant focus:ring-4 focus:ring-primary/10 cursor-pointer shadow-sm min-w-[220px]">
                                <option>All Wards</option>
                                <option>Emergency (ER)</option>
                                <option>Intensive Care (ICU)</option>
                                <option>Surgery Ward</option>
                                <option selected>General Medicine</option>
                            </select>
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60">location_on</span>
                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none">expand_more</span>
                        </div>
                        
                        <div className="flex bg-surface-container rounded-2xl p-1.5 shadow-inner">
                            <button className="px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all bg-white text-primary shadow-lg">All</button>
                            <button className="px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-white/50 transition-all">Available</button>
                            <button className="px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-white/50 transition-all">Occupied</button>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="flex items-center bg-surface-container-highest/30 rounded-2xl p-1.5">
                            <button className="p-2.5 bg-white rounded-xl text-primary shadow-lg transition-all">
                                <span className="material-symbols-outlined block">grid_view</span>
                            </button>
                            <button className="p-2.5 text-outline hover:text-primary transition-all">
                                <span className="material-symbols-outlined block">list</span>
                            </button>
                        </div>
                        <button className="bg-primary text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                            <span className="material-symbols-outlined text-lg">tune</span>
                            Advanced 
                        </button>
                    </div>
                </div>

                {/* Bed Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
                    {beds.map((bed, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className={`bg-white rounded-[2.5rem] p-8 relative overflow-hidden transition-all hover:translate-y-[-8px] hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] border border-outline-variant/5 group ${bed.maintenance ? 'opacity-70 grayscale-[0.4]' : ''}`}
                        >
                            <div className="absolute top-0 right-0 p-6">
                                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-transparent ${
                                    bed.status === 'Occupied' ? 'bg-error-container text-error' : 
                                    bed.status === 'Available' ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' :
                                    bed.status === 'Cleaning' ? 'bg-secondary-container text-secondary' :
                                    'bg-surface-container-high text-on-surface-variant'
                                }`}>
                                    {bed.status}
                                </div>
                            </div>
                            
                            <div className="mb-8 text-left">
                                <h3 className="text-4xl font-black font-headline text-primary tracking-tighter leading-none mb-2">{bed.id}</h3>
                                <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.2em] opacity-50">Floor {bed.floor} • Wing {bed.wing}</p>
                            </div>

                            {bed.patient ? (
                                <div className="flex items-center gap-4 pt-6 border-t border-slate-50 text-left">
                                    <div className="w-12 h-12 rounded-[1rem] bg-secondary-container flex items-center justify-center text-secondary font-black text-sm shadow-inner group-hover:rotate-6 transition-transform">
                                        {bed.initials}
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-on-surface font-headline tracking-tight">{bed.patient}</p>
                                        <div className="flex items-center gap-1.5 mt-1.5 opacity-60">
                                            <span className="material-symbols-outlined text-[14px] text-primary">schedule</span>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant">{bed.time} since adm.</span>
                                        </div>
                                    </div>
                                </div>
                            ) : bed.status === 'Cleaning' ? (
                                <div className="pt-6 border-t border-slate-50 text-left">
                                    <div className="flex justify-between items-center mb-3">
                                        <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Hygiene Cycle</p>
                                        <p className="text-[10px] font-black text-on-surface-variant">{bed.progress}%</p>
                                    </div>
                                    <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden border border-outline-variant/10 shadow-inner">
                                        <div className="bg-secondary h-full shadow-[0_0_12px_rgba(81,96,111,0.5)]" style={{ width: `${bed.progress}%` }}></div>
                                    </div>
                                </div>
                            ) : bed.status === 'Available' ? (
                                <div className="flex flex-col items-center justify-center h-[72px] border-t border-slate-50 border-dashed group-hover:bg-primary/5 transition-all rounded-[1.5rem]">
                                    <p className="text-[10px] font-black text-tertiary uppercase tracking-[0.25em] animate-pulse">Ready for Intake</p>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3 pt-6 border-t border-slate-50 text-left">
                                    <span className="material-symbols-outlined text-error text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                                    <p className="text-[9px] font-black text-error uppercase tracking-widest leading-tight">{bed.issue}</p>
                                </div>
                            )}

                            {/* Action Overlay */}
                            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                <div className="bg-white px-6 py-3 rounded-2xl shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">View Details</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    
                    {/* Add Bed Placeholder */}
                    <button className="border-4 border-dashed border-slate-200 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-white hover:shadow-2xl transition-all group overflow-hidden relative">
                        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all shadow-sm">
                            <span className="material-symbols-outlined text-3xl">add</span>
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] group-hover:text-primary transition-all">Add Unit</p>
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>
                </div>
            </div>

            {/* Floating Telemetry Hub */}
            <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-6">
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-primary/90 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/20 shadow-2xl shadow-primary/30 text-left flex items-center gap-6 group hover:translate-y-[-4px] transition-transform cursor-pointer"
                >
                    <div className="bg-white/10 p-4 rounded-2xl">
                        <span className="material-symbols-outlined text-white text-3xl animate-pulse">hub</span>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-on-primary-container uppercase tracking-widest mb-1 opacity-80">Shift Summary</p>
                        <p className="text-white text-xl font-black font-headline tracking-tight">4 Critical Transits</p>
                    </div>
                </motion.div>
                
                <button className="w-20 h-20 bg-primary text-white rounded-full shadow-[0_20px_40px_rgba(0,73,131,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <span className="material-symbols-outlined text-4xl font-bold relative z-10">add_box</span>
                </button>
            </div>
        </DashboardLayout>
    );
};

export default BedGridView;
