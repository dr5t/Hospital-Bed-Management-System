import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';

const SystemAdmin = () => {
    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-10">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
                    {[
                        { label: 'TOTAL SITES', val: '124', icon: 'apartment', color: 'primary', trend: '+12% vs last quarter', success: true },
                        { label: 'BED CAPACITY', val: '88.4%', icon: 'hotel', color: 'tertiary', progress: 88.4 },
                        { label: 'ACTIVE STAFF', val: '14.2k', icon: 'medical_services', color: 'secondary', sub: 'Live connectivity across 8 regions' },
                        { label: 'PENDING APPROVALS', val: '09', icon: 'notification_important', color: 'error', sub: 'Action required for expansion', alert: true },
                    ].map((metric, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`bg-white p-8 rounded-[2.5rem] border-b-8 border-${metric.color} shadow-xl shadow-blue-900/5 group hover:scale-[1.02] transition-transform cursor-pointer`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] opacity-60">{metric.label}</span>
                                <span className={`material-symbols-outlined text-${metric.color} text-2xl opacity-40 group-hover:opacity-100 transition-opacity`}>{metric.icon}</span>
                            </div>
                            <p className={`text-5xl font-black font-headline tracking-tighter text-${metric.color === 'primary' ? 'primary' : 'on-surface'}`}>{metric.val}</p>
                            {metric.trend && (
                                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-tertiary">
                                    <span className="material-symbols-outlined text-sm">trending_up</span>
                                    {metric.trend}
                                </div>
                            )}
                            {metric.progress && (
                                <div className="mt-6 h-2 w-full bg-surface-container-highest rounded-full overflow-hidden border border-outline-variant/5 shadow-inner">
                                    <div className="h-full bg-tertiary rounded-full shadow-sm" style={{ width: `${metric.progress}%` }}></div>
                                </div>
                            )}
                            {metric.sub && (
                                <p className={`mt-3 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60 ${metric.alert ? 'text-error' : ''}`}>{metric.sub}</p>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-12 gap-10">

                    <div className="col-span-12 lg:col-span-8 space-y-8 text-left">
                        <div className="flex justify-between items-end px-4">
                            <div>
                                <h2 className="text-3xl font-black font-headline text-primary tracking-tighter uppercase">Network Integration Requests</h2>
                                <p className="text-on-surface-variant font-medium text-sm mt-1">New hospital applications awaiting secure network onboarding.</p>
                            </div>
                            <button className="px-8 py-3 btn-neon-flow bg-primary text-white rounded-2xl shadow-xl shadow-primary/20">
                                View History
                            </button>
                        </div>

                        <div className="bg-white/70 backdrop-blur-md rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/5 border border-white/60">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-surface-container-low/50 text-outline text-[10px] font-black uppercase tracking-[0.25em]">
                                        <th className="px-8 py-6">Facility Identity</th>
                                        <th className="px-8 py-6">Operational Region</th>
                                        <th className="px-8 py-6">Classification</th>
                                        <th className="px-8 py-6 text-right">Horizon Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-container/50">
                                    {[
                                        { name: 'St. Jude Medical Center', id: '#MED-882-X', region: 'North Atlantic', type: 'General Acute', submitted: '2h ago', color: 'primary' },
                                        { name: 'Willow Creek Rehab', id: '#REH-114-B', region: 'Pacific South', type: 'Specialty', submitted: '5h ago', color: 'secondary' },
                                        { name: 'East Bay Trauma Hub', id: '#TRM-990-A', region: 'East Coast', type: 'Level 1 Trauma', submitted: '1d ago', color: 'tertiary' },
                                    ].map((req, i) => (
                                        <tr key={i} className="hover:bg-white transition-colors group cursor-pointer">
                                            <td className="px-8 py-7">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-${req.color} border border-outline-variant/10 group-hover:scale-110 transition-transform`}>
                                                        <span className="material-symbols-outlined text-2xl">local_hospital</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-on-surface font-headline tracking-tighter text-lg leading-none">{req.name}</p>
                                                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mt-1.5 opacity-40">License: {req.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-7 text-xs font-black uppercase tracking-widest text-on-surface-variant">{req.region}</td>
                                            <td className="px-8 py-7">
                                                <span className={`px-4 py-1.5 rounded-full bg-${req.color}-container/20 text-${req.color} text-[9px] font-black uppercase tracking-widest border border-transparent`}>
                                                    {req.type}
                                                </span>
                                            </td>
                                            <td className="px-8 py-7 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button className="btn-neon-flow bg-primary text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md">Approve</button>
                                                    <button className="btn-neon-flow bg-error-container text-error px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Deny</button>
                                                    <button className="btn-neon-flow bg-surface-container-high border border-outline-variant/30 text-primary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Update</button>
                                                    <button className="btn-neon-flow text-outline-variant hover:text-error px-3 py-2 rounded-xl text-[10px] flex items-center justify-center"><span className="material-symbols-outlined text-[16px]">delete</span></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-4 space-y-8 text-left">
                        <h2 className="text-3xl font-black font-headline text-primary tracking-tighter uppercase px-2">Active Network</h2>
                        <div className="relative bg-white/70 backdrop-blur-md border border-white/60 rounded-[3rem] h-[550px] overflow-hidden shadow-2xl shadow-blue-900/5 group">
                            <img
                                alt="Global Network"
                                className="w-full h-full object-cover grayscale opacity-30 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-40"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHMMW3OJ6_DRVZaPo3Yz26NaF-kItNaxQ89iT3FWpksadjqQzC--EAqzrrgm1W5KQ8Hw9KcLK-TRwGpzinkq0aRy6TyzcgVzjgVsbR9ISMUlTiac-nIiuMr_aZeDC06M4XjtKwt10y6CRYZUrGdox0_mcWbnoukkwkE5zAVY43UcrQ7xbmOvsTLY5w74NRdZHLN1S-W3pbWOIN3XlUw_SSCK-3UufjtB8hzzqZIsfD_FgGonlyNarcHhgqsb7azwtthQ0UKagzAgIb"
                            />

                            <div className="absolute inset-x-8 top-8 z-10">
                                <div className="bg-primary/90 backdrop-blur-xl p-5 rounded-[2rem] border border-white/20 shadow-2xl">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse shadow-[0_0_10px_rgba(0,73,131,0.5)]"></div>
                                        <span className="text-[10px] font-black text-white tracking-[0.2em] uppercase">Telemetry: 114 SITES ACTIVE</span>
                                    </div>
                                    <div className="flex -space-x-3 items-center">
                                        {[1,2,3].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-[#004983] bg-slate-200 overflow-hidden shadow-sm">
                                                <div className="w-full h-full bg-surface-container-high"></div>
                                            </div>
                                        ))}
                                        <div className="w-8 h-8 rounded-full border-2 border-[#004983] bg-tertiary text-[10px] flex items-center justify-center text-white font-black shadow-lg">+8</div>
                                        <p className="ml-4 text-[10px] font-black text-white/60 uppercase tracking-widest pl-2">Active Admin Hubs</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute inset-x-8 bottom-8 z-10 space-y-4">
                                <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-2xl">
                                    <p className="text-[10px] font-black text-primary mb-6 uppercase tracking-[0.3em] opacity-60">Continental Saturation</p>
                                    <div className="space-y-6">
                                        {[
                                            { label: 'AMERICAS', val: 92, color: 'bg-primary' },
                                            { label: 'EUROPE', val: 41, color: 'bg-tertiary' },
                                        ].map((region, i) => (
                                            <div key={i}>
                                                <div className="flex justify-between text-[11px] font-black mb-2 tracking-widest">
                                                    <span>{region.label}</span>
                                                    <span className="text-primary">{region.val}%</span>
                                                </div>
                                                <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden border border-outline-variant/10 shadow-inner">
                                                    <motion.div
                                                        initial={{ width: '0%' }}
                                                        animate={{ width: `${region.val}%` }}
                                                        className={`h-full ${region.color} rounded-full`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8 text-left">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-4">
                        <div>
                            <h2 className="text-3xl font-black font-headline text-primary tracking-tighter uppercase flex items-center gap-3">
                                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>badge</span>
                                Staff & Employee Management
                            </h2>
                            <p className="text-on-surface-variant font-medium text-sm mt-1">Manage network access, roles, and institutional assignments.</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="px-5 py-3 btn-neon-flow bg-tertiary-container/30 border border-tertiary/20 text-tertiary rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">key</span>
                                Generate Credentials
                            </button>
                            <button className="px-6 py-3 btn-neon-flow bg-primary text-white rounded-2xl shadow-xl shadow-primary/20 font-black text-[11px] uppercase tracking-widest flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">person_add</span>
                                Add Employee
                            </button>
                        </div>
                    </div>

                    <div className="bg-white/70 backdrop-blur-md rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/5 border border-white/60">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface-container-low/50 text-outline text-[10px] font-black uppercase tracking-[0.25em]">
                                    <th className="px-8 py-6">Staff Member</th>
                                    <th className="px-8 py-6">Facility Base</th>
                                    <th className="px-8 py-6">Clearance Level</th>
                                    <th className="px-8 py-6 text-right">Administrative Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container/50">
                                {[
                                    { name: 'Dr. Hardik Arora', title: 'Chief of Surgery', base: 'St. Jude Medical', role: 'Hospital Admin', color: 'primary' },
                                    { name: 'Hardik Upadhyay', title: 'Network Engineer', base: 'Core Systems', role: 'System Admin', color: 'error' },
                                    { name: 'Emily Rostova', title: 'Ward Supervisor', base: 'East Bay Trauma Hub', role: 'User', color: 'tertiary' },
                                ].map((emp, i) => (
                                    <tr key={i} className="hover:bg-white transition-colors group cursor-pointer">
                                        <td className="px-8 py-7">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full bg-${emp.color}-container flex items-center justify-center text-${emp.color} font-black text-sm uppercase`}>
                                                    {emp.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-on-surface font-headline tracking-tight text-base leading-none">{emp.name}</p>
                                                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1.5 opacity-60">{emp.title}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-7 text-xs font-black uppercase tracking-widest text-on-surface-variant">{emp.base}</td>
                                        <td className="px-8 py-7">
                                            <span className={`px-4 py-1.5 rounded-full bg-${emp.color}-container/40 text-${emp.color} text-[9px] font-black uppercase tracking-widest border border-transparent`}>
                                                {emp.role}
                                            </span>
                                        </td>
                                        <td className="px-8 py-7 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button className="btn-neon-flow bg-surface-container-high border border-outline-variant/30 text-primary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Edit</button>
                                                <button className="btn-neon-flow text-outline-variant hover:text-error px-3 py-2 rounded-xl text-[10px] flex items-center justify-center"><span className="material-symbols-outlined text-[16px]">delete</span></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-8 text-left">
                    <div className="flex items-center gap-4 px-4">
                        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
                        <h2 className="text-3xl font-black font-headline text-on-surface tracking-tighter uppercase">Authority Log</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { role: 'Access Audit', time: '14:22:01', note: 'Root access granted to Regional Admin (ID: 442)', meta: 'IP: 192.168.1.44 • Secure Tunnel', color: 'secondary' },
                            { role: 'System Alert', time: '12:05:44', note: 'Database latency detected in South Pacific Node', meta: 'Status: Self-healing protocol initiated', color: 'error', alert: true },
                            { role: 'Network Core', time: '09:15:20', note: 'Site "Central Mercy" successfully migrated to v4.2', meta: 'Duration: 12ms • All checks passed', color: 'tertiary' },
                        ].map((log, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 group text-left relative overflow-hidden"
                            >
                                <div className={`absolute left-0 top-0 w-2 h-full bg-${log.color} opacity-20 group-hover:opacity-100 transition-opacity`}></div>
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-${log.color}`}>{log.role}</span>
                                    <span className="text-[9px] font-black text-outline opacity-50 font-mono tracking-tighter">{log.time}</span>
                                </div>
                                <p className="text-base font-black text-on-surface font-headline tracking-tight mb-4">{log.note}</p>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">
                                     <span className="material-symbols-outlined text-sm">info</span>
                                     {log.meta}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default SystemAdmin;
