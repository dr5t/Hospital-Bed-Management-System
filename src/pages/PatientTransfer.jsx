import React from 'react';
import { motion } from 'framer-motion';

const TransferCard = ({ room, type, name, status, destination, reqTime, priority }) => (
    <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-surface-container-lowest rounded-[2rem] p-6 flex items-center gap-6 group hover:translate-x-2 transition-all shadow-sm border border-outline-variant/5"
    >
        <div className={`flex flex-col items-center justify-center w-20 h-20 rounded-2xl ${priority === 'CRITICAL' ? 'bg-error-container/30 text-error' : 'bg-tertiary-fixed/30 text-on-tertiary-fixed-variant'}`}>
            <span className="text-3xl font-headline font-extrabold">{room}</span>
            <span className="text-[10px] font-bold tracking-widest">{type}</span>
        </div>
        <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-bold tracking-tight text-on-surface">{name}</h3>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${priority === 'CRITICAL' ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface-variant'}`}>
                    {priority}
                </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-on-surface-variant font-medium">
                <span className="flex items-center gap-1.5 opacity-70">
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    {destination}
                </span>
                <span className="w-1 h-1 bg-outline-variant rounded-full opacity-30"></span>
                <span className="flex items-center gap-1.5 opacity-70">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    Req: {reqTime}
                </span>
            </div>
        </div>
        <div className="flex flex-col gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
            </button>
            <button className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm transition-all active:scale-95 ${priority === 'CRITICAL' ? 'horizon-gradient text-white' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'}`}>
                {priority === 'CRITICAL' ? 'PROCESS' : 'DETAILS'}
            </button>
        </div>
    </motion.div>
);

const PatientTransfer = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Header Section */}
            <div className="flex items-end justify-between">
                <div>
                    <span className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase ml-1">Horizon Workflow</span>
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface mt-2">Transfer Logistics</h1>
                </div>
                <div className="hidden md:flex gap-6 items-center bg-surface-container px-6 py-3 rounded-2xl border border-outline-variant/10">
                    <div className="text-right">
                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">System Latency</p>
                        <p className="font-manrope font-black text-tertiary">14ms Optimal</p>
                    </div>
                    <div className="w-[1px] h-8 bg-outline-variant/30"></div>
                    <div className="w-10 h-10 bg-tertiary/10 rounded-full flex items-center justify-center text-tertiary">
                        <span className="material-symbols-outlined animate-pulse">check_circle</span>
                    </div>
                </div>
            </div>

            {/* Main Bento Grid */}
            <div className="grid grid-cols-12 gap-8">
                {/* Request Form (Left Column) */}
                <div className="col-span-12 lg:col-span-5 space-y-8">
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-sm border border-outline-variant/10">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                            </div>
                            <h2 className="text-2xl font-black font-headline text-on-surface tracking-tight">Initiate Transfer</h2>
                        </div>

                        <form className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Patient Search</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity">search</span>
                                    <input className="w-full h-14 pl-14 pr-6 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all focus:bg-white" placeholder="Name or ID (e.g. PX-492)" type="text" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Source Ward</label>
                                    <select className="w-full h-14 px-5 bg-surface-container-low border-none rounded-2xl text-sm font-black uppercase tracking-widest appearance-none focus:ring-4 focus:ring-primary/10">
                                        <option>Ward 4B (Current)</option>
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Destination</label>
                                    <select className="w-full h-14 px-5 bg-surface-container-low border-none rounded-2xl text-sm font-black uppercase tracking-widest appearance-none focus:ring-4 focus:ring-primary/10">
                                        <option>ICU - Unit A</option>
                                        <option>Cardiac Rehab</option>
                                        <option>General 3C</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Priority Protocol</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button type="button" className="py-4 rounded-2xl border-2 border-outline-variant/20 text-xs font-black uppercase tracking-widest text-slate-400 hover:border-primary/40 hover:text-primary transition-all">Routine</button>
                                    <button type="button" className="py-4 rounded-2xl bg-error/10 border-2 border-error/20 text-xs font-black uppercase tracking-widest text-error shadow-sm">Urgent</button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Justification</label>
                                <textarea className="w-full bg-surface-container-low border-none rounded-2xl p-5 text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all focus:bg-white min-h-[120px]" placeholder="Clinical rationale for transfer..."></textarea>
                            </div>

                            <button className="w-full py-5 horizon-gradient text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-95 transition-all">
                                <span className="material-symbols-outlined text-lg">send</span>
                                Submit Protocol
                            </button>
                        </form>
                    </div>

                    {/* Performance Tracking Component */}
                    <div className="bg-surface-container rounded-[2.5rem] p-8 border border-outline-variant/10">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Active Tracking: PX-902</span>
                            <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[9px] font-black rounded-lg">LIVE</span>
                        </div>
                        <div className="relative flex justify-between items-center px-4">
                            <div className="absolute left-4 right-4 h-1 bg-surface-container-highest top-1/2 -translate-y-1/2 -z-0"></div>
                            {[
                                { step: 'REQ', status: 'done', icon: 'check' },
                                { step: 'APR', status: 'done', icon: 'check' },
                                { step: 'TRANS', status: 'active', icon: 'local_shipping' },
                                { step: 'REC', status: 'pending', icon: 'location_on' }
                            ].map((s, i) => (
                                <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${s.status === 'done' ? 'bg-primary text-white' : s.status === 'active' ? 'bg-white text-tertiary border-4 border-tertiary animate-pulse' : 'bg-surface-container-highest text-outline-variant'}`}>
                                        <span className="material-symbols-outlined text-lg">{s.icon}</span>
                                    </div>
                                    <span className={`text-[9px] font-black uppercase tracking-tighter ${s.status !== 'pending' ? 'text-on-surface' : 'text-slate-400'}`}>{s.step}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Queue Display (Right Column) */}
                <div className="col-span-12 lg:col-span-7 space-y-8">
                    <div className="flex items-center justify-between px-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary">
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                            </div>
                            <h2 className="text-3xl font-black font-headline text-on-surface tracking-tighter">Transfer Queue</h2>
                        </div>
                        <div className="flex bg-surface-container p-1 rounded-2xl border border-outline-variant/10">
                            <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all">Outbound (12)</button>
                            <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-primary shadow-sm border border-primary/5">Inbound (4)</button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <TransferCard 
                            room="12A" type="ICU" name="Elena Rodriguez" 
                            priority="CRITICAL" destination="Cardiac Rehab" 
                            reqTime="12m ago" status="pending"
                        />
                         <TransferCard 
                            room="04B" type="GEN" name="Samuel Thompson" 
                            priority="ROUTINE" destination="Ward 2C (Surgical)" 
                            reqTime="45m ago" status="pending"
                        />
                         <TransferCard 
                            room="EXT" type="AIR" name="Marcus Vane" 
                            priority="EXTERNAL" destination="City General Medical" 
                            reqTime="1h ago" status="pending"
                        />
                        <div className="py-20 border-2 border-dashed border-outline-variant/20 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-40 grayscale">
                             <span className="material-symbols-outlined text-6xl mb-4">inventory_2</span>
                             <p className="font-manrope font-black text-xl tracking-tight">End of Active Queue</p>
                             <p className="text-xs font-bold uppercase tracking-widest mt-2">All logistical targets within parameters</p>
                        </div>
                    </div>

                    {/* Capacity Summary Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
                        {[
                            { label: 'Avg Transit', value: '22m', color: 'text-primary' },
                            { label: 'ICU Capacity', value: '94%', color: 'text-error' },
                            { label: 'Pending APR', value: '08', color: 'text-tertiary' },
                            { label: 'Status', value: 'OPTIMAL', color: 'text-tertiary-fixed-dim' }
                        ].map((stat, i) => (
                            <div key={i} className="bg-surface-container rounded-[2rem] p-6 border border-outline-variant/5">
                                <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">{stat.label}</p>
                                <p className={`text-2xl font-black font-headline tracking-tighter ${stat.color}`}>{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientTransfer;
