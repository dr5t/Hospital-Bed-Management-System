import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, colorClass }) => (
    <div className="bg-surface-container-lowest p-6 rounded-xl border border-transparent flex flex-col justify-between h-32 shadow-sm">
        <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em]">{label}</span>
        <span className={`text-3xl font-manrope font-black ${colorClass}`}>{value}</span>
    </div>
);

const AuditLogs = () => {
    const logs = [
        {
            date: "Oct 24, 2023",
            time: "09:42:15 AM",
            user: "Dr. Smith",
            userId: "CF-9021",
            action: "Bed Assignment",
            entity: "Patient A → Bed 101",
            location: "Surgical Ward - Wing B",
            ip: "192.168.1.104",
            type: "tertiary"
        },
        {
            date: "Oct 24, 2023",
            time: "09:15:02 AM",
            user: "Admin (Root)",
            userId: "CF-0001",
            action: "Facility Approval",
            entity: "St. Jude Medical Center",
            location: "Status: ACTIVE",
            ip: "10.0.42.19",
            type: "primary"
        },
        {
            date: "Oct 23, 2023",
            time: "11:58:44 PM",
            user: "Nurse Miller",
            userId: "CF-3304",
            action: "Critical Access",
            entity: "Controlled Substance Cabinet",
            location: "Access Log: SUCCESSFUL",
            ip: "172.16.254.1",
            type: "error"
        },
        {
            date: "Oct 23, 2023",
            time: "04:22:10 PM",
            user: "Dr. Taylor Wong",
            userId: "CF-1288",
            action: "Record Update",
            entity: "Patient J. Doe",
            location: "Diagnosis Field Modified",
            ip: "192.168.1.55",
            type: "secondary"
        }
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Summary Horizon Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard label="Total Events" value="12,842" colorClass="text-primary" />
                <StatCard label="Active Admins" value="08" colorClass="text-primary" />
                <StatCard label="Critical Alerts" value="03" colorClass="text-error" />
                <StatCard label="Storage Status" value="92%" colorClass="text-tertiary" />
            </div>

            {/* Main Audit Table Section */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/10">
                    <div>
                        <h3 className="font-manrope font-black text-xl text-primary tracking-tight">System Activity Journal</h3>
                        <p className="text-on-surface-variant text-sm font-medium">Real-time oversight of cross-platform clinical actions</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="bg-surface-container-highest px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-200 transition-all active:scale-95">
                            <span className="material-symbols-outlined text-sm">filter_list</span>
                            Filter
                        </button>
                        <button className="horizon-gradient text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/20 transition-all active:scale-95">
                            <span className="material-symbols-outlined text-sm">download</span>
                            Export CSV
                        </button>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low/50 text-on-surface-variant text-[10px] uppercase tracking-[0.2em] font-black">
                                <th className="px-6 py-4">Timestamp</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Action Type</th>
                                <th className="px-6 py-4 text-right">Entity Affected</th>
                                <th className="px-6 py-4">IP Address</th>
                                <th className="px-6 py-4 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/10">
                            {logs.map((log, index) => (
                                <motion.tr 
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="hover:bg-surface-container-lowest transition-colors group cursor-default"
                                >
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <div className="text-sm font-manrope font-bold text-on-surface">{log.date}</div>
                                        <div className="text-[10px] text-on-surface-variant/70 font-bold uppercase">{log.time}</div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-[10px] font-black">
                                                {log.user.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold">{log.user}</div>
                                                <div className="text-[10px] text-on-surface-variant/70 font-bold uppercase">{log.userId}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                            log.type === 'tertiary' ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' :
                                            log.type === 'primary' ? 'bg-primary-fixed text-on-primary-fixed-variant' :
                                            log.type === 'error' ? 'bg-error-container text-error' :
                                            'bg-secondary-container text-on-secondary-container'
                                        }`}>
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="text-sm font-bold text-primary">{log.entity}</div>
                                        <div className="text-[10px] text-on-surface-variant/70 font-bold">{log.location}</div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <code className="text-xs font-mono text-on-surface-variant/60 bg-surface-container-low px-2 py-1 rounded-md">{log.ip}</code>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <button className="text-slate-400 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">open_in_new</span>
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination */}
                <div className="px-6 py-4 flex items-center justify-between border-t border-outline-variant/10">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Showing 1 to 4 of 1,284 entries</span>
                    <div className="flex gap-1">
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 transition-colors text-slate-500">
                            <span className="material-symbols-outlined text-sm">chevron_left</span>
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-[10px] font-black shadow-lg shadow-primary/20">1</button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 transition-colors text-[10px] font-bold text-slate-600">2</button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 transition-colors text-[10px] font-bold text-slate-600">3</button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 transition-colors text-slate-500">
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Bento Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 horizon-gradient p-10 rounded-3xl text-white relative overflow-hidden shadow-2xl shadow-primary/20">
                    <div className="relative z-10">
                        <h4 className="font-manrope font-black text-3xl mb-3 tracking-tighter">Automated Compliance Monitoring</h4>
                        <p className="text-blue-100/80 text-sm leading-relaxed max-w-md font-medium">
                            Our system automatically scans audit logs for irregular access patterns to ensure HIPAA compliance. Any suspicious activity is flagged in real-time for institutional security review.
                        </p>
                        <button className="mt-8 bg-white text-primary px-8 py-3 rounded-xl font-black text-sm hover:translate-y-[-2px] transition-all shadow-xl active:scale-95">
                            Review Security Policy
                        </button>
                    </div>
                    <div className="absolute right-[-5%] top-[-10%] opacity-10 rotate-[15deg]">
                        <span className="material-symbols-outlined text-[240px]" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
                    </div>
                </div>
                
                <div className="bg-surface-container-high/40 p-10 rounded-3xl border-2 border-dashed border-outline-variant/30 flex flex-col justify-center items-center text-center group">
                    <div className="w-20 h-20 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-tertiary mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-tertiary/10">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    </div>
                    <h4 className="font-manrope font-black text-xl text-primary mb-2 tracking-tight">Audit Insights</h4>
                    <p className="text-on-surface-variant text-sm font-medium mb-8">Let AI summarize last week's critical system changes.</p>
                    <button className="w-full py-4 bg-tertiary text-white rounded-xl font-bold text-sm hover:opacity-95 shadow-lg shadow-tertiary/20 transition-all active:scale-95">
                        Generate AI Report
                    </button>
                </div>
            </div>

            {/* Bottom Alert */}
            <div className="bg-error-container/20 border-l-4 border-error p-5 rounded-r-2xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error animate-pulse">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                    </div>
                    <div>
                        <p className="text-sm font-black text-on-error-container tracking-tight">System Notice</p>
                        <p className="text-xs font-medium text-on-error-container/70">Log rotation is scheduled in 2 hours. Ensure all pending exports are completed.</p>
                    </div>
                </div>
                <button className="text-error font-black text-[10px] uppercase tracking-[0.2em] hover:underline px-4">Dismiss</button>
            </div>
        </div>
    );
};

export default AuditLogs;
