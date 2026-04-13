import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AssetCard = ({ name, id, category, status, location, battery, health }) => (
    <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-outline-variant/10 group hover:shadow-xl hover:-translate-y-2 transition-all relative overflow-hidden"
    >
        {/* Progress Bar Background */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-surface-container-high">
            <div className={`h-full transition-all duration-1000 ${health > 80 ? 'bg-tertiary' : health > 40 ? 'bg-primary' : 'bg-error'}`} style={{ width: `${health}%` }}></div>
        </div>

        <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6 ${status === 'IN_USE' ? 'bg-primary text-white shadow-primary/20' : status === 'AVAILABLE' ? 'bg-tertiary text-white shadow-tertiary/20' : 'bg-surface-container text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-3xl">
                        {category === 'Ventilator' ? 'air' : category === 'Monitor' ? 'monitor_heart' : 'syringe'}
                    </span>
                </div>
                <div>
                    <h3 className="font-manrope font-black text-xl text-on-surface tracking-tight">{name}</h3>
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">{id}</p>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <span className={`px-3 py-1 text-[9px] font-black rounded-lg uppercase tracking-widest ${status === 'IN_USE' ? 'bg-primary/10 text-primary' : status === 'AVAILABLE' ? 'bg-tertiary/10 text-tertiary' : 'bg-error/10 text-error'}`}>
                    {status.replace('_', ' ')}
                </span>
            </div>
        </div>

        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                    <span className="text-xs font-bold uppercase tracking-widest">{location}</span>
                </div>
                <div className={`flex items-center gap-1.5 ${battery < 20 ? 'text-error' : 'text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-[18px]">{battery < 20 ? 'battery_alert' : 'battery_charging_full'}</span>
                    <span className="text-xs font-black">{battery}%</span>
                </div>
            </div>

            <div className="flex gap-2">
                <button className="flex-1 py-3 bg-surface-container-low hover:bg-surface-container-high rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant transition-all">Maintenance</button>
                <button className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg ${status === 'AVAILABLE' ? 'horizon-gradient text-white' : 'bg-surface-container text-on-surface-variant opacity-60 cursor-not-allowed'}`}>
                    {status === 'AVAILABLE' ? 'DEPLOY' : 'VIEW USE'}
                </button>
            </div>
        </div>
    </motion.div>
);

const AssetTracker = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Context Header */}
            <div className="flex items-end justify-between">
                <div>
                    <span className="text-primary font-bold tracking-[0.4em] text-[10px] uppercase ml-1">Asset Control</span>
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface mt-2">Equipment Inventory</h1>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-40">search</span>
                        <input className="w-80 h-14 pl-12 pr-6 bg-surface-container border-none rounded-2xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-primary/10 transition-all focus:bg-white" placeholder="Search Asset or Serial..." type="text" />
                    </div>
                    <button className="h-14 px-8 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center gap-3">
                        <span className="material-symbols-outlined">add_circle</span>
                        Register Asset
                    </button>
                </div>
            </div>

            {/* Category Filter Bar */}
            <div className="flex items-center gap-4 bg-surface-container p-2 rounded-[2rem] w-fit border border-outline-variant/5">
                {['All Assets', 'Ventilators', 'Vital Monitors', 'Infusion Pumps', 'Diagnostic'].map((cat, i) => (
                    <button key={i} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant opacity-60 hover:opacity-100 hover:bg-white/50'}`}>
                        {cat}
                    </button>
                ))}
            </div>

            {/* Quick Stats Bento */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Active Deployment', value: '142', color: 'text-primary' },
                    { label: 'Available Units', value: '28', color: 'text-tertiary' },
                    { label: 'Pending Service', value: '05', color: 'text-error' },
                    { label: 'Net Valuation', value: '$2.4M', color: 'text-secondary' }
                ].map((stat, i) => (
                    <div key={i} className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant/10">
                        <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">{stat.label}</p>
                        <p className={`text-2xl font-black font-headline tracking-tighter ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Live Asset Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AssetCard name="Respirator V22" id="SN-89201" category="Ventilator" status="IN_USE" location="ICU Unit A - Bed 12" battery={88} health={94} />
                <AssetCard name="VitalSync G5" id="SN-10923" category="Monitor" status="AVAILABLE" location="Central Storage B" battery={100} health={98} />
                <AssetCard name="FlowMaster Pump" id="SN-44321" category="Infusion" status="IN_USE" location="Ward 4B - Bed 04" battery={14} health={75} />
                <AssetCard name="Respirator V22" id="SN-89202" category="Ventilator" status="MAINTENANCE" location="Depot 2" battery={45} health={32} />
                <AssetCard name="VitalSync G5" id="SN-10924" category="Monitor" status="AVAILABLE" location="Ward 2C Intake" battery={92} health={89} />
                <AssetCard name="Oxygen Concentrator" id="SN-55201" category="Diagnostic" status="AVAILABLE" location="ER Triage Area" battery={76} health={91} />
            </div>

            {/* Fleet Health Alert */}
            <div className="bg-error-container/30 border-2 border-error/10 p-10 rounded-[3rem] flex items-center justify-between group">
                <div className="flex items-center gap-8">
                    <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center text-error group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-3xl">terminal</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-black font-headline text-error tracking-tight uppercase">Institutional Service Alert</h2>
                        <p className="text-sm font-medium text-error/80 mt-1 max-w-xl">5 pieces of Tier 1 critical equipment (SN-44321 series) are reporting abnormal battery cycles and require immediate voltage verification in Depot 2.</p>
                    </div>
                </div>
                <button className="px-10 py-5 bg-error text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-error/30 active:scale-95 transition-all">
                    Initiate Bulk Sync
                </button>
            </div>
        </div>
    );
};

export default AssetTracker;
