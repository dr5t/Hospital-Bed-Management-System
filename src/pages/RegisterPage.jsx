import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { AlertCircle, User, Shield, BadgeCheck, Mail, Lock, Building2, ArrowRight, LayoutGrid } from 'lucide-react';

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
            setError('Failed to create an account. ' + err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative flex flex-col bg-[#f8f9fa] text-[#191c1d]">
            <main className="flex-grow flex items-center justify-center relative py-12 px-4 overflow-hidden">
                {/* Atmospheric Background Elements */}
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#004983]/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#004e61]/10 rounded-full blur-[120px]"></div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-5xl grid md:grid-cols-12 gap-0 shadow-2xl shadow-[#004983]/10 rounded-[3rem] overflow-hidden relative z-10 border border-white"
                >
                    {/* Branding/Visual Sidebar */}
                    <div className="md:col-span-5 bg-[#004983] p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <img 
                                alt="hospital interior" 
                                className="w-full h-full object-cover" 
                                src="/images/stitch/hero_hallway.jpg" 
                            />
                        </div>
                        <div className="relative z-10">
                            <Link to="/" className="flex items-center gap-2 mb-10 group">
                                <LayoutGrid className="w-8 h-8 group-hover:rotate-90 transition-transform duration-500" />
                                <h1 className="font-['Manrope'] font-extrabold text-2xl tracking-tight">Clinical Horizon</h1>
                            </Link>
                            <h2 className="font-['Manrope'] text-4xl font-bold leading-tight mb-6">The future of bed management.</h2>
                            <p className="text-[#c5dbff] text-lg leading-relaxed font-light">Join an ecosystem designed for serenity, precision, and patient-first care.</p>
                        </div>
                        
                        <div className="relative z-10 space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="bg-white/10 p-2 rounded-xl group-hover:bg-white/20 transition-colors">
                                    <BadgeCheck className="text-[#c5dbff]" />
                                </div>
                                <div>
                                    <p className="font-semibold">Real-time Coordination</p>
                                    <p className="text-sm opacity-70">Instant updates across wards and departments.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="bg-white/10 p-2 rounded-xl group-hover:bg-white/20 transition-colors">
                                    <Shield className="text-[#c5dbff]" />
                                </div>
                                <div>
                                    <p className="font-semibold">Enterprise Security</p>
                                    <p className="text-sm opacity-70">HIPAA compliant and high-encryption storage.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Registration Form Area */}
                    <div className="md:col-span-7 bg-white/80 backdrop-blur-xl p-8 md:p-14 flex flex-col justify-center">
                        <div className="mb-10">
                            <h3 className="font-['Manrope'] text-3xl font-bold text-[#004983] mb-2">Create Account</h3>
                            <p className="text-[#424752]">Step into your new command center.</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 text-sm">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Role Selection */}
                            <div className="space-y-3">
                                <label className="font-['Manrope'] text-sm font-semibold text-[#004983] uppercase tracking-wider">Account Role</label>
                                <div className="grid grid-cols-2 p-1.5 bg-[#edeeef] rounded-full">
                                    <button
                                        type="button"
                                        onClick={() => setRole('user')}
                                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${
                                            role === 'user' ? 'bg-white shadow-sm text-[#004983]' : 'text-[#424752] hover:text-[#004983]'
                                        }`}
                                    >
                                        <User size={18} />
                                        <span className="text-sm font-medium">Regular User</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('admin')}
                                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all ${
                                            role === 'admin' ? 'bg-white shadow-sm text-[#004983]' : 'text-[#424752] hover:text-[#004983]'
                                        }`}
                                    >
                                        <Shield size={18} />
                                        <span className="text-sm font-medium">Administrator</span>
                                    </button>
                                </div>
                            </div>

                            {/* Input Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-[#727783] px-1">Full Name</label>
                                    <div className="group relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all" 
                                            placeholder="Dr. John Doe" 
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-[#727783] px-1">Organization</label>
                                    <div className="group relative">
                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all" 
                                            placeholder="City Central Hospital" 
                                            type="text"
                                            required
                                            value={organization}
                                            onChange={(e) => setOrganization(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="text-xs font-semibold text-[#727783] px-1">Email Address</label>
                                    <div className="group relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all" 
                                            placeholder="john.doe@hospital.org" 
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-[#727783] px-1">Password</label>
                                    <div className="group relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all" 
                                            placeholder="••••••••" 
                                            type="password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-[#727783] px-1">Confirm Password</label>
                                    <div className="group relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                        <input 
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all" 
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
                                type="submit"
                                disabled={loading}
                                className="btn-premium w-full !py-4 rounded-full text-white font-['Manrope'] font-bold text-lg shadow-xl shadow-[#004983]/25 disabled:opacity-50"
                            >
                                {loading ? 'Joining...' : 'Join the Network'}
                                {!loading && <ArrowRight size={20} />}
                            </button>
                        </form>

                        <div className="text-center mt-8">
                            <p className="text-sm text-[#424752]">
                                Already a member? <Link to="/login" className="text-[#004983] font-bold hover:underline">Log in here</Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </main>

            <footer className="w-full py-8 bg-[#f1f5f9] border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-[#64748b]">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <button className="text-xs text-[#64748b] hover:text-[#004983] transition-colors">Privacy Policy</button>
                        <button className="text-xs text-[#64748b] hover:text-[#004983] transition-colors">Terms of Service</button>
                        <button className="text-xs text-[#64748b] hover:text-[#004983] transition-colors">Security Compliance</button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default RegisterPage;
