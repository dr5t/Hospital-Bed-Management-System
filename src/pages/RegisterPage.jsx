import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('user');
    const [hospitalName, setHospitalName] = useState('');
    const [hospitalId, setHospitalId] = useState('');
    const [error, setError] = useState('');
    const [verificationSent, setVerificationSent] = useState(false);
    const { register, user, loading } = useAuth();

    if (!loading && user) {
        return <Navigate to="/dashboard" />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        try {
            const result = await register(email, password, { name, role, hospitalName, hospitalId });
            if (result.success && result.verificationSent) {
                setVerificationSent(true);
            } else if (!result.success) {
                setError(result.message);
            }
        } catch {
            setError('Registration failed. Please try again.');
        }
    };

    return (
        <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col antialiased">
            <main className="flex-grow flex items-center justify-center relative py-12 px-4 overflow-hidden">

                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-fixed/30 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-tertiary-fixed/20 rounded-full blur-[120px]"></div>

                <div className="w-full max-w-5xl grid md:grid-cols-12 gap-0 shadow-[0_32px_64px_-16px_rgba(0,73,131,0.15)] rounded-[3rem] overflow-hidden relative z-10 bg-white/40 border border-white/40">

                    <div className="hidden md:flex md:col-span-5 bg-primary p-12 text-on-primary flex flex-col justify-between relative overflow-hidden text-left">
                        <div className="absolute inset-0 opacity-15">
                            <img
                                alt="modern hospital interior"
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf_8zEowxK9YqVXcSGykBX5dKgsGZtd4feRs13_FVNcOZo1GaIKpvEC8yYSZyGI9IDE_IHRGv1tpErMJNujHkzcjlanNbwoLQKH1RHtW5xxXCHSnuKXXWokeEb8FpuWKqv_toQyi-Wkqh-IKNa0qylEW1nMw3m-J40tNLwZFlHnbd3Y8EVTTptHSA1EC0Ujseu46fGzYevg1CcV_3ZSmyQJdgFNfLFjL6syFfiw6MNwGHrAwvhf47MneNlvxrh1Wi3MociWbgWmweC"
                            />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                                    <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
                                </div>
                                <h1 className="font-headline font-black text-xl tracking-tight uppercase">Clinical Horizon</h1>
                            </div>
                            <h2 className="font-headline text-4xl font-black leading-tight mb-6">The future of bed management.</h2>
                            <p className="text-on-primary-container text-lg leading-relaxed font-medium opacity-90">Join an ecosystem designed for serenity, precision, and patient-first care.</p>
                        </div>
                        <div className="relative z-10 space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-md">
                                    <span className="material-symbols-outlined text-on-primary-container text-xl">speed</span>
                                </div>
                                <div>
                                    <p className="font-bold text-sm tracking-wide">Real-time Coordination</p>
                                    <p className="text-xs opacity-70 mt-1">Instant updates across wards and departments.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-md">
                                    <span className="material-symbols-outlined text-on-primary-container text-xl">shield</span>
                                </div>
                                <div>
                                    <p className="font-bold text-sm tracking-wide">Enterprise Security</p>
                                    <p className="text-xs opacity-70 mt-1">HIPAA compliant and high-encryption storage.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-7 glass-panel p-8 md:p-14 flex flex-col justify-center bg-white/80">
                        <div className="mb-10 text-left">
                            <h3 className="font-headline text-4xl font-black text-primary mb-2 tracking-tighter">Create Account</h3>
                            <p className="text-on-surface-variant font-medium">Step into your new command center.</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-error-container text-error text-xs font-bold rounded-xl text-left border border-error/10">
                                {error}
                            </div>
                        )}

                        {verificationSent ? (
                            <div className="text-center py-12 space-y-8 animate-in fade-in zoom-in duration-500">
                                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="material-symbols-outlined text-primary text-5xl animate-bounce">mark_email_read</span>
                                </div>
                                <h3 className="font-headline text-3xl font-black text-primary tracking-tighter">Verification Sent!</h3>
                                <div className="space-y-4 max-w-sm mx-auto">
                                    <p className="text-on-surface-variant font-medium leading-relaxed">
                                        We've sent a secure verification link to <span className="text-primary font-bold">{email}</span>.
                                    </p>
                                    <p className="text-xs text-outline font-bold uppercase tracking-widest leading-loose">
                                        Please verify your account to unlock the Clinical Horizon command center.
                                    </p>
                                </div>
                                <div className="pt-8 space-y-4">
                                    <button onClick={() => setVerificationSent(false)} className="text-primary font-black uppercase tracking-widest text-xs hover:underline">
                                        Use a different email
                                    </button>
                                    <div className="pt-4">
                                        <Link to="/login" className="px-8 py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl">
                                            Return to Login
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8 text-left">
                                {/* ... existing form fields ... */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] px-1">Account Role</label>
                                    <div className="grid grid-cols-2 p-1.5 bg-surface-container-high/60 rounded-full border border-outline-variant/10">
                                        <button
                                            type="button"
                                            onClick={() => setRole('user')}
                                            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${role === 'user' ? 'bg-white shadow-md text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                                        >
                                            <span className="material-symbols-outlined text-lg">person</span>
                                            <span className="text-xs font-black uppercase tracking-wider">Regular User</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setRole('hospital_admin')}
                                            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${role === 'hospital_admin' ? 'bg-white shadow-md text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                                        >
                                            <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                                            <span className="text-xs font-black uppercase tracking-wider">Facility Admin</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Full Name</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">badge</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                placeholder="John Doe"
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Organization</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">corporate_fare</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                placeholder="Mercy General"
                                                type="text"
                                                value={hospitalName}
                                                onChange={(e) => setHospitalName(e.target.value)}
                                                required={role === 'hospital_admin'}
                                            />
                                        </div>
                                    </div>
                                    {role === 'hospital_admin' && (
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Hospital ID</label>
                                            <div className="group relative">
                                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">tag</span>
                                                <input
                                                    className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                    placeholder="H-1001"
                                                    type="text"
                                                    value={hospitalId}
                                                    onChange={(e) => setHospitalId(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    )}
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Email Address</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">mail</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                placeholder="john.doe@hospital.org"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Password</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">lock</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                placeholder="••••••••"
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2">Confirm</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">enhanced_encryption</span>
                                            <input
                                                className="w-full pl-12 pr-4 py-4 bg-surface-container-high/60 border-none rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant font-medium text-sm"
                                                placeholder="••••••••"
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 px-2">
                                    <input className="mt-1 w-5 h-5 rounded-lg text-primary focus:ring-primary/20 border-outline-variant bg-surface-container" type="checkbox" required />
                                    <span className="text-xs text-on-surface-variant font-medium leading-relaxed">
                                        By joining, I agree to the <a className="text-primary font-bold underline decoration-primary/20" href="#">Compliance</a> standards and <a className="text-primary font-bold underline decoration-primary/20" href="#">Terms</a> of Clinical Horizon.
                                    </span>
                                </div>

                                <button className="w-full py-5 horizon-gradient-reverse bg-primary text-white rounded-2xl font-headline font-black text-sm tracking-[0.2em] uppercase shadow-2xl shadow-primary/25 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4" type="submit">
                                    Join the Network
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </button>

                                <div className="text-center mt-10">
                                    <p className="text-sm text-on-surface-variant font-medium">Already a member? <Link to="/login" className="text-primary font-black uppercase tracking-tight ml-1 text-xs hover:underline">Log in here</Link></p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </main>

            <footer className="w-full py-10 mt-auto bg-slate-50 border-t border-slate-200/50">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        © 2026 Clinical Horizon Bed Management Systems. All Rights Reserved.
                    </div>
                    <div className="flex gap-8">
                        <a className="text-slate-400 hover:text-primary text-[10px] font-bold uppercase tracking-widest transition-all" href="#">Privacy</a>
                        <a className="text-slate-400 hover:text-primary text-[10px] font-bold uppercase tracking-widest transition-all" href="#">Terms</a>
                        <a className="text-slate-400 hover:text-primary text-[10px] font-bold uppercase tracking-widest transition-all" href="#">Security</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default RegisterPage;
