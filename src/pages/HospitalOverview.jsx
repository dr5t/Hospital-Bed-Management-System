import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';

const HospitalOverview = () => {
    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Hero Stats: Bento Grid */}
                <section className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-900/5 flex flex-col justify-between min-h-[200px] border border-white/60 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -mr-24 -mt-24 group-hover:scale-110 transition-transform"></div>
                        <div className="relative z-10">
                            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] opacity-60">Facility Status</span>
                            <h2 className="text-5xl font-black mt-3 text-primary font-headline tracking-tighter uppercase leading-none">Nominal Operations</h2>
                        </div>
                        <div className="flex items-center gap-3 text-tertiary font-black text-[10px] uppercase tracking-widest relative z-10">
                            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            <span>All clinical systems synchronized</span>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60 text-left"
                    >
                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] opacity-60">Capacity Load</span>
                        <div className="mt-4 flex items-end gap-3">
                            <span className="text-5xl font-black font-headline tracking-tighter text-on-surface">84%</span>
                            <span className="text-error font-black text-[10px] mb-2 tracking-widest uppercase flex items-center gap-0.5">↑ 4.2%</span>
                        </div>
                        <div className="w-full bg-surface-container-highest h-2 rounded-full mt-8 overflow-hidden border border-outline-variant/10 shadow-inner">
                            <motion.div 
                                initial={{ width: '0%' }}
                                animate={{ width: '84%' }}
                                transition={{ duration: 1.5 }}
                                className="bg-primary h-full relative"
                            >
                                <div className="absolute inset-x-0 top-0 h-0.5 bg-white/30"></div>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60 text-left"
                    >
                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] opacity-60">Mean ER Wait</span>
                        <div className="mt-4 flex items-end gap-3">
                            <span className="text-5xl font-black font-headline tracking-tighter text-on-surface">22</span>
                            <span className="text-on-surface-variant font-black text-[10px] mb-2 tracking-widest uppercase opacity-60">minutes</span>
                        </div>
                        <div className="mt-8 flex items-center justify-between">
                            <span className="text-tertiary font-black text-[10px] uppercase tracking-widest">Target: 30m</span>
                            <div className="w-10 h-1 bg-tertiary rounded-full shadow-[0_0_8px_rgba(0,104,128,0.4)]"></div>
                        </div>
                    </motion.div>
                </section>

                {/* Main Analytics Area: Asymmetric Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Occupancy Chart Card */}
                    <div className="lg:col-span-2 space-y-10 text-left">
                        <section className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/5 border border-white/60">
                            <div className="flex justify-between items-center mb-12">
                                <div>
                                    <h3 className="text-3xl font-black font-headline text-primary tracking-tighter uppercase leading-none">Intensity Trends</h3>
                                    <p className="text-on-surface-variant font-medium text-sm mt-1">7-day rolling average vs peak resource load.</p>
                                </div>
                                <div className="flex bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant/5">
                                    <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-primary shadow-lg">Week</button>
                                    <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-white/50 transition-all">Month</button>
                                </div>
                            </div>
                            
                            {/* Chart Placeholder */}
                            <div className="h-72 flex items-end justify-between gap-10 px-4">
                                {[
                                    { day: 'Mon', h1: '70%', h2: '60%' },
                                    { day: 'Tue', h1: '80%', h2: '65%' },
                                    { day: 'Wed', h1: '95%', h2: '80%' },
                                    { day: 'Thu', h1: '60%', h2: '70%' },
                                    { day: 'Fri', h1: '85%', h2: '90%' },
                                    { day: 'Sat', h1: '40%', h2: '40%', dashed: true },
                                    { day: 'Sun', h1: '30%', h2: '35%', dashed: true },
                                ].map((bar, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                        <div className={`w-full bg-primary/10 rounded-2xl h-full relative overflow-hidden transition-all group-hover:bg-primary/20 ${bar.dashed ? 'border-2 border-dashed border-primary/20' : ''}`}>
                                            <motion.div 
                                                initial={{ height: '0%' }}
                                                animate={{ height: bar.h1 }}
                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                className="absolute bottom-0 w-full bg-primary/40 rounded-t-xl"
                                            />
                                            <motion.div 
                                                initial={{ height: '0%' }}
                                                animate={{ height: bar.h2 }}
                                                transition={{ duration: 1, delay: i * 0.1 + 0.2 }}
                                                className="absolute bottom-0 w-full bg-primary rounded-t-xl shadow-[0_-4px_12px_rgba(0,73,131,0.2)]"
                                            />
                                        </div>
                                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">{bar.day}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Ward Heatmap */}
                        <section className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/5 border border-white/60">
                            <h3 className="text-2xl font-black font-headline text-primary tracking-tighter uppercase mb-8">Clinical Saturation Heatmap</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {[
                                    { name: 'ICU-A', load: 98, color: 'error' },
                                    { name: 'PEDIATRICS', load: 62, color: 'tertiary' },
                                    { name: 'ONCOLOGY', load: 85, color: 'primary' },
                                    { name: 'CARDIOLOGY', load: 79, color: 'primary' },
                                ].map((ward, i) => (
                                    <div key={i} className={`p-6 rounded-[2rem] bg-surface-container-low border-l-8 border-${ward.color} shadow-sm transition-all hover:scale-[1.05] cursor-default`}>
                                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">{ward.name}</span>
                                        <div className="text-4xl font-black font-headline tracking-tighter mt-2 text-on-surface">{ward.load}%</div>
                                        <div className={`mt-4 h-1.5 w-full bg-${ward.color} rounded-full opacity-30`}></div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Live Feed & Actions Panel */}
                    <div className="space-y-10 text-left">
                        {/* Quick Command Hub */}
                        <section className="bg-primary p-10 rounded-[3rem] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                            <h3 className="text-2xl font-black font-headline tracking-tight uppercase mb-8 relative z-10">Command Hub</h3>
                            <div className="space-y-4 relative z-10">
                                {[
                                    { label: 'Adjust Staffing', icon: 'groups' },
                                    { label: 'Protocol Override', icon: 'key' },
                                ].map((action, i) => (
                                    <button key={i} className="w-full py-5 px-8 rounded-2xl bg-white/10 hover:bg-white/20 transition-all flex items-center justify-between group/btn border border-white/5 active:scale-95">
                                        <div className="flex items-center gap-4">
                                            <span className="material-symbols-outlined opacity-60">{action.icon}</span>
                                            <span className="text-xs font-black uppercase tracking-widest">{action.label}</span>
                                        </div>
                                        <span className="material-symbols-outlined text-lg opacity-40 group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                ))}
                                <button className="w-full mt-4 py-6 px-8 rounded-2xl bg-white text-error font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl hover:bg-error-container hover:text-white transition-all active:scale-95">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>emergency</span>
                                    Initiate Protocol
                                </button>
                            </div>
                        </section>

                        {/* Live Activity Telemetry */}
                        <section className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/5 border border-white/60">
                            <h3 className="text-xl font-black font-headline text-primary tracking-tighter uppercase mb-8">Live Telemetry</h3>
                            <div className="space-y-8">
                                {[
                                    { title: 'Patient Intake', sub: 'Ward ICU-A • ID: #99281', time: '2 mins ago', icon: 'login', color: 'tertiary' },
                                    { title: 'Emergency Clearance', sub: 'Cardiac Wing • ID: #44012', time: '14 mins ago', icon: 'logout', color: 'error' },
                                    { title: 'Shift Rotation', sub: 'Dr. Aris Thorne • L4', time: '45 mins ago', icon: 'assignment', color: 'primary' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-5 items-start relative group cursor-pointer transition-all hover:translate-x-1">
                                        <div className={`bg-${item.color}/10 p-3 rounded-2xl text-${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-on-surface font-headline leading-none">{item.title}</p>
                                            <p className="text-[10px] font-bold text-on-surface-variant mt-2 opacity-60 uppercase tracking-widest">{item.sub}</p>
                                            <span className="text-[9px] font-black text-outline mt-3 block uppercase tracking-[0.2em] italic opacity-40">{item.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-10 py-4 border-2 border-outline-variant/20 text-outline font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-surface-container-low transition-all active:scale-95 shadow-sm">
                                Export Systems Log
                            </button>
                        </section>
                    </div>
                </div>

                {/* Resource Management Matrix */}
                <section className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/5 border border-white/60 text-left">
                    <div className="p-10 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h3 className="text-3xl font-black font-headline text-primary tracking-tighter uppercase">Resource Allocation Matrix</h3>
                            <p className="text-on-surface-variant font-medium text-sm mt-1">Cross-departmental material and personnel distribution.</p>
                        </div>
                        <div className="flex gap-4">
                            {[
                                { label: 'Oxygen: High', dot: 'bg-tertiary shadow-[0_0_10px_rgba(0,104,128,0.4)]' },
                                { label: 'PPE: Low', dot: 'bg-error shadow-[0_0_10px_rgba(186,26,26,0.4)]' },
                            ].map((badge, i) => (
                                <div key={i} className="flex items-center gap-3 bg-surface-container-low px-6 py-2.5 rounded-full border border-outline-variant/5">
                                    <span className={`w-2.5 h-2.5 rounded-full ${badge.dot}`}></span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface">{badge.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-surface-container-low/50 text-outline text-[10px] font-black uppercase tracking-[0.3em]">
                                    <th className="px-10 py-6">Operational Center</th>
                                    <th className="px-10 py-6">Engagement Status</th>
                                    <th className="px-10 py-6">Available Units</th>
                                    <th className="px-10 py-6">Tactical Efficiency</th>
                                    <th className="px-10 py-6 text-right">Horizon Authority</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-outline-variant/5">
                                {[
                                    { name: 'Radiology Annex', level: 'Basement Level G', status: 'ACTIVE', personnel: '12 / 15', eff: 92, color: 'tertiary', icon: 'bolt' },
                                    { name: 'Emergency Group', level: 'North Entrance', status: 'CRITICAL', personnel: '48 / 40', eff: 64, color: 'error', icon: 'warning' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-surface-container-lowest transition-colors group">
                                        <td className="px-10 py-8">
                                            <div className="font-black text-on-surface font-headline tracking-tight text-lg leading-none">{row.name}</div>
                                            <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mt-2 opacity-40">{row.level}</div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className={`inline-flex items-center gap-2.5 bg-${row.color}-container/20 text-${row.color} px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-transparent`}>
                                                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>{row.icon}</span>
                                                {row.status}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 font-black font-headline text-xl tracking-tighter text-on-surface opacity-80">{row.personnel}</td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-32 bg-surface-container-highest h-2 rounded-full overflow-hidden border border-outline-variant/10 shadow-inner">
                                                    <motion.div 
                                                        initial={{ width: '0%' }}
                                                        animate={{ width: `${row.eff}%` }}
                                                        className={`bg-${row.color === 'error' ? 'error' : 'primary'} h-full shadow-sm`}
                                                    />
                                                </div>
                                                <span className="text-xs font-black font-headline text-on-surface">{row.eff}%</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <button className="text-primary font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary/5 px-6 py-2 rounded-xl transition-all">Reallocate</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
};

export default HospitalOverview;
