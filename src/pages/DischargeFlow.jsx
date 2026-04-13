import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StepIndicator = ({ step, currentStep, label, icon }) => {
    const isActive = currentStep === step;
    const isCompleted = currentStep > step;

    return (
        <div className="flex flex-col items-center group relative cursor-pointer">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-xl ${
                isActive ? 'horizon-gradient text-white scale-110' : 
                isCompleted ? 'bg-primary/10 text-primary border-2 border-primary' : 
                'bg-white dark:bg-slate-800 text-slate-300 border-2 border-outline-variant/10 group-hover:bg-slate-50'
            }`}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: isActive || isCompleted ? "'FILL' 1" : "" }}>{icon}</span>
            </div>
            <p className={`mt-4 text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}>{label}</p>
            {step < 4 && (
                <div className={`absolute left-[50%] top-7 w-[160px] h-[3px] -z-10 transition-all duration-700 ${
                    isCompleted ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-outline-variant/10'
                }`} />
            )}
        </div>
    );
};

const DischargeFlow = () => {
    const [currentStep, setCurrentStep] = useState(1);

    const steps = [
        { id: 1, label: "Clinical Review", icon: "clinical_notes" },
        { id: 2, label: "Final Vitals", icon: "vital_signs" },
        { id: 3, label: "Medication", icon: "medication" },
        { id: 4, label: "Logistic Sync", icon: "local_shipping" }
    ];

    const nextStep = () => currentStep < 4 && setCurrentStep(currentStep + 1);
    const prevStep = () => currentStep > 1 && setCurrentStep(currentStep - 1);

    return (
        <div className="space-y-12 max-w-7xl mx-auto pb-20">
            {/* Page Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="font-manrope font-black text-4xl text-primary tracking-tighter">Patient Discharge Workflow</h2>
                    <p className="text-on-surface-variant mt-2 font-bold text-sm uppercase tracking-widest opacity-70">Finalizing Clinical Care Cycle • Case ID: #DC-22019</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-xs font-black text-on-surface tracking-tight">Johnathan D. Pruitt</p>
                        <p className="text-[10px] text-tertiary font-black uppercase tracking-widest">Medical Resident</p>
                    </div>
                    <img alt="staff" className="w-10 h-10 rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMu7N_9C-m7Jp4G9Y-yJbH_u-vX-R-r_B_Z_x4z_u-vX-R-r_B_Z" />
                </div>
            </div>

            {/* Premium Stepper */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 py-12 shadow-xl shadow-blue-900/5 flex justify-between items-center max-w-4xl mx-auto border border-outline-variant/10">
                {steps.map((step) => (
                    <StepIndicator key={step.id} {...step} currentStep={currentStep} step={step.id} />
                ))}
            </div>

            {/* Workflow Content Grid */}
            <div className="grid grid-cols-12 gap-10">
                {/* Left Column: Form/Workflow */}
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-10 shadow-sm border border-outline-variant/10 min-h-[500px] flex flex-col"
                        >
                            <div className="mb-10">
                                <span className="px-4 py-1.5 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg">Step {currentStep} of 4</span>
                                <h3 className="text-3xl font-manrope font-black text-primary mt-4 tracking-tight">
                                    {currentStep === 1 && "Complete Clinical Summary"}
                                    {currentStep === 2 && "Capture Terminal Vitals"}
                                    {currentStep === 3 && "Medication Reconciliation"}
                                    {currentStep === 4 && "Final Logistics & Sign-off"}
                                </h3>
                            </div>

                            <div className="flex-1 space-y-6">
                                {currentStep === 1 && (
                                    <>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest ml-1">Final Care Summary</label>
                                            <textarea className="w-full bg-surface-container-low border-none rounded-2xl p-6 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all min-h-[160px]" placeholder="Outline patient's final recovery milestones and discharge readiness..."></textarea>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="p-6 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/20">
                                                <p className="text-[10px] font-black uppercase text-tertiary mb-2">Institutional Review</p>
                                                <p className="text-xs font-semibold text-on-surface-variant">Attending verification pending</p>
                                            </div>
                                            <div className="p-6 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/20">
                                                <p className="text-[10px] font-black uppercase text-primary mb-2">Telemetry Audit</p>
                                                <p className="text-xs font-semibold text-on-surface-variant">Last 24h stability confirmed</p>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {currentStep === 2 && (
                                    <div className="grid grid-cols-2 gap-8">
                                        {[
                                            { label: "Systolic BP", value: "118", unit: "mmHg", icon: "monitor_heart", color: "text-primary" },
                                            { label: "Diastolic BP", value: "76", unit: "mmHg", icon: "favorite", color: "text-tertiary" },
                                            { label: "Spo2", value: "98", unit: "%", icon: "air", color: "text-primary" },
                                            { label: "Heart Rate", value: "72", unit: "bpm", icon: "pulse", color: "text-error" }
                                        ].map((vital, i) => (
                                            <div key={i} className="p-6 bg-surface-container-low rounded-2xl flex items-center justify-between group hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-outline-variant/10">
                                                <div className="flex items-center gap-4">
                                                    <span className={`material-symbols-outlined ${vital.color} text-3xl opacity-60`}>{vital.icon}</span>
                                                    <div>
                                                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{vital.label}</p>
                                                        <p className="text-2xl font-manrope font-black">{vital.value} <span className="text-xs opacity-40">{vital.unit}</span></p>
                                                    </div>
                                                </div>
                                                <button className="material-symbols-outlined text-slate-300 opacity-0 group-hover:opacity-100 hover:text-primary transition-all">save</button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {currentStep === 3 && (
                                    <div className="space-y-4">
                                        {[
                                            { name: "Lisinopril 10mg", freq: "Once Daily", type: "Oral" },
                                            { name: "Atorvastatin 20mg", freq: "Nightly", type: "Oral" },
                                            { name: "Metformin 500mg", freq: "Twice Daily", type: "Oral" }
                                        ].map((med, i) => (
                                            <div key={i} className="p-5 bg-white border border-outline-variant/10 rounded-2xl flex items-center justify-between shadow-sm">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                                                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>medication</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-primary tracking-tight">{med.name}</p>
                                                        <p className="text-[10px] text-on-surface-variant/60 font-black uppercase tracking-widest">{med.freq} • {med.type}</p>
                                                    </div>
                                                </div>
                                                <span className="material-symbols-outlined text-tertiary">check_circle</span>
                                            </div>
                                        ))}
                                        <button className="w-full py-4 border-2 border-dashed border-outline-variant/20 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all mt-4">
                                            + Add Prescription Override
                                        </button>
                                    </div>
                                )}

                                {currentStep === 4 && (
                                    <div className="space-y-8">
                                        <div className="p-8 bg-tertiary-container/10 rounded-3xl border border-tertiary-fixed-dim/20 flex flex-col md:flex-row items-center gap-8">
                                            <div className="w-20 h-20 rounded-2xl horizon-gradient flex items-center justify-center text-white shrink-0 shadow-lg">
                                                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_mode</span>
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-manrope font-black text-primary tracking-tight">Auto-Trigger System Turnover</h4>
                                                <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed mt-1">Completing this discharge will automatically notify the <span className="font-black text-tertiary">Maintenance Hub</span> to initiate bed cleaning protocols for Bed 202-A.</p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-4">
                                                <label className="flex items-center gap-4 p-5 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-white transition-all border border-transparent hover:border-outline-variant/10 group">
                                                    <input type="checkbox" className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary shadow-sm" />
                                                    <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest group-hover:text-primary transition-colors">Documents Printed</span>
                                                </label>
                                                <label className="flex items-center gap-4 p-5 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-white transition-all border border-transparent hover:border-outline-variant/10 group">
                                                    <input type="checkbox" className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary shadow-sm" />
                                                    <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest group-hover:text-primary transition-colors">Escort Arranged</span>
                                                </label>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest ml-1">Transportation Method</label>
                                                <select className="w-full bg-surface-container-low border-none rounded-2xl p-4 text-xs font-black uppercase tracking-widest focus:ring-2 focus:ring-primary/20 appearance-none">
                                                    <option>Private Vehicle</option>
                                                    <option>Ambulance Service</option>
                                                    <option>Institutional Shuttle</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-12 flex justify-between items-center pt-8 border-t border-outline-variant/10">
                                <button 
                                    onClick={prevStep}
                                    disabled={currentStep === 1}
                                    className={`px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                                        currentStep === 1 ? 'opacity-0 cursor-default' : 'text-slate-500 hover:bg-slate-100 hover:text-primary active:scale-95'
                                    }`}
                                >
                                    Previous Segment
                                </button>
                                <button 
                                    onClick={nextStep}
                                    className="px-10 py-3.5 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                                >
                                    {currentStep === 4 ? "Finalize Clinical Discharge" : "Save & Continue Flow"}
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right Column: Patient Snapshot */}
                <aside className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 shadow-sm">
                        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-outline-variant/10">
                            <div className="relative">
                                <img alt="patient" className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-4 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUyY3VfQpWqR_x-7mN_z_v-R-r_B_Z_x4z_p" />
                                <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-tertiary-fixed text-tertiary rounded-lg shadow-lg flex items-center justify-center border-2 border-white">
                                    <span className="material-symbols-outlined text-sm font-black">verified</span>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-manrope font-black text-2xl text-primary tracking-tight">Alicia Thorne</h4>
                                <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.2em] mt-1 opacity-60">DOB: 12 July 1984</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Bed</span>
                                <span className="text-sm font-black text-primary underline decoration-2 underline-offset-4 tracking-tight">Bed 202-A (ICU)</span>
                            </div>
                            <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">LOS</span>
                                <span className="text-sm font-black text-primary tracking-tight">08 Days</span>
                            </div>
                            <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Charges</span>
                                <span className="text-sm font-black text-tertiary tracking-tight">$14,282.00</span>
                            </div>
                        </div>

                        <div className="mt-10 p-6 bg-primary/5 rounded-2xl border border-dashed border-primary/20">
                            <p className="text-[10px] font-black uppercase text-primary mb-4 tracking-[0.2em]">Institutional Insurance</p>
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>medical_information</span>
                                </div>
                                <div>
                                    <p className="text-xs font-black text-primary leading-tight">Aetna Health Pro</p>
                                    <p className="text-[10px] font-medium text-slate-500">Plan: Platinum 500-G</p>
                                </div>
                            </div>
                            <button className="w-full mt-6 py-3.5 bg-white text-primary rounded-xl text-[9px] font-black uppercase tracking-widest border border-primary/10 hover:bg-primary hover:text-white transition-all shadow-sm">
                                Verify Clinical Coding
                            </button>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl group cursor-pointer active:scale-95 transition-transform">
                        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-primary/30 rounded-full blur-3xl group-hover:bg-primary/50 transition-colors"></div>
                        <div className="relative z-10">
                            <h5 className="font-manrope font-black text-xl mb-2 tracking-tight">Institutional Survey</h5>
                            <p className="text-xs text-blue-100/60 font-medium leading-relaxed">Ensure patient completes satisfaction telemetry via the terminal bedside tablet before final check-out.</p>
                            <div className="mt-8 flex items-center justify-between">
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-300">Start Digital Survey</span>
                                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default DischargeFlow;
