import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showResend, setShowResend] = useState(false);
    const { login, loginWithGoogle, resendVerification, user, loading } = useAuth();
    const navigate = useNavigate();

    if (!loading && user) {
        if (user.role === 'admin' || user.role === 'superadmin') {
            return <Navigate to="/admin" />;
        } else if (user.role === 'user') {
            return <Navigate to="/nearby" />;
        } else {
            return <Navigate to="/dashboard" />;
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setShowResend(false);
        try {
            const res = await login(email, password);
            if (res.success) {
                handleRedirect(res.user);
            } else if (res.message === 'VERIFICATION_REQUIRED') {
                setError('Email not verified. Please check your inbox for the verification link.');
                setShowResend(true);
            } else {
                setError(res.message || 'Invalid credentials.');
            }
        } catch {
            setError('System error. Please try again.');
        }
    };

    const handleGoogleLogin = async () => {
        const res = await loginWithGoogle();
        if (res.success) {
            handleRedirect(res.user);
        } else {
            setError(res.message);
        }
    };

    const handleRedirect = (user) => {
        if (user.role === 'admin' || user.role === 'superadmin') {
            navigate('/admin');
        } else if (user.role === 'user') {
            navigate('/nearby');
        } else {
            navigate('/dashboard');
        }
    };

    const handleResend = async () => {
        await resendVerification();
        alert('Verification email resent!');
    };

    return (
        <div className="bg-surface font-body text-on-surface antialiased min-h-screen relative overflow-hidden flex items-center justify-center">

            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-tertiary/5 rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
            </div>

            <main className="relative z-10 w-full max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                <div className="hidden lg:flex flex-col space-y-8 pr-12 text-left">
                    <div className="space-y-4">
                        <span className="inline-flex items-center px-4 py-1 rounded-full bg-primary/10 text-primary font-headline font-bold text-xs tracking-wider uppercase">
                            Institutional Access
                        </span>
                        <h1 className="font-headline font-extrabold text-5xl text-primary leading-[1.1] tracking-tight">
                            Optimizing Patient <br/>
                            <span className="text-tertiary">Throughput Horizon.</span>
                        </h1>
                        <p className="text-on-surface-variant text-lg max-w-md leading-relaxed font-medium">
                            Access the Clinical Horizon centralized command center for real-time ward overview and patient flow logistics.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 shadow-sm">
                            <span className="material-symbols-outlined text-primary mb-2">bed</span>
                            <h3 className="font-headline font-bold text-on-surface">Bed Allocation</h3>
                            <p className="text-xs text-on-surface-variant font-medium">Real-time occupancy tracking across all wards.</p>
                        </div>
                        <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 shadow-sm">
                            <span className="material-symbols-outlined text-tertiary mb-2">insights</span>
                            <h3 className="font-headline font-bold text-on-surface">Predictive Analytics</h3>
                            <p className="text-xs text-on-surface-variant font-medium">Flow forecasting based on discharge patterns.</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <div className="glass-panel w-full max-w-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-primary/10 border border-white/40 bg-white/70">

                        <div className="flex flex-col items-center mb-10">
                            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                                <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                            </div>
                            <h2 className="font-headline font-extrabold text-2xl tracking-tighter text-primary">Clinical Horizon</h2>
                            <p className="text-on-surface-variant text-sm font-bold uppercase tracking-wider opacity-70">Bed Management Systems</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-error-container text-error text-xs font-bold rounded-xl animate-in fade-in slide-in-from-top-2 text-left">
                                {error}
                                {showResend && (
                                    <button onClick={handleResend} className="block mt-2 text-primary hover:underline uppercase tracking-widest text-[10px]">
                                        Resend Link?
                                    </button>
                                )}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6 text-left">
                            <div>
                                <label className="block text-[10px] font-headline font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 ml-1" htmlFor="username">Identity Access</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">account_circle</span>
                                    <input
                                        className="w-full pl-12 pr-4 py-4 bg-surface-container-high/50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline/60 text-on-surface font-medium"
                                        id="username"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Employee ID or Email"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2 px-1">
                                    <label className="block text-[10px] font-headline font-black uppercase tracking-[0.2em] text-on-surface-variant" htmlFor="password">Secure Credential</label>
                                    <a className="text-[10px] font-bold text-primary hover:underline decoration-primary/30 uppercase tracking-wider" href="#">Forgot?</a>
                                </div>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">lock</span>
                                    <input
                                        className="w-full pl-12 pr-4 py-4 bg-surface-container-high/50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline/60 text-on-surface font-medium"
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="bg-tertiary-container/10 p-4 rounded-xl flex items-start gap-3 border border-tertiary/5">
                                <span className="material-symbols-outlined text-tertiary text-lg mt-0.5">info</span>
                                <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed font-medium">
                                    System will automatically redirect to your assigned <strong>Ward Control</strong> dashboard based on your staff credentials.
                                </p>
                            </div>

                            <button
                                className="signature-btn w-full py-4 rounded-xl text-white font-headline font-black text-sm tracking-widest uppercase shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all"
                                type="submit"
                            >
                                Authenticate Securely
                            </button>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-outline-variant/20"></div>
                                </div>
                                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.2em] text-outline">
                                    <span className="bg-white/70 px-4">OR CONTINUE WITH</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                className="w-full py-4 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center gap-3 hover:bg-surface-container-low transition-all shadow-sm"
                            >
                                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                                <span className="text-xs font-black text-on-surface uppercase tracking-widest">Medical ID (Google)</span>
                            </button>
                        </form>

                        <div className="mt-10 pt-8 border-t border-outline-variant/30 text-center">
                            <p className="text-sm text-on-surface-variant font-medium">
                                New medical staff member?
                                <Link to="/register" className="text-primary font-black hover:underline ml-1 uppercase tracking-tight text-xs">Request Account Access</Link>
                            </p>
                        </div>
                    </div>

                    <footer className="mt-8 text-center px-4">
                        <div className="flex flex-wrap justify-center gap-4 mb-3">
                            <a className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-primary transition-colors font-headline" href="#">Privacy Policy</a>
                            <span className="text-outline-variant text-[10px]">•</span>
                            <a className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-primary transition-colors font-headline" href="#">Terms</a>
                            <span className="text-outline-variant text-[10px]">•</span>
                            <a className="text-[10px] font-bold text-outline uppercase tracking-widest hover:text-primary transition-colors font-headline" href="#">Security</a>
                        </div>
                        <p className="text-[9px] text-outline font-bold uppercase tracking-widest opacity-60">© 2026 Clinical Horizon Systems. All Rights Reserved.</p>
                    </footer>
                </div>
            </main>

            <div className="fixed top-[15%] right-[10%] w-64 h-64 border border-primary/5 rounded-full z-0 opacity-50"></div>
            <div className="fixed top-[12%] right-[8%] w-80 h-80 border border-primary/5 rounded-full z-0 opacity-30"></div>
        </div>
    );
};

export default LoginPage;
