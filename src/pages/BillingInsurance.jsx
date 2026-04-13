import React from 'react';
import { motion } from 'framer-motion';

const TransactionRow = ({ desc, date, amount, status, patient }) => (
    <tr className="group hover:bg-surface-container/30 transition-all border-b border-outline-variant/5">
        <td className="py-6 px-4">
            <div className="flex flex-col">
                <span className="text-sm font-bold text-on-surface">{desc}</span>
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">{date}</span>
            </div>
        </td>
        <td className="py-6 px-4">
            <div className="flex flex-col">
                <span className="text-sm font-medium text-on-surface">{patient}</span>
                <span className="text-[10px] font-black text-primary uppercase tracking-tighter">PX-4920 / Ward 4B</span>
            </div>
        </td>
        <td className="py-6 px-4 font-black font-headline text-on-surface">{amount}</td>
        <td className="py-6 px-4">
            <span className={`text-[10px] font-black uppercase tracking-widest ${status === 'VERIFIED' ? 'text-tertiary' : status === 'PENDING' ? 'text-primary' : 'text-error'}`}>
                {status}
            </span>
        </td>
        <td className="py-6 px-4 text-right">
            <button className="p-2 hover:bg-surface-container rounded-lg transition-all text-on-surface-variant">
                <span className="material-symbols-outlined">receipt</span>
            </button>
        </td>
    </tr>
);

const BillingInsurance = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Billing Header */}
            <div className="flex items-end justify-between">
                <div>
                    <span className="text-primary font-bold tracking-[0.4em] text-[10px] uppercase ml-1">Institutional Ledger</span>
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface mt-2">Financial Hub</h1>
                </div>
                <div className="flex gap-4">
                    <button className="h-14 px-8 bg-white border border-outline-variant/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-primary shadow-sm flex items-center gap-3 active:scale-95 transition-all">
                         <span className="material-symbols-outlined">account_balance_wallet</span>
                         Reconcile
                    </button>
                    <button className="h-14 px-8 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center gap-3">
                        <span className="material-symbols-outlined">add_chart</span>
                        New Claim
                    </button>
                </div>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="text-2xl font-black font-headline tracking-tight">Active Accounts Receivable</h2>
                        <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
                             <span className="text-[10px] font-black uppercase tracking-widest text-tertiary">Real-time sync</span>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        <div className="bg-surface-container-low p-6 rounded-[2rem]">
                            <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">Total Billed (MTD)</p>
                            <p className="text-3xl font-black font-headline tracking-tighter text-primary">$1.84M</p>
                        </div>
                        <div className="bg-surface-container-low p-6 rounded-[2rem]">
                            <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">Net Realization</p>
                            <p className="text-3xl font-black font-headline tracking-tighter text-tertiary">78.4%</p>
                        </div>
                        <div className="bg-surface-container-low p-6 rounded-[2rem]">
                            <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">Pending Denial</p>
                            <p className="text-3xl font-black font-headline tracking-tighter text-error">12.2%</p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-outline-variant/5">
                                    <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Service Desc</th>
                                    <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Patient Profile</th>
                                    <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Amt. Billed</th>
                                    <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Status</th>
                                    <th className="pb-6 text-right text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Act</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-outline-variant/5">
                                <TransactionRow desc="Institutional Room Charge - ICU" date="Oct 12, 2023" amount="$2,450.00" status="VERIFIED" patient="Elena Rodriguez" />
                                <TransactionRow desc="Cardiac Diagnostic Suite" date="Oct 12, 2023" amount="$890.00" status="PENDING" patient="Samuel Thompson" />
                                <TransactionRow desc="Surgery Center - Tier 2" date="Oct 11, 2023" amount="$12,300.00" status="DENIED" patient="Marcus Vane" />
                                <TransactionRow desc="Pharmacy Institutional - Batch A" date="Oct 11, 2023" amount="$450.20" status="VERIFIED" patient="Lila Thorne" />
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="md:col-span-4 space-y-8">
                    {/* Insurance Verification Widget */}
                    <div className="bg-primary p-10 rounded-[3rem] shadow-2xl shadow-primary/20 text-white relative overflow-hidden group">
                        <div className="relative z-10">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Quick Verify</span>
                            <h3 className="text-2xl font-black font-headline mt-2 leading-tight">Instant Payer Verification</h3>
                            <div className="mt-8 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[9px] font-black uppercase tracking-widest opacity-60">Payer ID</label>
                                    <input className="w-full h-12 bg-white/10 border-none rounded-xl px-4 text-xs font-bold placeholder:text-white/30 focus:ring-2 focus:ring-white/20" placeholder="e.g. BCBS-90201" type="text" />
                                </div>
                                <button className="w-full py-4 bg-white text-primary rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all">Verify Status</button>
                            </div>
                        </div>
                        <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-white/5 text-[10rem] group-hover:rotate-12 transition-transform">verified_user</span>
                    </div>

                    {/* Revenue Cycle Health */}
                    <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10">
                        <h3 className="text-xl font-black font-headline tracking-tighter mb-8">Cycle Health</h3>
                        <div className="space-y-8">
                            {[
                                { label: 'Claims Clean-Rate', val: 92, color: 'bg-tertiary' },
                                { label: 'Avg A/R Days', val: 34, color: 'bg-primary' },
                                { label: 'Rejection Recovery', val: 45, color: 'bg-secondary' }
                            ].map((cycle, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">{cycle.label}</span>
                                        <span className="text-xs font-black text-on-surface">{cycle.val}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                                        <div className={`h-full ${cycle.color}`} style={{ width: `${cycle.val}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 p-6 bg-surface-container-low rounded-2xl flex items-center gap-4 border border-outline-variant/10">
                            <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary">
                                <span className="material-symbols-outlined text-lg">payments</span>
                            </div>
                            <p className="text-[10px] font-bold text-on-surface-variant leading-tight italic">Financial targets are currently 12% above projected Q3 performance.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillingInsurance;
