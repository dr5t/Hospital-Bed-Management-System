import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PasswordReset = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');

    const handleResetRequest = (e) => {
        e.preventDefault();
        setStep(2);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-surface-container relative overflow-hidden">
            {/* Background Decorative Rings */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] border-[40px] border-primary/5 rounded-full -z-10"></div>
            <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] bg-tertiary/5 rounded-full blur-[100px] -z-10"></div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-outline-variant/10 overflow-hidden"
            >
                <div className="p-12">
                    {/* Brand Identity */}
                    <div className="flex items-center gap-4 mb-16">
                        <div className="w-12 h-12 bg-primary rounded-[1rem] flex items-center justify-center shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                        </div>
                        <div>
                            <h1 className="font-manrope font-black text-2xl text-primary tracking-tighter">Clinical Horizon</h1>
                            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] opacity-60">Credential Recovery Protocol</p>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div 
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-10"
                            >
                                <div>
                                    <h2 className="font-manrope font-black text-4xl text-on-surface tracking-tighter leading-tight mb-4">Institutional Credential Recovery</h2>
                                    <p className="text-on-surface-variant font-medium text-sm leading-relaxed opacity-70">
                                        Enter your clinical email address to receive a secure recovery code. Your institutional role and access level will be verified through the central registry.
                                    </p>
                                </div>

                                <form onSubmit={handleResetRequest} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Professional Email</label>
                                        <div className="relative group">
                                            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity">alternate_email</span>
                                            <input 
                                                required
                                                type="email" 
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full h-16 pl-14 pr-8 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all focus:bg-white" 
                                                placeholder="dr.smith@clinicalhorizon.gov" 
                                            />
                                        </div>
                                    </div>

                                    <button 
                                        type="submit"
                                        className="w-full h-16 horizon-gradient text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                                    >
                                        Submit Recovery Request
                                    </button>
                                </form>

                                <div className="text-center pt-10">
                                    <button 
                                        onClick={() => navigate('/login')}
                                        className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hover:text-primary transition-colors inline-flex items-center gap-3"
                                    >
                                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                                        Back to Login Portal
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-12 text-center"
                            >
                                <div className="w-24 h-24 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse shadow-inner shadow-tertiary/5">
                                    <span className="material-symbols-outlined text-5xl text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>mark_email_read</span>
                                </div>
                                
                                <div className="space-y-4">
                                    <h2 className="font-manrope font-black text-3xl text-on-surface tracking-tighter">Verification Link Dispatched</h2>
                                    <p className="text-on-surface-variant font-medium text-sm leading-relaxed opacity-70 max-w-sm mx-auto">
                                        System-wide verification successful. A secure reset link has been dispatched to <span className="text-primary font-black">{email}</span>.
                                    </p>
                                </div>

                                <div className="bg-surface-container-low p-6 rounded-2xl border border-dashed border-outline-variant/20 inline-block">
                                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest leading-relaxed">
                                        Institutional Notice: This link will expire in <span className="text-primary">15 minutes</span> for compliance security.
                                    </p>
                                </div>

                                <div className="pt-8 space-y-4">
                                    <button 
                                        onClick={() => navigate('/login')}
                                        className="w-full h-16 bg-white dark:bg-slate-800 text-primary border-2 border-primary/10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary/5 transition-all"
                                    >
                                        Return to Home
                                    </button>
                                    <p className="text-xs font-bold text-slate-400">Didn't receive the email? <button onClick={() => setStep(1)} className="text-primary hover:underline">Try again</button></p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Support Footer */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 opacity-40 grayscale group hover:opacity-100 hover:grayscale-0 transition-all">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">support_agent</span>
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">IT Support</span>
                </div>
                <div className="w-[1px] h-4 bg-slate-300"></div>
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">verified_user</span>
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">HIPAA Compliant</span>
                </div>
            </div>
        </div>
    );
};

export default PasswordReset;
