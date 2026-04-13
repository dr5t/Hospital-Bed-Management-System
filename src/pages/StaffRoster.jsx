import React from 'react';
import { motion } from 'framer-motion';

const MetricCard = ({ label, value, indicator, subtext, colorClass }) => (
    <div className="bg-surface-container-low rounded-2xl p-6 shadow-sm border border-outline-variant/10">
        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4">{label}</p>
        <div className="flex items-baseline gap-2">
            <span className={`font-manrope text-4xl font-black ${colorClass || 'text-primary'}`}>{value}</span>
            {indicator && <span className="material-symbols-outlined text-tertiary text-xl">{indicator}</span>}
        </div>
        {subtext && <p className="text-xs mt-2 text-on-surface-variant font-medium">{subtext}</p>}
    </div>
);

const StaffRoster = () => {
    const roster = [
        {
            name: "Dr. Julian Amar",
            role: "Head Resident",
            shift: "Main Shift",
            detail: "Surgery 4",
            color: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
            span: 4,
            offset: 0,
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuByWSxMquNqEI7j8PygjUYdidF9hJKqc6zbx-uMRp7yCyhjBfq0zCfv3kD5E8iT8yDXRhX8FvV2JmUtl0_yEKW2WlRRmd9JXDwFuGkvSaDcGqXqwNI7g5z95HKkbNICZN_Awcn-N1EuetZQsaFUnGHar20fdXMCl8Yuynic6yyXXLYgvyMjMC4jkQlFnGULrhsiV3kqiLQuWmeHjENeumLtrpkpry86bsjhqOvrUE6JxyK2UsPuMsbzeQfi7ADmS_TMXJv916a75kTK"
        },
        {
            name: "Sarah Jenkins",
            role: "Sr. Nurse / ICU",
            shift: "Critical Care",
            detail: "On-Call",
            color: "bg-secondary-container text-on-secondary-container",
            span: 5,
            offset: 1,
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp7GBvWMXCd_fjHL_vKQhFG5q3wP679TGbMMGMtNmOF0x0s_99RA3BnVX8qEfaEfVhxeM2H3PTQshfl2diS9VXHwoOPB1n6t1BkcqIJ1NT3RdmeKxJsAuUFg5O5cbKiMuRfS-ZrhpIHnlnURLW7sYOB8Oap6yf7vVZAyYp2mzx-xV4yaKzNBf-If26_eDAbGsGo2PUrq9T1zjhKIL2TvMCEEliXyK2lRCoDERTyMUrcgn_Ol04wlM3qc0FIG9VWmimsmw29V-0dk87"
        },
        {
            name: "Dr. Marcus Thorne",
            role: "Consultant",
            shift: "Emergency Lead",
            detail: "Review",
            color: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
            span: 4,
            offset: 3,
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2gIpygMbw50RmTNqy1qyHJXxDCVS8UYBskisC8MDlMQ3zHbYFn1gdr4Lflq89jgO27wV5gkvdgGBespTuiH9ufjFkmc1MXBBctxAZ7PF2NeFaxQNDnHdv9j3TuDGXnCZvM_jUVD1R2eeg_8mgruTcMPc4vSKyP8aCE9iQfTBZ7cvmR-1yRIPy8ESw9jAROkAfvR8JNIOCSO192EAZCH_Hm-FWUKI37HBSl933bBd9X4PHurodve1hm_67oTvwuc4x0KVOsN7B5NfM"
        }
    ];

    const floatStaff = [
        { name: "Riley Park", role: "Nurse (ICU Cert)", initial: "RP" },
        { name: "David Miller", role: "Resident", initial: "DM" },
        { name: "Anita Singh", role: "Nurse", initial: "AS" }
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header & Action Row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="font-manrope font-black text-3xl text-primary tracking-tighter">Staff Roster</h2>
                    <p className="text-on-surface-variant mt-1 font-bold text-sm uppercase tracking-widest opacity-70">Managing ICU Ward - North Wing - Oct 24, 2023</p>
                </div>
                <button className="horizon-gradient text-white px-8 py-3.5 rounded-2xl font-manrope font-black flex items-center gap-2 shadow-xl shadow-primary/20 scale-100 hover:scale-[1.02] transition-transform active:scale-95">
                    <span className="material-symbols-outlined text-xl">person_add</span>
                    Assign Shift
                </button>
            </div>

            {/* Ratios & Metrics Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <MetricCard 
                    label="Staff : Bed Ratio" 
                    value="1 : 4.2" 
                    indicator="trending_up" 
                    subtext="Optimal: 1:4.0" 
                />
                <MetricCard 
                    label="Occupancy Rate" 
                    value="88%" 
                    subtext={
                        <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-primary w-[88%] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"></div>
                        </div>
                    }
                />
                <div className="bg-surface-container-low rounded-2xl p-6 shadow-sm border border-outline-variant/10">
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4">Active Doctors</p>
                    <div className="flex items-baseline gap-2">
                        <span className="font-manrope text-4xl font-black text-on-surface">12</span>
                        <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest opacity-60">/ 14 scheduled</span>
                    </div>
                    <div className="flex -space-x-2 mt-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container-low overflow-hidden">
                                <img src={`https://lh3.googleusercontent.com/aida-public/AB6AXuACnTnT9zdWP0m3-JZ-fLYcP9H98jEr4uCSWOGjrqQNf-zOT6DPhGYG3IX3Rt_3WWCc6tBvVKzH0ZOKxstmKeAR002dzuPGNklChQX9_L9PXexJZGDCslDo161nMMNLHgkI6XFJPFp1kEHBqgBcI2zCu9ll1yUuCB1Htl7cyGiP6eJzL-IQ5R2vL7Kn9NCdcrill58DPGZyI0tJbB3zgGI9W2nG_6pw_3bQvlFlsmPQfOL9ycXyFVxCRcUoU8bhhkBXu29egJw0-Wi${i}`} alt="staff" className="w-full h-full object-cover" />
                            </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-surface-container-low bg-surface-container-highest flex items-center justify-center text-[10px] font-black text-primary">+9</div>
                    </div>
                </div>
                <div className="bg-error-container/20 rounded-2xl p-6 shadow-sm border border-error/10">
                    <p className="text-[10px] font-black text-error uppercase tracking-[0.2em] mb-4">Critical Shortage</p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error animate-pulse">
                            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                        </div>
                        <span className="font-manrope text-sm font-black text-on-error-container leading-tight">Night Shift (22:00)<br/>2 Nurses Required</span>
                    </div>
                </div>
            </div>

            {/* Timeline Roster View */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
                <div className="p-6 bg-surface-container/50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-8">
                        <h3 className="font-manrope font-black text-lg tracking-tight">Shift Timeline</h3>
                        <div className="flex bg-white dark:bg-slate-800 rounded-full p-1 border border-outline-variant/10 shadow-sm">
                            <button className="px-5 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-full bg-primary text-white shadow-lg shadow-primary/20 transition-all">Daily</button>
                            <button className="px-5 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-full text-on-surface-variant hover:bg-surface transition-all">Weekly</button>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-tertiary shadow-sm shadow-tertiary/20"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Attending</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-primary shadow-sm shadow-primary/20"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Nursing</span>
                        </div>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low/30 border-b border-outline-variant/10">
                                <th className="w-64 p-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] border-r border-outline-variant/10">Staff Member</th>
                                {["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"].map(t => (
                                    <th key={t} className="p-4 text-center text-[9px] font-black text-on-surface-variant/60 uppercase tracking-widest min-w-[100px]">{t}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/10">
                            {roster.map((staff, idx) => (
                                <tr key={idx} className="hover:bg-surface-container-lowest/50 transition-colors">
                                    <td className="p-6 border-r border-outline-variant/10">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm ring-2 ring-primary/5">
                                                <img className="w-full h-full object-cover" src={staff.avatar} alt={staff.name} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-primary tracking-tight">{staff.name}</p>
                                                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">{staff.role}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-2 relative" colSpan={7}>
                                        <div className="relative h-10 w-full bg-surface-container-low/20 rounded-xl overflow-hidden">
                                            <motion.div 
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                                className={`absolute inset-y-1 rounded-lg flex items-center px-4 gap-3 shadow-sm border border-white/10 ${staff.color}`}
                                                style={{ 
                                                    left: `${(staff.offset / 7) * 100}%`, 
                                                    width: `${(staff.span / 7) * 100}%`,
                                                    transformOrigin: 'left'
                                                }}
                                            >
                                                <span className="text-[10px] font-black uppercase tracking-wider truncate">{staff.shift}</span>
                                                <span className="text-[10px] font-bold opacity-60 truncate">| {staff.detail}</span>
                                            </motion.div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            <tr className="bg-error-container/5">
                                <td className="p-6 border-r border-outline-variant/10">
                                    <div className="flex items-center gap-4 opacity-50 grayscale">
                                        <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center">
                                            <span className="material-symbols-outlined text-sm">person_off</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">Linda Wu</p>
                                            <p className="text-[10px] font-bold uppercase">Junior Nurse</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6 text-center" colSpan={7}>
                                    <p className="text-[11px] font-black text-error uppercase tracking-[0.3em] opacity-40 italic">Sick Leave - Unavailable</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Content: Detailed Ratios & Availability */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h4 className="font-manrope font-black text-2xl flex items-center gap-3 tracking-tight">
                        <span className="p-2 bg-primary/10 rounded-xl">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                        </span>
                        Capacity Analysis
                    </h4>
                    <div className="bg-surface-container-low rounded-3xl p-10 flex flex-col md:flex-row gap-12 items-center shadow-sm border border-outline-variant/10">
                        <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
                            <svg className="w-full h-full -rotate-90 drop-shadow-xl">
                                <circle className="text-surface-container-highest" cx="80" cy="80" fill="transparent" r="72" stroke="currentColor" strokeWidth="12" />
                                <circle className="text-primary" cx="80" cy="80" fill="transparent" r="72" stroke="currentColor" strokeDasharray="452" strokeDashoffset="54" strokeWidth="12" strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-manrope font-black text-4xl text-primary">88%</span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-60">System Load</span>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-8 w-full">
                            <div className="space-y-1">
                                <p className="text-[11px] font-black text-on-surface-variant/60 uppercase tracking-widest">Available Beds</p>
                                <p className="text-3xl font-black font-manrope text-primary tracking-tighter">06 Units</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[11px] font-black text-on-surface-variant/60 uppercase tracking-widest">Patient Acuity</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="px-4 py-1.5 rounded-full bg-error-container text-error text-[10px] font-black tracking-widest shadow-lg shadow-error/10">CRITICAL +</span>
                                </div>
                            </div>
                            <div className="col-span-2 pt-6 border-t border-outline-variant/10 mt-2">
                                <p className="text-xs text-on-surface-variant/80 leading-relaxed font-medium">
                                    Current staffing levels are <span className="font-black text-primary">Sub-Optimal</span> for the high patient acuity level recorded. 
                                    <span className="block mt-2 italic text-on-surface-variant/60 font-bold">Recommended Action: Pull float staff for the 18:00 shift transition.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="font-manrope font-black text-2xl flex items-center gap-3 tracking-tight">
                        <span className="p-2 bg-tertiary-fixed text-tertiary rounded-xl">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person_search</span>
                        </span>
                        Float Pool
                    </h4>
                    <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl shadow-blue-900/5 border border-outline-variant/10">
                        <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container/20">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-60">Qualified & Available</span>
                            <span className="px-3 py-1 rounded-lg bg-tertiary text-white text-[10px] font-black tracking-widest shadow-lg shadow-tertiary/20">4 FOUND</span>
                        </div>
                        <div className="divide-y divide-outline-variant/5">
                            {floatStaff.map((staff, idx) => (
                                <div key={idx} className="p-6 flex items-center justify-between hover:bg-surface-container-lowest transition-colors group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-xs font-black text-primary shadow-sm group-hover:scale-105 transition-transform">
                                            {staff.initial}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-on-surface tracking-tight group-hover:text-primary transition-colors">{staff.name}</p>
                                            <p className="text-[9px] text-tertiary font-black uppercase tracking-widest opacity-80">{staff.role}</p>
                                        </div>
                                    </div>
                                    <button className="w-10 h-10 rounded-xl text-primary hover:bg-primary/10 transition-all active:scale-90 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-2xl">add_circle</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-surface-container-low text-center">
                            <button className="text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:underline">View All Float Pool</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffRoster;
