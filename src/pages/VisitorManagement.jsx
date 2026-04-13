import React from 'react';
import { motion } from 'framer-motion';

const VisitorRow = ({ name, type, relation, patient, timeIn, timeOut, status }) => (
    <tr className="group hover:bg-surface-container/30 transition-all">
        <td className="py-6 px-4">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-black text-xs">
                    {name.split(' ').map(n => n[0]).join('')}
                </div>
                <p className="font-bold underline text-primary cursor-pointer decoration-2 underline-offset-4">{name}</p>
            </div>
        </td>
        <td className="py-6 px-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant px-3 py-1 bg-surface-container-low rounded-lg">{type}</span>
        </td>
        <td className="py-6 px-4 font-medium text-sm text-on-surface-variant">{relation}</td>
        <td className="py-6 px-4">
            <div className="flex flex-col">
                <span className="text-sm font-bold text-on-surface">{patient}</span>
                <span className="text-[10px] font-black text-primary uppercase tracking-tighter">WARD 4B / BED 12</span>
            </div>
        </td>
        <td className="py-6 px-4">
            <div className="flex flex-col">
                <span className="text-xs font-black text-on-surface-variant">{timeIn}</span>
                <span className="text-[9px] font-bold text-outline-variant">{timeOut || 'ON-SITE'}</span>
            </div>
        </td>
        <td className="py-6 px-4">
            <span className={`text-[10px] font-black uppercase tracking-widest ${status === 'ACTIVE' ? 'text-tertiary' : 'text-on-surface-variant opacity-40'}`}>
                {status}
            </span>
        </td>
        <td className="py-6 px-4 text-right">
            <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-error/10 hover:text-error transition-all">
                {status === 'ACTIVE' ? 'CHECK OUT' : 'ARCHIVE'}
            </button>
        </td>
    </tr>
);

const VisitorManagement = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Header with Policy Alert */}
            <div className="flex items-end justify-between">
                <div>
                    <span className="text-primary font-bold tracking-[0.4em] text-[10px] uppercase ml-1">Facility Operations</span>
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface mt-2">Visitor Management</h1>
                </div>
                <div className="flex gap-4">
                    <button className="h-14 px-8 bg-white border border-outline-variant/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-primary shadow-sm flex items-center gap-3 active:scale-95 transition-all">
                         <span className="material-symbols-outlined">print</span>
                         Print Badge
                    </button>
                    <button className="h-14 px-8 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center gap-3">
                        <span className="material-symbols-outlined">person_add</span>
                        New Registration
                    </button>
                </div>
            </div>

            {/* Live Statistics Bento */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { label: 'Current On-Site', value: '42', icon: 'groups', sub: 'Capacity: 150' },
                    { label: 'Pending Access', value: '08', icon: 'pending', sub: 'Est. Wait: 12m' },
                    { label: 'Escorts Required', value: '03', icon: 'supervisor_account', sub: 'Staff Alert Active' },
                    { label: 'VIP Logins', value: '02', icon: 'verified', sub: 'Registry Checked' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-outline-variant/10">
                        <div className="flex items-center justify-between mb-6">
                            <div className="w-12 h-12 bg-surface-container rounded-2xl flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">{stat.icon}</span>
                            </div>
                            <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">INSTITUTIONAL</span>
                        </div>
                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">{stat.label}</p>
                        <p className="text-4xl font-black font-headline tracking-tighter text-on-surface">{stat.value}</p>
                        <p className="text-[10px] font-bold text-tertiary uppercase tracking-tighter mt-4">{stat.sub}</p>
                    </div>
                ))}
            </div>

            {/* Visitor Registry Table */}
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10 overflow-hidden">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-6">
                        <h2 className="text-2xl font-black font-headline tracking-tight">Active Registry</h2>
                        <div className="flex bg-surface-container p-1 rounded-2xl">
                            <button className="px-6 py-2.5 rounded-xl bg-white shadow-sm text-[10px] font-black uppercase tracking-widest text-primary">Live (42)</button>
                            <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Waitlist</button>
                            <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">History</button>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
                            <input className="w-64 h-12 pl-12 pr-4 bg-surface-container-low border-none rounded-2xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-primary/10 transition-all" placeholder="Filter Registry..." type="text" />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-outline-variant/5">
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Visitor</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Type</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Relation</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Destination</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Session</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Status</th>
                                <th className="pb-6 text-right text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Sequence</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            <VisitorRow name="Marcus Thompson" type="ESSENTIAL" relation="Spouse" patient="Elena Rodriguez" timeIn="10:30 AM" status="ACTIVE" />
                            <VisitorRow name="Sarah Vane" type="PRIMARY" relation="Daughter" patient="Marcus Vane" timeIn="09:15 AM" status="ACTIVE" />
                            <VisitorRow name="Rev. John Doe" type="CLERGY" relation="Support" patient="Samuel Thompson" timeIn="08:45 AM" timeOut="10:00 AM" status="LOGGED" />
                            <VisitorRow name="Dr. James Smith" type="EXTERNAL" relation="Consulting" patient="Institutional" timeIn="07:30 AM" status="ACTIVE" />
                        </tbody>
                    </table>
                </div>

                <div className="mt-10 p-10 bg-surface-container-low rounded-[2rem] border-2 border-dashed border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60">
                     <span className="material-symbols-outlined text-4xl text-outline-variant mb-4">badge</span>
                     <p className="font-bold tracking-tight text-on-surface-variant">Institutional Visitor Policy: Phase 2 Active</p>
                     <p className="text-[10px] font-black uppercase tracking-widest mt-2">Max 2 visitors per room • ID Verification Required • Escort for ICU/Surg Hubs</p>
                </div>
            </div>
        </div>
    );
};

export default VisitorManagement;
