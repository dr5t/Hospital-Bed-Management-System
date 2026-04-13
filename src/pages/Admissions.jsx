import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';

const Admissions = () => {
    const [step, setStep] = useState(1);

    const steps = [
        { num: 1, label: 'Patient Information' },
        { num: 2, label: 'Ward & Bed Selection' },
        { num: 3, label: 'Review & Confirm' }
    ];

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto">
                {/* Header & Breadcrumb */}
                <div className="mb-12 text-left">
                    <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-6 bg-surface-container-low w-fit px-4 py-1.5 rounded-full border border-outline-variant/10 shadow-sm">
                        <span>Admissions</span>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <span className="text-primary">New Patient Entry</span>
                    </nav>
                    <h1 className="text-5xl font-extrabold text-on-surface tracking-tighter mb-4 font-headline">Patient Admission</h1>
                    <p className="text-on-surface-variant text-lg font-medium">Initiate a new clinical record and assign ward resources.</p>
                </div>

                {/* Stepper */}
                <div className="flex items-center justify-between mb-16 relative px-8">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container-highest -z-10 -translate-y-1/2 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: '0%' }}
                            animate={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                            className="h-full bg-primary"
                        />
                    </div>
                    {steps.map((s) => (
                        <div key={s.num} className="flex flex-col items-center gap-4 bg-surface px-4 relative z-10">
                            <motion.div 
                                initial={false}
                                animate={{ 
                                    backgroundColor: step >= s.num ? 'var(--primary)' : 'var(--surface-container-low)',
                                    color: step >= s.num ? '#ffffff' : 'var(--on-surface-variant)',
                                    scale: step === s.num ? 1.2 : 1,
                                    boxShadow: step === s.num ? '0 0 20px rgba(0, 73, 131, 0.3)' : 'none'
                                }}
                                className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg border-2 ${step >= s.num ? 'border-primary' : 'border-outline-variant/20'} transition-colors`}
                            >
                                {s.num}
                            </motion.div>
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${step >= s.num ? 'text-primary' : 'text-outline'}`}>{s.label}</span>
                        </div>
                    ))}
                </div>

                {/* Form Card */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left: Main Form Fields */}
                    <div className="lg:col-span-2 space-y-10 text-left">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div 
                                    key="step1"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-10"
                                >
                                    <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/5 border border-white/60">
                                        <h2 className="text-2xl font-black text-primary mb-10 flex items-center gap-4 font-headline tracking-tight">
                                            <span className="p-3 bg-primary/10 rounded-2xl">
                                                <span className="material-symbols-outlined text-3xl">person_add</span>
                                            </span>
                                            Primary Identity Details
                                        </h2>
                                        <div className="grid grid-cols-2 gap-x-10 gap-y-12">
                                            <div className="col-span-2">
                                                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-3 opacity-60">Full Legal Name</label>
                                                <input 
                                                    className="w-full bg-[#f3f4f5] border-none rounded-2xl p-5 text-lg font-black tracking-tight focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-outline/30" 
                                                    placeholder="e.g. Jonathan Aris" 
                                                    type="text"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-3 opacity-60">Date of Birth</label>
                                                <input 
                                                    className="w-full bg-[#f3f4f5] border-none rounded-2xl p-5 text-lg font-bold focus:ring-4 focus:ring-primary/10 transition-all" 
                                                    type="date"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-3 opacity-60">Gender Identity</label>
                                                <select className="w-full bg-[#f3f4f5] border-none rounded-2xl p-5 text-lg font-bold focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer">
                                                    <option>Select Gender</option>
                                                    <option>Male</option>
                                                    <option>Female</option>
                                                    <option>Non-binary</option>
                                                    <option>Prefer not to say</option>
                                                </select>
                                            </div>
                                            <div className="col-span-2">
                                                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-4 opacity-60">Clinical Priority</label>
                                                <div className="flex gap-4">
                                                    {[
                                                        { id: 'routine', label: 'Routine', color: 'tertiary', dot: 'bg-tertiary' },
                                                        { id: 'urgent', label: 'Urgent', color: 'primary', dot: 'bg-primary', default: true },
                                                        { id: 'emergency', label: 'Emergency', color: 'error', dot: 'bg-error' },
                                                    ].map((p) => (
                                                        <label key={p.id} className="flex-1 cursor-pointer group">
                                                            <input className="hidden peer" name="priority" type="radio" defaultChecked={p.default} />
                                                            <div className={`p-5 rounded-2xl border-2 border-outline-variant/10 flex items-center justify-center gap-3 transition-all peer-checked:border-${p.color} peer-checked:bg-${p.color}/5 font-black text-xs uppercase tracking-widest`}>
                                                                <div className={`w-2.5 h-2.5 rounded-full ${p.dot} shadow-sm transition-transform group-hover:scale-125`}></div>
                                                                <span className={`text-${p.color}`}>{p.label}</span>
                                                            </div>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] p-10 border border-white/60 text-left">
                                        <h2 className="text-xl font-black text-on-surface mb-6 font-headline tracking-tight">Medical History Summary</h2>
                                        <textarea 
                                            className="w-full bg-[#f3f4f5] border-none rounded-[2rem] p-6 text-on-surface font-medium transition-all focus:ring-4 focus:ring-primary/10 h-40 resize-none shadow-inner" 
                                            placeholder="Describe chronic conditions, allergies, or immediate symptoms reported..."
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex justify-between items-center pt-6 px-4">
                            <button 
                                onClick={() => setStep(Math.max(1, step - 1))}
                                className="px-10 py-4 text-xs font-black uppercase tracking-[0.25em] text-primary hover:bg-primary/5 rounded-2xl transition-all active:scale-95 shadow-sm"
                            >
                                Back
                            </button>
                            <div className="flex gap-4">
                                <button className="px-10 py-4 text-xs font-black uppercase tracking-[0.25em] text-outline hover:bg-slate-100 rounded-2xl transition-all">Save Draft</button>
                                <button 
                                    onClick={() => setStep(Math.min(3, step + 1))}
                                    className="px-12 py-5 bg-primary text-white text-xs font-black uppercase tracking-[0.25em] rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3"
                                >
                                    {step === 3 ? 'Finalize Admission' : 'Next Step'}
                                    <span className="material-symbols-outlined text-sm font-black">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Contextual Helper */}
                    <div className="space-y-8 text-left">
                        <div className="bg-primary p-10 rounded-[2.5rem] text-white overflow-hidden relative shadow-2xl group">
                            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
                            <h3 className="font-black text-2xl mb-6 font-headline tracking-tight relative z-10">Care Guidance</h3>
                            <p className="text-on-primary-container text-sm font-medium leading-relaxed mb-8 opacity-90 relative z-10">
                                Verify all identity credentials against the national clinical database to ensure seamless insurance processing.
                            </p>
                            <ul className="space-y-6 relative z-10">
                                {[
                                    { text: 'Verify Valid Photo ID', icon: 'check_circle' },
                                    { text: 'Confirm Next of Kin', icon: 'check_circle' },
                                    { text: 'Consent for Treatment', icon: 'check_circle' },
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-xs font-black uppercase tracking-widest">
                                        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8 opacity-60">Staff on Duty</h4>
                            <div className="flex flex-col gap-8">
                                {[
                                    { name: 'Nurse Elena Vance', role: 'Triage Specialist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYIzhux752-RNa5_QKkqwO09Ews11e9FIRGYIfaeCDj_bn8X4tTorDzv3S_FOY_r8cuz1CsLZOntb3udGURnb5ZwrKbPrY_jH-D4ldPnPPC19HzS08CJ_q8uuR_yzoAZpkG5c2-F2_7Ie08p0e1xOEhS2sAl7oJLwtQvBz4v_2eILyGSKABTDFfN1LFo0lkCNEA-gHoyUVw4OzzVNMPMyTOLGaA4dTY_ZAz80-zLMJVTSbU38cpEl6OGSGCNW001jnigFO3eEzocY5' },
                                    { name: 'Dr. Julian Reed', role: 'Attending Physician', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtfBmOY5xD9rYcHxvbP839zxitowB_4TBLpfZHeP22YxPdTRPAu1qb7kyMmSs3ypkukPW5kNDL3m7Hv5Qu8k6tXQPduRXCAZOWnzBA59oJAfiXC3mk9xQ_P9rXWBDPJW3Nry6P3DCITL3K5gcZKHPUiLOHmVD9VkPHHuOArpDavVV-GbGT2L9KxUQO55ZvmFAAif3T2fW_-T4fohYulFJaYsUP5A0ix6O_yYF1fzGaMYBCNGo-G9SkS078RzVGSh3b7G5fSgLxUBEH' },
                                ].map((staff, i) => (
                                    <div key={i} className="flex items-center gap-4 group cursor-pointer transition-all hover:translate-x-1">
                                        <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md border-2 border-white transition-all group-hover:border-primary/20">
                                            <img alt={staff.name} className="w-full h-full object-cover" src={staff.img} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-on-surface font-headline leading-tight">{staff.name}</p>
                                            <p className="text-[10px] font-bold text-on-surface-variant opacity-60 uppercase tracking-widest mt-1">{staff.role}</p>
                                        </div>
                                        <div className="ml-auto w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]"></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative rounded-[2.5rem] overflow-hidden aspect-video group shadow-2xl">
                            <img 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuClhjh2zquNYaBWEKuBuv12i3CsGH_k-MaSy1HfJsQna5Lzvt1HDwDmYnJj6aoWELBdcaUTY4QgQFEsSeRgNFEH9KYJyWu_6NM-Ue8nLuRUiuFO8Xz5MRSOrFApLezxcn-_Frw5ifSXz7PdXQAQHi0h7gECJWN4-8jENeOo9T2jbj9dm-8iPHQB67JmaNROabQlfYeCQcbS2yA1_bV6OvRa1zhMrZtoYADlprHXAPzZJVspfn8FYmwzP9vy__2jZtyQV8TzTNhtN2oM"
                                alt="Modern Hospital"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-8">
                                <p className="text-white text-xs font-black italic tracking-wide opacity-95">"Designing calm into clinical workflows."</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Admissions;
