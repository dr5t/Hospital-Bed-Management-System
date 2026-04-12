import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('user');
    const [fullName, setFullName] = useState('');
    const [organization, setOrganization] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        try {
            setError('');
            setLoading(true);
            await register(email, password, { 
                role, 
                fullName, 
                organization,
                createdAt: new Date().toISOString()
            });
            navigate('/dashboard');
        } catch (err) {
            setError('Registration failed. ' + err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col antialiased">
            <main className="flex-grow flex items-center justify-center relative py-12 px-4 overflow-hidden">
                {/* Atmospheric Background Elements */}
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#d3e4ff]/30 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#b6ebff]/20 rounded-full blur-[120px]"></div>

                <div className="w-full max-w-4xl grid md:grid-cols-12 gap-0 shadow-2xl shadow-[#004983]/10 rounded-[3rem] overflow-hidden relative z-10">
                    {/* Branding/Visual Sidebar (Editorial Side) */}
                    <div className="md:col-span-5 bg-[#004983] p-12 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <img 
                                src="/images/stitch/hero_hallway.jpg" 
                                alt="hospital interior" 
                                className="w-full h-full object-cover" 
                            />
                        </div>
                        <div className="relative z-10">
                            <Link to="/" className="flex items-center gap-2 mb-8">
                                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
                                <h1 className="font-headline font-extrabold text-2xl tracking-tight text-white">Clinical Horizon</h1>
                            </Link>
                            <h2 className="font-headline text-4xl font-bold leading-tight mb-4 text-white">The future of bed management.</h2>
                            <p className="text-[#c5dbff] text-lg leading-relaxed font-light">Join an ecosystem designed for serenity, precision, and patient-first care.</p>
                        </div>
                        
                        <div className="relative z-10 space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-[#28619e] p-2 rounded-xl">
                                    <span className="material-symbols-outlined text-[#c5dbff]">speed</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Real-time Coordination</p>
                                    <p className="text-sm opacity-70 text-white">Instant updates across wards and departments.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-[#28619e] p-2 rounded-xl">
                                    <span className="material-symbols-outlined text-[#c5dbff]">shield</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Enterprise Security</p>
                                    <p className="text-sm opacity-70 text-white">HIPAA compliant and high-encryption data storage.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Registration Form Area */}
                    <div className="md:col-span-7 glass-panel p-8 md:p-12 flex flex-col justify-center bg-white/70 backdrop-blur-xl">
                        <div className="mb-10 text-left">
                            <h3 className="font-headline text-3xl font-bold text-[#004983] mb-2">Create Account</h3>
                            <p className="text-on-surface-variant">Step into your new command center.</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm flex gap-2 items-center">
                                <span className="material-symbols-outlined text-lg">error</span>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Role Selection (Segmented Control) */}
                            <div className="space-y-3 text-left">
                                <label className="font-headline text-sm font-semibold text-[#004983] uppercase tracking-wider">Account Role</label>
                                <div className="grid grid-cols-2 p-1.5 bg-[#edeeef] rounded-full">
                                    <button
                                        type="button"
                                        onClick={() => setRole('user')}
                                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${
                                            role === 'user' ? 'bg-white shadow-sm text-[#004983]' : 'text-on-surface-variant'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined text-xl">person</span>
                                        <span className="text-sm font-medium">Regular User</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('admin')}
                                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${
                                            role === 'admin' ? 'bg-white shadow-sm text-[#004983]' : 'text-on-surface-variant'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
                                        <span className="text-sm font-medium">Hospital Admin</span>
                                    </button>
                                </div>
                            </div>

                            {/* Input Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                <div className="space-y-1.5">
                                    <label className="font-headline text-xs font-semibold text-outline px-1">Full Name</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">badge</span>
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all text-on-surface" 
                                            placeholder="Dr. John Doe" 
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="font-headline text-xs font-semibold text-outline px-1">Organization</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">corporate_fare</span>
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all text-on-surface" 
                                            placeholder="City Hospital" 
                                            type="text"
                                            required
                                            value={organization}
                                            onChange={(e) => setOrganization(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="font-headline text-xs font-semibold text-outline px-1">Email Address</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">mail</span>
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all text-on-surface" 
                                            placeholder="john.doe@hospital.org" 
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="font-headline text-xs font-semibold text-outline px-1">Password</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">lock</span>
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all text-on-surface" 
                                            placeholder="••••••••" 
                                            type="password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="font-headline text-xs font-semibold text-outline px-1">Confirm Password</label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">enhanced_encryption</span>
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all text-on-surface" 
                                            placeholder="••••••••" 
                                            type="password"
                                            required
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button 
                                className="horizon-gradient w-full py-4 text-white rounded-full font-headline font-bold text-lg shadow-lg shadow-[#004983]/25 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50" 
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? 'Joining Service...' : 'Join the Network'}
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </form>

                        <div className="text-center mt-6">
                            <p className="text-sm text-on-surface-variant font-body">Already a member? <Link to="/login" className="text-[#004983] font-bold hover:underline ml-1">Log in here</Link></p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="w-full py-8 mt-auto bg-slate-50 border-t border-slate-200/50">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[10px] text-slate-500 font-body">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <Link to="#" className="text-slate-400 hover:text-[#004983] text-xs font-body transition-colors">Privacy Policy</Link>
                        <Link to="#" className="text-slate-400 hover:text-[#004983] text-xs font-body transition-colors">Terms of Service</Link>
                        <Link to="#" className="text-slate-400 hover:text-[#004983] text-xs font-body transition-colors">Security Compliance</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default RegisterPage;
