import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login, user, loading } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    if (!loading && user) {
        return <Navigate to="/dashboard" />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const res = await login(email, password);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message || 'Authentication failed. Please verify credentials.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-surface font-body text-on-surface antialiased min-h-screen relative overflow-hidden flex items-center justify-center">

            {/* Floating Navigation Controls */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50 flex items-center gap-4">
                <button onClick={() => navigate(-1)} title="Go Back" className="w-12 h-12 rounded-full bg-white/60 hover:bg-white shadow-sm border border-outline-variant/20 flex items-center justify-center text-slate-600 hover:text-primary transition-colors glass-panel active:scale-95">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button onClick={() => navigate('/')} title="Go to Home Hub" className="w-12 h-12 rounded-full bg-white/60 hover:bg-white shadow-sm border border-outline-variant/20 flex items-center justify-center text-slate-600 hover:text-primary transition-colors glass-panel active:scale-95">
                    <span className="material-symbols-outlined">home</span>
                </button>
            </div>

            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-tertiary/5 rounded-full blur-[100px]"></div>
            </div>

            <main className="relative z-10 w-full max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                <div className="hidden lg:flex flex-col space-y-10 pr-12 text-left">
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center px-5 py-2 rounded-full bg-primary/10 text-primary font-black text-[10px] tracking-[0.25em] uppercase border border-primary/5 shadow-sm"
                        >
                            Institutional Access
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-headline font-black text-6xl text-primary leading-[1.05] tracking-tight"
                        >
                            Optimizing Patient <br/>
                            <span className="text-tertiary">Throughput Horizon.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-on-surface-variant text-lg max-w-md leading-relaxed font-medium"
                        >
                            Log in to the Clinical Horizon centralized command center for real-time ward telemetry and patient flow orchestration.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white/50 backdrop-blur-md p-6 rounded-[2rem] border border-white/60 shadow-xl shadow-blue-900/5 text-left group"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:rotate-6 transition-transform">
                                <span className="material-symbols-outlined text-2xl">bed</span>
                            </div>
                            <h3 className="font-headline font-black text-on-surface text-lg mb-2">Bed Allocation</h3>
                            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Real-time occupancy tracking across all wards.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white/50 backdrop-blur-md p-6 rounded-[2rem] border border-white/60 shadow-xl shadow-blue-900/5 text-left group"
                        >
                            <div className="w-12 h-12 bg-tertiary/10 rounded-2xl flex items-center justify-center text-tertiary mb-4 group-hover:rotate-6 transition-transform">
                                <span className="material-symbols-outlined text-2xl">insights</span>
                            </div>
                            <h3 className="font-headline font-black text-on-surface text-lg mb-2">Predictive Analytics</h3>
                            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Flow forecasting based on discharge patterns.</p>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center"
                >
                    <div className="bg-white/80 backdrop-blur-3xl w-full max-w-md p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-white/60 relative overflow-hidden group">

                        <div className="flex flex-col items-center mb-12 text-center">
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.8 }}
                                className="w-20 h-20 bg-primary rounded-[1.75rem] flex items-center justify-center mb-6 shadow-2xl shadow-primary/30 relative z-10"
                            >
                                <span className="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                            </motion.div>
                            <h2 className="font-headline font-black text-3xl tracking-tighter text-primary relative z-10">Clinical Horizon</h2>
                            <p className="text-on-surface-variant text-xs font-black uppercase tracking-[0.2em] mt-2 opacity-60 relative z-10">Bed Management Systems</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            {error && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-error/10 border border-error/20 rounded-2xl flex items-center gap-3 text-error relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-error"></div>
                                    <span className="material-symbols-outlined shrink-0">error</span>
                                    <p className="text-xs font-bold leading-relaxed">{error}</p>
                                </motion.div>
                            )}

                            <div className="text-left">
                                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant mb-3 ml-1" htmlFor="username">Identity Access</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-2xl">account_circle</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-5 bg-[#f3f4f5]/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all font-bold text-sm text-on-surface placeholder:text-outline/40 placeholder:font-medium"
                                        id="username"
                                        placeholder="Employee ID or Email"
                                        type="text"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="text-left">
                                <div className="flex justify-between items-center mb-3 px-1">
                                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant" htmlFor="password">Secure Credential</label>
                                    <Link className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline" to="#">Forgot Access?</Link>
                                </div>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-2xl">lock</span>
                                    <input
                                        className="w-full pl-14 pr-14 py-5 bg-[#f3f4f5]/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all font-bold text-sm text-on-surface placeholder:text-outline/40 placeholder:font-medium"
                                        id="password"
                                        placeholder="••••••••"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-xl">{showPassword ? "visibility_off" : "visibility"}</span>
                                    </button>
                                </div>
                            </div>

                            <div className="bg-tertiary/5 p-5 rounded-[1.5rem] flex items-start gap-4 text-left border border-tertiary/10">
                                <span className="material-symbols-outlined text-tertiary text-2xl mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                                <p className="text-[11px] text-on-tertiary-fixed-variant leading-relaxed font-bold">
                                    System will automatically sync to your assigned <span className="text-tertiary">Ward Dashboard</span> based on secure credentials.
                                </p>
                            </div>

                            <button
                                disabled={isSubmitting}
                                className="w-full py-5 btn-neon-flow bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl"
                                type="submit"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Authenticating...
                                    </>
                                ) : (
                                    <>
                                        Authenticate Securely
                                        <span className="material-symbols-outlined text-sm font-black">arrow_forward</span>
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-12 pt-10 border-t border-outline-variant/10 text-center relative z-10 text-left">
                            <p className="text-sm text-on-surface-variant font-medium flex items-center justify-center gap-3">
                                New medical staff member?
                                <Link className="text-primary font-black uppercase tracking-widest text-[11px] hover:underline" to="/register">Register Access</Link>
                            </p>
                        </div>

                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>

                    <footer className="mt-12 text-center px-4 opacity-50">
                        <div className="flex flex-wrap justify-center gap-6 mb-4">
                            {['Privacy Policy', 'Terms of Service', 'Security Compliance'].map((item) => (
                                <Link key={item} className="text-[10px] font-black text-primary uppercase tracking-[0.15em] hover:opacity-100 transition-opacity" to="/privacy">{item}</Link>
                            ))}
                        </div>
                        <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.2em]">© 2026 Clinical Horizon Bed Management Systems</p>
                    </footer>
                </motion.div>
            </main>

            <div className="fixed top-[15%] right-[10%] w-64 h-64 border-2 border-primary/5 rounded-full z-0 opacity-50 scale-150"></div>
            <div className="fixed top-[12%] right-[8%] w-80 h-80 border-2 border-primary/5 rounded-full z-0 opacity-30 scale-150"></div>
        </div>
    );
};

export default Login;
