import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const navigate = useNavigate();
    const { register, user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState('user');
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '', medicalCenter: '', email: '', password: '', confirmPassword: '',
        hospitalName: '', hospitalId: '', hospitalAddress: ''
    });

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');

        const userData = { 
            role, 
            name: formData.fullName, 
            ...formData 
        };
        const res = await register(formData.email, formData.password, userData);

        if (res.success) {
            setLoading(false);
        } else {
            setError(res.message);
            setLoading(false);
        }
    };

    return (
        <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col antialiased">

            {/* Floating Navigation Controls */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50 flex items-center gap-4">
                <button onClick={() => navigate(-1)} title="Go Back" className="w-12 h-12 rounded-full bg-white/60 hover:bg-white shadow-sm border border-outline-variant/20 flex items-center justify-center text-slate-600 hover:text-primary transition-colors glass-panel active:scale-95">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button onClick={() => navigate('/')} title="Go to Home Hub" className="w-12 h-12 rounded-full bg-white/60 hover:bg-white shadow-sm border border-outline-variant/20 flex items-center justify-center text-slate-600 hover:text-primary transition-colors glass-panel active:scale-95">
                    <span className="material-symbols-outlined">home</span>
                </button>
            </div>

            <main className="flex-grow flex items-center justify-center relative py-12 px-4 overflow-hidden">

                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-fixed/30 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-tertiary-fixed/20 rounded-full blur-[120px] pointer-events-none"></div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-5xl grid md:grid-cols-12 shadow-2xl shadow-primary/10 rounded-[3rem] overflow-hidden relative z-10 bg-white border border-white/60"
                >

                    <div className="md:col-span-5 bg-primary p-12 text-on-primary flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute inset-0 opacity-20 transition-transform duration-1000 group-hover:scale-110">
                            <img
                                alt="modern hospital"
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf_8zEowxK9YqVXcSGykBX5dKgsGZtd4feRs13_FVNcOZo1GaIKpvEC8yYSZyGI9IDE_IHRGv1tpErMJNujHkzcjlanNbwoLQKH1RHtW5xxXCHSnuKXXWokeEb8FpuWKqv_toQyi-Wkqh-IKNa0qylEW1nMw3m-J40tNLwZFlHnbd3Y8EVTTptHSA1EC0Ujseu46fGzYevg1CcV_3ZSmyQJdgFNfLFjL6syFfiw6MNwGHrAwvhf47MneNlvxrh1Wi3MociWbgWmweC"
                            />
                        </div>
                        <div className="relative z-10 text-left">
                            <div className="flex items-center gap-3 mb-10">
                                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
                                <h1 className="font-headline font-black text-2xl tracking-tighter uppercase tracking-widest">Clinical Horizon</h1>
                            </div>
                            <h2 className="font-headline text-5xl font-black leading-[1.1] mb-6 tracking-tight">The future of bed management.</h2>
                            <p className="text-on-primary-container text-lg leading-relaxed font-medium opacity-90">Join an ecosystem designed for serenity, precision, and patient-first care.</p>
                        </div>

                        <div className="relative z-10 space-y-8 text-left">
                            <div className="flex items-start gap-5">
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                                    <span className="material-symbols-outlined text-white text-2xl">speed</span>
                                </div>
                                <div>
                                    <p className="font-black text-xs uppercase tracking-widest">Real-time Coordination</p>
                                    <p className="text-sm opacity-70 mt-1 font-medium italic">Instant updates across all clinical wards.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-5">
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                                    <span className="material-symbols-outlined text-white text-2xl">shield</span>
                                </div>
                                <div>
                                    <p className="font-black text-xs uppercase tracking-widest">Enterprise Security</p>
                                    <p className="text-sm opacity-70 mt-1 font-medium italic">HIPAA compliant and high-encryption storage.</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                    </div>

                    <div className="md:col-span-7 bg-white/60 backdrop-blur-3xl p-10 md:p-16 flex flex-col justify-center text-left">
                        <div className="mb-12">
                            <h3 className="font-headline text-4xl font-black text-primary tracking-tighter uppercase leading-none mb-3">Create Account</h3>
                            <p className="text-on-surface-variant font-medium text-sm tracking-wide">Step into your new institutional command center.</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-error-container/20 text-error text-xs font-bold rounded-xl text-left border border-error/10">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Account Role</label>
                                <div className="grid grid-cols-3 p-1.5 bg-[#edeeef] rounded-full shadow-inner border border-outline-variant/5">
                                    <label className="relative cursor-pointer">
                                        <input
                                            checked={role === 'user'}
                                            onChange={() => setRole('user')}
                                            className="peer sr-only"
                                            name="role"
                                            type="radio"
                                            value="user"
                                        />
                                        <div className="flex items-center justify-center gap-2 py-3 px-2 rounded-full transition-all peer-checked:bg-white peer-checked:shadow-lg text-on-surface-variant font-black text-[9px] uppercase tracking-widest peer-checked:text-primary">
                                            <span className="material-symbols-outlined text-base">person</span>
                                            User
                                        </div>
                                    </label>
                                    <label className="relative cursor-pointer">
                                        <input
                                            checked={role === 'hospital_admin'}
                                            onChange={() => setRole('hospital_admin')}
                                            className="peer sr-only"
                                            name="role"
                                            type="radio"
                                            value="hospital_admin"
                                        />
                                        <div className="flex items-center justify-center gap-2 py-3 px-2 rounded-full transition-all peer-checked:bg-white peer-checked:shadow-lg text-on-surface-variant font-black text-[9px] uppercase tracking-widest peer-checked:text-primary">
                                            <span className="material-symbols-outlined text-base">local_hospital</span>
                                            Hospital
                                        </div>
                                    </label>
                                    <label className="relative cursor-pointer">
                                        <input
                                            checked={role === 'superadmin'}
                                            onChange={() => setRole('superadmin')}
                                            className="peer sr-only"
                                            name="role"
                                            type="radio"
                                            value="superadmin"
                                        />
                                        <div className="flex items-center justify-center gap-2 py-3 px-2 rounded-full transition-all peer-checked:bg-white peer-checked:shadow-lg text-on-surface-variant font-black text-[9px] uppercase tracking-widest peer-checked:text-primary">
                                            <span className="material-symbols-outlined text-base">admin_panel_settings</span>
                                            Admin
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">Full Name</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">badge</span>
                                        <input className="w-full pl-14 pr-6 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" placeholder="e.g. John Doe" type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">
                                        {role === 'user' ? 'Associated Hospital (Optional)' : 'Hospital Name'}
                                    </label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">corporate_fare</span>
                                        <input 
                                            className="w-full pl-14 pr-6 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" 
                                            placeholder="e.g. Uttaranchal University" 
                                            type="text" 
                                            name="hospitalName" 
                                            value={formData.hospitalName} 
                                            onChange={handleInputChange} 
                                            required={role !== 'user'} 
                                        />
                                    </div>
                                </div>
                                {role !== 'user' && (
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">Hospital ID</label>
                                        <div className="group relative">
                                            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">pin</span>
                                            <input className="w-full pl-14 pr-6 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" placeholder="e.g. H-1001" type="text" name="hospitalId" value={formData.hospitalId} onChange={handleInputChange} required />
                                        </div>
                                    </div>
                                )}
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">Contact Email</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">mail</span>
                                        <input className="w-full pl-14 pr-6 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" placeholder="contact@domain.org" type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">Secure Password</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">lock</span>
                                        <input className="w-full pl-14 pr-12 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" placeholder="••••••••" type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleInputChange} required />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined text-xl">{showPassword ? "visibility_off" : "visibility"}</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-outline px-1 uppercase tracking-widest">Confirm Access</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">enhanced_encryption</span>
                                        <input className="w-full pl-14 pr-12 py-4 bg-surface-container-high border-none rounded-2xl focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold text-on-surface placeholder:text-outline-variant/50" placeholder="••••••••" type={showPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} required />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 px-2">
                                <input
                                    className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer shadow-sm"
                                    type="checkbox"
                                    required
                                />
                                <span className="text-[11px] font-bold text-on-surface-variant leading-relaxed opacity-80">
                                    By joining, I agree to the <Link className="text-primary hover:underline" to="/privacy">Compliance Protocols</Link> and <Link className="text-primary hover:underline" to="/privacy">Institutional Terms</Link> of Clinical Horizon.
                                </span>
                            </div>

                            <button
                                disabled={loading}
                                className="w-full py-6 btn-neon-flow bg-gradient-to-br from-primary to-primary-container text-white rounded-full"
                                type="submit"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Processing Access...
                                    </>
                                ) : (
                                    <>
                                        Authorize & Join Network
                                        <span className="material-symbols-outlined text-lg font-black">arrow_forward</span>
                                    </>
                                )}
                            </button>

                            <div className="text-center mt-8">
                                <p className="text-sm font-medium text-on-surface-variant">
                                    Already have an account? <Link className="text-primary font-black uppercase tracking-widest text-[11px] hover:underline ml-2" to="/login">Sign In</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </main>

            <footer className="w-full py-8 mt-auto bg-slate-50 border-t border-slate-200/50">
                <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] font-black text-outline uppercase tracking-[0.2em]">
                        © 2026
                        Clinical Horizon Bed Management Systems. All Rights Reserved.
                    </p>
                    <div className="flex gap-10">
                        {['Privacy Policy', 'Terms of Service', 'Security'].map((item) => (
                            <Link key={item} className="text-[10px] font-black text-outline uppercase tracking-[0.2em] hover:text-primary transition-colors" to="/privacy">{item}</Link>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Register;
