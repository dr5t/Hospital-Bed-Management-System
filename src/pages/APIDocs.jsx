import React from 'react';
import { motion } from 'framer-motion';

const EndpointCard = ({ method, path, desc, params }) => (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-sm border border-outline-variant/10 space-y-8">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
                <span className={`px-5 py-2 rounded-xl text-[10px] font-black tracking-[0.2em] ${method === 'POST' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'}`}>
                    {method}
                </span>
                <code className="text-xl font-black font-headline tracking-tighter text-on-surface">/api/v1{path}</code>
            </div>
            <button className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-outline-variant hover:text-primary transition-all">
                <span className="material-symbols-outlined">content_copy</span>
            </button>
        </div>
        
        <p className="text-base font-medium text-on-surface-variant leading-relaxed">{desc}</p>

        <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Required Parameters</h4>
            <div className="space-y-2">
                {params.map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-on-surface">{p.name}</span>
                            <span className="text-[10px] font-bold text-outline-variant uppercase">({p.type})</span>
                        </div>
                        <span className="text-[10px] font-medium text-on-surface-variant italic opacity-60">{p.desc}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-slate-950 rounded-2xl p-6 font-mono text-[11px] leading-relaxed text-slate-300 relative group">
            <div className="absolute top-4 right-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">Example Response</div>
            <pre className="no-scrollbar overflow-x-auto">
{`{
  "status": "success",
  "data": {
    "transfer_id": "TRANS-89201",
    "timestamp": "2023-10-12T10:45:00Z"
  }
}`}
            </pre>
        </div>
    </div>
);

const APIDocs = () => {
    return (
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 pb-20">
            {/* Left Column: Nav & Auth Info */}
            <aside className="col-span-12 lg:col-span-4 space-y-10">
                <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8">
                        <span className="material-symbols-outlined text-4xl">terminal</span>
                    </div>
                    <h2 className="text-3xl font-black font-headline tracking-tighter text-on-surface mb-4">Developer Portal</h2>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed opacity-60">
                        Integrate Clinical Horizon directly into your institutional infrastructure using our high-fidelity REST API.
                    </p>

                    <div className="mt-10 space-y-6">
                        <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Authentication</h3>
                            <p className="text-xs font-medium text-on-surface-variant leading-relaxed">
                                All requests must include an <code className="bg-surface-container-high px-1.5 py-0.5 rounded text-primary">x-horizon-token</code> in the header.
                            </p>
                        </div>
                        <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Rate Limits</h3>
                            <p className="text-xs font-medium text-on-surface-variant leading-relaxed">
                                Tier 1 Institutional keys are limited to 5,000 requests per minute.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-10 bg-gradient-to-br from-slate-900 to-primary text-white rounded-[3rem] shadow-2xl shadow-primary/30 relative overflow-hidden group">
                    <span className="material-symbols-outlined absolute -right-10 -bottom-10 text-[15rem] text-white/5 -rotate-12 group-hover:rotate-0 transition-transform">api</span>
                    <div className="relative z-10">
                        <h3 className="text-2xl font-black font-headline tracking-tight mb-4">Need SDK Access?</h3>
                        <p className="text-sm opacity-70 leading-relaxed font-medium mb-8">Download our pre-compiled libraries for React, Swift, and Android to accelerate your hospital integration.</p>
                        <button className="w-full py-5 bg-white text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">Request SDK Key</button>
                    </div>
                </div>
            </aside>

            {/* Right Column: Documentation Feed */}
            <main className="col-span-12 lg:col-span-8 space-y-8">
                <div className="flex bg-surface-container p-2 rounded-[2rem] w-fit border border-outline-variant/10 mb-8">
                    {['Core API', 'Telemetry', 'Assets', 'Billing'].map((tab, i) => (
                        <button key={i} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant opacity-60 hover:opacity-100 hover:bg-white/50'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                <EndpointCard 
                    method="POST" path="/transfer/initiate" 
                    desc="Commence a new patient transfer request between facility units. Requires clinically verified justification and priority tokens."
                    params={[
                        { name: 'patient_id', type: 'String', desc: 'The unique patient identifier' },
                        { name: 'destination_unit', type: 'UUID', desc: 'Target ward ID' },
                        { name: 'priority_level', type: 'ENUM', desc: 'ROUTINE | URGENT | EXTERNAL' }
                    ]}
                />

                <EndpointCard 
                    method="GET" path="/capacity/stats" 
                    desc="Retrieve real-time occupancy statistics for all facility hubs. Returns percentages, available units, and pending arrivals."
                    params={[
                        { name: 'facility_id', type: 'String', desc: 'Filter by specific facility' },
                        { name: 'include_maintenance', type: 'Boolean', desc: 'Include units in service' }
                    ]}
                />

                <div className="p-12 border-2 border-dashed border-outline-variant/20 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-40 grayscale">
                    <span className="material-symbols-outlined text-5xl mb-4">analytics</span>
                    <p className="font-manrope font-black text-xl tracking-tight">Accessing Webhook Streams?</p>
                    <p className="text-[10px] font-black uppercase tracking-widest mt-2 underline cursor-pointer hover:text-primary transition-colors">Documentation moved to Streaming Protocol Hub</p>
                </div>
            </main>
        </div>
    );
};

export default APIDocs;
