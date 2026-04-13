import React from 'react';
import { motion } from 'framer-motion';

const StatBox = ({ label, value, icon, colorClass, borderClass }) => (
    <div className={`bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group border ${borderClass || 'border-transparent'}`}>
        <div className="z-10">
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-1">{label}</p>
            <p className={`text-3xl font-manrope font-black ${colorClass || 'text-primary'}`}>{value}</p>
        </div>
        <span className={`material-symbols-outlined absolute -bottom-2 -right-2 text-7xl opacity-10 group-hover:scale-110 transition-transform ${colorClass || 'text-primary'}`}>{icon}</span>
    </div>
);

const NotificationItem = ({ priority, category, title, timestamp, message, icon, read, borderClass, iconColorClass }) => (
    <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-surface-container-lowest rounded-2xl p-6 shadow-sm border-l-4 ${borderClass} flex items-start group hover:bg-white transition-all cursor-pointer ${!read ? 'ring-1 ring-primary/5 shadow-md' : 'opacity-80'}`}
    >
        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mr-6 shrink-0 shadow-sm ${iconColorClass}`}>
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        </div>
        <div className="flex-grow">
            <div className="flex justify-between items-start mb-1">
                <h3 className="font-manrope font-black text-lg text-on-surface tracking-tight group-hover:text-primary transition-colors">{title}</h3>
                <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">{timestamp}</span>
            </div>
            <p className="text-on-surface-variant font-medium text-sm leading-relaxed max-w-3xl mb-4">{message}</p>
            <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg border ${
                    priority === 'Critical' ? 'bg-error-container/20 text-error border-error/10' : 
                    priority === 'Medium' ? 'bg-tertiary-fixed/30 text-tertiary border-tertiary/10' : 
                    'bg-primary-fixed/30 text-primary border-primary/10'
                }`}>Priority: {priority}</span>
                <span className="px-3 py-1 bg-surface-container-high/50 text-on-surface-variant text-[9px] font-black uppercase tracking-widest rounded-lg border border-outline-variant/10">Category: {category}</span>
                {!read && (
                    <span className="flex items-center text-[9px] font-black text-error ml-2 tracking-widest">
                        <span className="w-1.5 h-1.5 bg-error rounded-full mr-2 animate-pulse shadow-sm shadow-error/40"></span>
                        UNREAD
                    </span>
                )}
            </div>
        </div>
        <div className="ml-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 hover:bg-surface-container-low rounded-xl text-slate-400 hover:text-primary transition-colors active:scale-90">
                <span className="material-symbols-outlined text-xl">{read ? 'visibility' : 'mark_chat_read'}</span>
            </button>
            <button className="p-2 hover:bg-surface-container-low rounded-xl text-slate-400 hover:text-error transition-colors active:scale-90">
                <span className="material-symbols-outlined text-xl">delete_outline</span>
            </button>
        </div>
    </motion.div>
);

const NotificationCenter = () => {
    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-20">
            {/* Horizon Bar: Emergency Alert */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full bg-error-container/30 p-5 flex flex-col md:flex-row items-center justify-between rounded-2xl border-l-4 border-error border-r border-y border-error/10 shadow-lg shadow-error/5 gap-4"
            >
                <div className="flex items-center space-x-5">
                    <div className="bg-white/80 dark:bg-slate-800 p-3 rounded-xl shadow-sm">
                        <span className="material-symbols-outlined text-error text-3xl animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                    </div>
                    <div>
                        <p className="font-manrope font-black text-lg text-on-error-container tracking-tight">Emergency Protocol Activated: North Wing Lockdown</p>
                        <p className="text-xs text-on-error-container font-bold opacity-70 tracking-wide">Security breach detected in sector 4. All medical staff report to secondary stations.</p>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-error flex items-center">
                        <span className="w-1.5 h-1.5 bg-error rounded-full mr-2 animate-ping"></span>
                        Active Now
                    </span>
                    <button className="px-8 py-3 bg-error text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-error/20 hover:scale-105 active:scale-95 transition-all">Acknowledge</button>
                </div>
            </motion.div>

            {/* Dashboard Stats Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatBox label="Unread Alerts" value="12" icon="mark_email_unread" colorClass="text-primary" />
                <StatBox label="Critical Priority" value="03" icon="priority_high" colorClass="text-error" borderClass="border-error/5" />
                <StatBox label="Daily Requests" value="48" icon="inbox" colorClass="text-tertiary" />
                <StatBox label="Efficiency Rating" value="94%" icon="trending_up" colorClass="text-on-tertiary-fixed-variant" />
            </div>

            {/* Filter & Search Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-2">
                <div className="flex space-x-2 p-1.5 bg-surface-container-low rounded-2xl w-fit shadow-inner">
                    <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest horizon-gradient text-white shadow-lg shadow-primary/20">All Logs</button>
                    <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary transition-all">Critical</button>
                    <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary transition-all">Requests</button>
                    <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary transition-all">System</button>
                </div>
                <div className="flex items-center space-x-6">
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-lg">search</span>
                        <input className="pl-12 pr-6 py-2.5 bg-white dark:bg-slate-800 border-none rounded-full text-xs font-bold w-64 shadow-sm ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400" placeholder="Search alert history..." type="text"/>
                    </div>
                    <button className="flex items-center space-x-2 text-slate-500 hover:text-primary transition-all text-[11px] font-black uppercase tracking-[0.1em] active:scale-95">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                        <span>Advanced Filters</span>
                    </button>
                </div>
            </div>

            {/* Notification Log Feed */}
            <div className="space-y-6">
                <NotificationItem 
                    priority="Critical"
                    category="Capacity"
                    title="Bed Capacity Critical"
                    timestamp="12:42 PM • Today"
                    message="Ward C (Cardiac Care) has reached 98% capacity. Only emergency admissions are permitted for the next 4 hours. Diversion protocol initiated for non-urgent cases."
                    icon="emergency_home"
                    read={false}
                    borderClass="border-error"
                    iconColorClass="bg-error-container/40 text-error"
                />
                <NotificationItem 
                    priority="Medium"
                    category="Logistics"
                    title="New Hospital Request: Transfer In"
                    timestamp="11:15 AM • Today"
                    message="Metropolitan General requesting transfer of Patient ID #8812 for specialized renal care. Bed assignment pending approval from Ward Manager."
                    icon="local_hospital"
                    read={true}
                    borderClass="border-tertiary"
                    iconColorClass="bg-tertiary-fixed/40 text-tertiary"
                />
                <NotificationItem 
                    priority="Low"
                    category="System"
                    title="Weekly Audit Log Compiled"
                    timestamp="09:00 AM • Yesterday"
                    message="The automated system integrity audit for Oct 14–Oct 21 has been completed. No unauthorized access attempts detected. Report available in Audit Logs."
                    icon="database"
                    read={true}
                    borderClass="border-primary"
                    iconColorClass="bg-primary-fixed/40 text-primary"
                />
                <NotificationItem 
                    priority="Low"
                    category="IT"
                    title="Scheduled Maintenance: Patient Vitals Server"
                    timestamp="08:30 AM • Yesterday"
                    message="Routine maintenance on the central telemetry server is scheduled for Sunday at 02:00 AM. Intermittent connectivity expected for approx. 15 minutes."
                    icon="settings_suggest"
                    read={false}
                    borderClass="border-slate-400"
                    iconColorClass="bg-secondary-container/40 text-on-secondary-container"
                />
            </div>

            {/* Load More Section */}
            <div className="flex justify-center py-10">
                <button className="group flex flex-col items-center space-y-2 text-primary hover:scale-105 transition-transform active:scale-95">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">View Older Notifications</span>
                    <span className="material-symbols-outlined text-4xl group-hover:translate-y-1 transition-transform animate-bounce">expand_more</span>
                </button>
            </div>

            {/* FAB: Urgent Report */}
            <button className="fixed bottom-8 right-10 horizon-gradient text-white w-20 h-20 rounded-2xl shadow-2xl flex flex-col items-center justify-center hover:scale-110 active:scale-90 transition-all z-[100] group border-4 border-white/20 dark:border-slate-900 shadow-primary/40">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>add_alert</span>
                <span className="text-[8px] font-black uppercase tracking-tighter mt-1">BROADCAST</span>
                <span className="absolute right-full mr-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black py-2 px-5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-2xl border border-white/10 uppercase tracking-widest">Broadcast Alert</span>
            </button>
        </div>
    );
};

export default NotificationCenter;
