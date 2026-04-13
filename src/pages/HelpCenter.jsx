import React from 'react';
import { motion } from 'framer-motion';

const HelpCategory = ({ title, description, icon, colorClass, delay }) => (
    <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay }}
        className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-outline-variant/10 flex flex-col justify-between group hover:shadow-2xl hover:shadow-primary/5 hover:translate-y-[-8px] transition-all cursor-pointer h-72"
    >
        <div>
            <div className={`w-14 h-14 rounded-2xl ${colorClass} flex items-center justify-center mb-8 shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
            </div>
            <h3 className="font-manrope font-black text-2xl text-primary mb-3 tracking-tighter group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-on-surface-variant font-medium text-sm leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">{description}</p>
        </div>
        <div className="flex items-center justify-end">
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary group-hover:translate-x-2 transition-all">arrow_forward</span>
        </div>
    </motion.div>
);

const HelpCenter = () => {
    return (
        <div className="space-y-12 max-w-7xl mx-auto pb-20">
            {/* Search Hero Section */}
            <div className="relative bg-primary rounded-[2.5rem] p-12 overflow-hidden shadow-2xl shadow-primary/20">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="font-manrope font-black text-5xl text-white mb-6 tracking-tighter leading-[1.05]">Clinical Knowledge Hub</h2>
                    <p className="text-blue-100/70 font-medium text-lg mb-10 leading-relaxed">Search through institutional protocols, bedside terminal tutorials, and system documentation for Clinical Horizon.</p>
                    
                    <div className="relative group w-full max-w-xl">
                        <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-primary text-2xl group-focus-within:scale-110 transition-transform">search</span>
                        <input 
                            className="w-full h-16 pl-16 pr-8 bg-white dark:bg-slate-800 border-none rounded-2xl text-sm font-black text-primary placeholder:text-slate-400 focus:ring-4 focus:ring-white/20 transition-all shadow-2xl" 
                            placeholder="How do I assign a critical care bed?" 
                            type="text" 
                        />
                    </div>
                    
                    <div className="flex items-center gap-6 mt-8">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">Popular:</span>
                        <div className="flex gap-3">
                            {["Bed Turnover", "Patient Discharge", "MFA Setup"].map(tag => (
                                <button key={tag} className="px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-[9px] font-black uppercase tracking-widest text-white transition-colors">{tag}</button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Abstract Geometric Decoration */}
                <div className="absolute right-[-10%] top-[-20%] opacity-10">
                    <span className="material-symbols-outlined text-[400px] text-white rotate-[15deg] select-none" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                </div>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <HelpCategory 
                    title="Platform Basics" 
                    description="New to Clinical Horizon? Start here for a comprehensive overview of the bed management workflow."
                    icon="auto_stories"
                    colorClass="bg-primary-fixed text-on-primary-fixed-variant"
                    delay={0.1}
                />
                <HelpCategory 
                    title="Clinical Workflow" 
                    description="Detailed guides on patient admissions, transfers, and high-fidelity discharge protocols."
                    icon="stethoscope"
                    colorClass="bg-tertiary-fixed text-on-tertiary-fixed-variant"
                    delay={0.2}
                />
                <HelpCategory 
                    title="Asset Management" 
                    description="How to manage ward inventories, handle maintenance queues, and audit bed availability."
                    icon="grid_view"
                    colorClass="bg-secondary-container text-on-secondary-container"
                    delay={0.3}
                />
                <HelpCategory 
                    title="Security & Auth" 
                    description="Institutional security standards, including MFA setup, credential rotation, and session audits."
                    icon="admin_panel_settings"
                    colorClass="bg-error-container text-error"
                    delay={0.4}
                />
                <HelpCategory 
                    title="Telemetry & Data" 
                    description="Understanding real-time vitals tracking, predictive occupancy, and statistical reporting."
                    icon="analytics"
                    colorClass="bg-primary/20 text-primary"
                    delay={0.5}
                />
                <HelpCategory 
                    title="Developer Portal" 
                    description="API documentation for institutional integrations and custom telemedicine overlays."
                    icon="code_blocks"
                    colorClass="bg-surface-container-highest text-on-surface"
                    delay={0.6}
                />
            </div>

            {/* Support Call-to-Action */}
            <div className="bg-surface-container rounded-[2.5rem] p-12 border border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
                <div className="relative z-10 flex-1">
                    <h3 className="font-manrope font-black text-3xl text-primary mb-4 tracking-tighter">Need Institutional Support?</h3>
                    <p className="text-on-surface-variant font-medium leading-relaxed max-w-xl">Our technical support team is available 24/7 for critical system issues. For non-urgent inquiries, please submit a ticket via the resource portal.</p>
                    <div className="flex gap-6 mt-10">
                        <button className="px-10 py-4 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">Start Live Chat</button>
                        <button className="px-10 py-4 bg-white text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm border border-primary/10 hover:translate-y-[-2px] active:scale-95 transition-all">Submit Work Ticket</button>
                    </div>
                </div>
                <div className="flex-shrink-0 relative z-10 hidden lg:block">
                    <img alt="Support Team" className="w-56 h-56 rounded-[2rem] object-cover shadow-2xl rotate-[-3deg] group-hover:rotate-0 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2gIpygMbw50RmTNqy1qyHJXxDCVS8UYBskisC8MDlMQ3zHbYFn1gdr4Lflq89jgO27wV5gkvdgGBespTuiH9ufjFkmc1MXBBctxAZ7PF2NeFaxQNDnHdv9j3TuDGXnCZvM_jUVD1R2eeg_8mgruTcMPc4vSKyP8aCE9iQfTBZ7cvmR-1yRIPy8ESw9jAROkAfvR8JNIOCSO192EAZCH_Hm-FWUKI37HBSl933bBd9X4PHurodve1hm_67oTvwuc4x0KVOsN7B5NfM" />
                </div>
            </div>

            {/* FAQ Accordion Section (Simplified for Prototype) */}
            <div className="max-w-3xl mx-auto space-y-4 py-10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-center text-on-surface-variant mb-12">Institutional FAQ</h4>
                {[
                    "How do I reset my professional credentials?",
                    "What happens during an emergency bed lockdown?",
                    "How are patient acuity scores calculated?",
                    "Can I export ward reports to institutional CSV?"
                ].map((q, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-outline-variant/5 flex justify-between items-center group cursor-pointer hover:ring-2 hover:ring-primary/10 transition-all">
                        <span className="text-sm font-black text-primary tracking-tight">{q}</span>
                        <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">add</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HelpCenter;
