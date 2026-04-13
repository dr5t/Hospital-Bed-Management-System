import React from 'react';
import { motion } from 'framer-motion';

const SummaryCard = ({ label, value, colorClass }) => (
    <div className="bg-surface-container-lowest p-6 rounded-2xl border border-transparent flex flex-col justify-between h-32 shadow-sm group hover:shadow-md transition-shadow">
        <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
        <div className="flex items-baseline gap-2">
            <span className={`text-4xl font-manrope font-black ${colorClass}`}>{value}</span>
            <div className={`w-1 h-1 rounded-full ${colorClass} animate-pulse`}></div>
        </div>
    </div>
);

const MaintenanceQueue = () => {
    const queue = [
        {
            bed: "Bed 104-A",
            ward: "Cardiac Care Unit",
            status: "In Progress",
            priority: "High",
            assigned: "Staff C. Miller",
            timeElapsed: "14m",
            statusColor: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
            priorityColor: "bg-error-container/20 text-error border-error/10"
        },
        {
            bed: "Bed 302-B",
            ward: "General Surgery",
            status: "Pending",
            priority: "Medium",
            assigned: "Staff J. Doe",
            timeElapsed: "05m",
            statusColor: "bg-primary-fixed text-on-primary-fixed-variant",
            priorityColor: "bg-tertiary-fixed/20 text-tertiary border-tertiary/10"
        },
        {
            bed: "Bed 201-C",
            ward: "Pediatric Ward",
            status: "Urgent Repair",
            priority: "Critical",
            assigned: "Eng. T. Vance",
            timeElapsed: "32m",
            statusColor: "bg-error-container text-error",
            priorityColor: "bg-error-container/40 text-error border-error/20 font-black"
        },
        {
            bed: "Bed 405-D",
            ward: "Maternity Wing",
            status: "Cleaning",
            priority: "Low",
            assigned: "Staff S. Lee",
            timeElapsed: "02m",
            statusColor: "bg-secondary-container text-on-secondary-container",
            priorityColor: "bg-surface-container-high text-on-surface-variant/70 border-outline-variant/10"
        }
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header & Primary Action */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="font-manrope font-black text-3xl text-primary tracking-tighter">Maintenance Queue</h2>
                    <p className="text-on-surface-variant mt-1 font-bold text-sm uppercase tracking-widest opacity-70">Facility Logistics Hub • Oct 24, 2023</p>
                </div>
                <div className="flex gap-4">
                    <button className="bg-surface-container-high px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest border border-outline-variant/10 hover:bg-slate-200 transition-all active:scale-95 shadow-sm">
                        Schedule Repair
                    </button>
                    <button className="horizon-gradient text-white px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                        Request Turnover
                    </button>
                </div>
            </div>

            {/* Statistics Horizon Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <SummaryCard label="Active Turnovers" value="14" colorClass="text-primary" />
                <SummaryCard label="Pending Repairs" value="06" colorClass="text-tertiary" />
                <SummaryCard label="Avg. Response" value="08m" colorClass="text-primary" />
                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 flex flex-col justify-between h-32 relative overflow-hidden group">
                    <span className="text-primary text-[10px] font-black uppercase tracking-[0.2em] relative z-10">System Efficiency</span>
                    <span className="text-4xl font-manrope font-black text-primary relative z-10">92%</span>
                    <div className="absolute right-[-10%] bottom-[-10%] opacity-10 rotate-[-15deg] transition-transform group-hover:rotate-0">
                        <span className="material-symbols-outlined text-[100px]" style={{ fontVariationSettings: "'FILL' 1" }}>skillet</span>
                    </div>
                </div>
            </div>

            {/* Main Queue Table Section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl shadow-blue-900/5 border border-outline-variant/10">
                <div className="p-8 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group">
                            <span className="material-symbols-outlined text-2xl group-hover:rotate-45 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>build_circle</span>
                        </div>
                        <div>
                            <h3 className="font-manrope font-black text-xl text-primary tracking-tight">Active Turnover Feed</h3>
                            <p className="text-xs font-medium text-on-surface-variant opacity-70">Real-time status tracking for institutional assets</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center bg-surface-container-low rounded-2xl p-1.5 shadow-inner">
                        <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest horizon-gradient text-white shadow-lg shadow-primary/20">All Active</button>
                        <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white transition-all">Urgent Only</button>
                        <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white transition-all">By Ward</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low/30 text-on-surface-variant text-[10px] font-black uppercase tracking-[0.2em]">
                                <th className="px-8 py-5">Bed Unit</th>
                                <th className="px-8 py-5">Institutional Ward</th>
                                <th className="px-8 py-5">Current Status</th>
                                <th className="px-8 py-5">Priority Level</th>
                                <th className="px-8 py-5">Assigned Staff</th>
                                <th className="px-8 py-5 text-right">Timer</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {queue.map((item, index) => (
                                <motion.tr 
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="hover:bg-surface-container-lowest transition-colors group cursor-pointer"
                                >
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-manrope font-black text-primary tracking-tight">{item.bed}</div>
                                        <div className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Asset #BED-4402</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-xs font-bold text-on-surface">{item.ward}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${item.statusColor}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className={`px-3 py-1 rounded-lg border text-[9px] font-black uppercase tracking-widest inline-block ${item.priorityColor}`}>
                                            {item.priority}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] font-black text-primary shadow-sm border border-white">
                                                {item.assigned.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span className="text-xs font-bold text-on-surface-variant">{item.assigned}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <span className="text-xs font-black font-manrope text-primary">{item.timeElapsed}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 bg-surface-container-low/20 border-t border-outline-variant/10 text-center">
                    <button className="text-[10px] font-black text-primary uppercase tracking-[0.3em] hover:underline hover:scale-105 transition-transform active:scale-95">Load Complete Operations Journal</button>
                </div>
            </div>

            {/* Maintenance Insights Bento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/10 flex flex-col justify-between">
                    <div>
                        <span className="p-2 bg-primary/10 rounded-xl inline-block mb-6">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                        </span>
                        <h4 className="font-manrope font-black text-2xl text-primary mb-3">Predictive Cleaning</h4>
                        <p className="text-sm font-medium text-on-surface-variant/80 leading-relaxed mb-8">AI suggests Ward 4 Beds will require immediate deep turnover in the next 45 minutes based on patient discharge velocity.</p>
                    </div>
                    <button className="w-full py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:bg-primary-container active:scale-95">Enable Auto-Queue</button>
                </div>
                
                <div className="md:col-span-2 bg-slate-900 rounded-3xl relative overflow-hidden group">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn9_350uI2n3r630F75-mX9J6pX-7U0-m8P-Lp9f-_Gj0Jz-_W_1E-iW_H-xI-l-sJ1E-iW_H-xI-l-sJ1E-iW_H-xI-l-sJ1E-iW_H-xI-l-sJ1E-iW_H-xI-l-sJ1E-iW_H-xI" 
                        alt="Hospital Facilities" 
                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                        data-alt="abstract artistic visualization of clean medical surfaces and diagnostic blue lighting in high resolution"
                    />
                    <div className="absolute inset-0 horizon-gradient opacity-60"></div>
                    <div className="relative z-10 p-12 h-full flex flex-col justify-between text-white">
                        <div>
                            <h4 className="font-manrope font-black text-4xl mb-4 tracking-tighter">Facility Asset Management</h4>
                            <p className="text-blue-100/80 font-medium leading-relaxed max-w-md">Our integrated system connects clinical discharge events directly with housekeeping and engineering work orders, reducing turnover time by 28%.</p>
                        </div>
                        <div className="flex gap-6 mt-12 pb-2">
                            <div className="flex flex-col">
                                <span className="text-3xl font-black font-manrope">842</span>
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Assets Monitored</span>
                            </div>
                            <div className="w-[1px] h-full bg-white/20"></div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-black font-manrope">100%</span>
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">SLA Compliance</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MaintenanceQueue;
