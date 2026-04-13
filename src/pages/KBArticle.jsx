import React from 'react';
import { motion } from 'framer-motion';

const KBArticle = () => {
    return (
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 pb-20">
            {/* Left Sidebar: Navigation & Tags */}
            <aside className="col-span-12 lg:col-span-3 space-y-10">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-outline-variant/10">
                    <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] mb-6">Subject Hubs</h3>
                    <nav className="space-y-2">
                        {[
                            { name: 'Onboarding', icon: 'school' },
                            { name: 'Patient Flows', icon: 'swap_horiz', active: true },
                            { name: 'Equipment Ops', icon: 'air' },
                            { name: 'Admin Logs', icon: 'history_edu' },
                            { name: 'Legal/Terms', icon: 'gavel' },
                        ].map((nav, i) => (
                            <button key={i} className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${nav.active ? 'bg-primary/5 text-primary border border-primary/10' : 'text-on-surface-variant opacity-60 hover:opacity-100 hover:bg-surface-container-low'}`}>
                                <span className="material-symbols-outlined text-xl">{nav.icon}</span>
                                <span className="text-xs font-black uppercase tracking-widest">{nav.name}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="bg-tertiary p-8 rounded-[2.5rem] text-white shadow-xl shadow-tertiary/20">
                    <h4 className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Support Direct</h4>
                    <p className="font-headline font-black text-lg leading-tight mb-6">Can't find the institutional protocol?</p>
                    <button className="w-full py-4 bg-white text-tertiary rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-all">Chat with Support</button>
                </div>
            </aside>

            {/* Main Article Content */}
            <main className="col-span-12 lg:col-span-9 space-y-12">
                <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-12 lg:p-16 shadow-sm border border-outline-variant/10 relative overflow-hidden">
                    {/* Floating Decorative Icon */}
                    <span className="material-symbols-outlined absolute -right-10 -top-10 text-[20rem] text-primary/5 -rotate-12 pointer-events-none">auto_stories</span>

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black rounded-lg tracking-widest uppercase">Protocol Guide</span>
                            <span className="text-[9px] font-bold text-outline-variant uppercase tracking-widest">Update: Oct 12, 2023</span>
                        </div>
                        
                        <h1 className="text-5xl lg:text-6xl font-black font-headline tracking-tighter text-on-surface leading-[0.95] mb-10 max-w-4xl">
                            Institutional Sequence for Patient Intra-Facility Transfer
                        </h1>

                        <div className="flex items-center gap-6 pb-12 border-b border-outline-variant/10 mb-12">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-black text-xs text-primary">SC</div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest">Sarah Chen</p>
                                    <p className="text-[9px] font-bold text-on-surface-variant opacity-60">Operations Lead</p>
                                </div>
                            </div>
                            <div className="w-[1px] h-6 bg-outline-variant opacity-30"></div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-tertiary text-lg">verified_user</span>
                                <span className="text-[9px] font-black text-tertiary uppercase tracking-widest">Verified Protocol</span>
                            </div>
                        </div>

                        {/* Article Body */}
                        <div className="prose prose-slate max-w-none space-y-10">
                            <p className="text-xl font-medium text-on-surface-variant leading-relaxed italic">
                                This document outlines the mandatory multi-step sequence required to execute a patient transfer between clinical wards using the Horizon Central Matrix.
                            </p>

                            <section className="space-y-6">
                                <h2 className="text-2xl font-black font-headline tracking-tight text-primary flex items-center gap-4">
                                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm">01</span>
                                    Initiating the Request
                                </h2>
                                <p className="text-base font-medium text-on-surface-variant leading-relaxed">
                                    Navigate to the <span className="font-black text-primary underline decoration-2 underline-offset-4">Logistics Hub</span> and select "Initiate Transfer". You must provide a valid clinical justification and select a priority protocol (Routine vs Urgent).
                                </p>
                                <div className="p-8 bg-surface-container-low rounded-[2rem] border border-outline-variant/10 flex items-center gap-6">
                                    <span className="material-symbols-outlined text-3xl text-primary">info</span>
                                    <p className="text-sm font-bold text-on-surface leading-tight">
                                        Note: "Urgent" transfers trigger immediate telemetry bandwidth reservation and notifying the on-call surgical team.
                                    </p>
                                </div>
                            </section>

                            <section className="space-y-6">
                                <h2 className="text-2xl font-black font-headline tracking-tight text-primary flex items-center gap-4">
                                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm">02</span>
                                    The Multi-Step Pipeline
                                </h2>
                                <p className="text-base font-medium text-on-surface-variant leading-relaxed">
                                    Every transfer must pass through four distinct states monitored in the real-time tracking dashboard:
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        { title: 'Requested', desc: 'Awaiting primary clinical approval from ward lead.' },
                                        { title: 'Approved', desc: 'Central logistics has reserved a bed and assigned staff.' },
                                        { title: 'In Transit', desc: 'Patient is physically being moved from source to destination.' },
                                        { title: 'Received', desc: 'Unit acceptance confirmed and telemetry synced.' }
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-4">
                                            <span className="material-symbols-outlined text-tertiary text-lg">check_circle</span>
                                            <div>
                                                <p className="font-black text-sm uppercase tracking-tight text-on-surface">{item.title}</p>
                                                <p className="text-sm font-medium text-on-surface-variant opacity-60">{item.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        {/* Article Footer: Was this helpful? */}
                        <div className="mt-20 pt-10 border-t border-outline-variant/10 flex flex-col items-center gap-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-on-surface-variant">Was this protocol helpful?</h3>
                            <div className="flex gap-4">
                                <button className="px-10 py-3 bg-surface-container rounded-2xl flex items-center gap-3 hover:bg-primary/5 hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-xl">thumb_up</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest">Helpful</span>
                                </button>
                                <button className="px-10 py-3 bg-surface-container rounded-2xl flex items-center gap-3 hover:bg-error/5 hover:text-error transition-all">
                                    <span className="material-symbols-outlined text-xl">thumb_down</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest">Improve</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Articles Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 bg-surface-container-low rounded-[2.5rem] border border-outline-variant/10 group cursor-pointer hover:bg-white transition-all">
                        <span className="text-[9px] font-black text-primary uppercase tracking-widest block mb-4">Read Next</span>
                        <h4 className="text-xl font-black font-headline tracking-tighter text-on-surface mb-2 group-hover:text-primary transition-colors">Emergency Bed Reserve Protocol</h4>
                        <p className="text-xs font-medium text-on-surface-variant opacity-60">Learn how to activate the secondary capacity matrix during surge events.</p>
                    </div>
                    <div className="p-8 bg-surface-container-low rounded-[2.5rem] border border-outline-variant/10 group cursor-pointer hover:bg-white transition-all">
                        <span className="text-[9px] font-black text-primary uppercase tracking-widest block mb-4">Suggested</span>
                        <h4 className="text-xl font-black font-headline tracking-tighter text-on-surface mb-2 group-hover:text-primary transition-colors">Telemetry Sync Guide v3.4</h4>
                        <p className="text-xs font-medium text-on-surface-variant opacity-60">A technical deep-dive into the bedside monitor integration sequence.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default KBArticle;
