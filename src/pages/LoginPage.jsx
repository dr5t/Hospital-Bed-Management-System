import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { AlertCircle, Lock, Mail, Users, CircleDot, Activity } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Failed to authenticate credential access. Please check your staff ID.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-[#f8f9fa] text-[#191c1d] selection:bg-[#004983]/20">
            {/* Atmospheric Background Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#004983]/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-[#004e61]/5 rounded-full blur-[100px]"></div>
            </div>

            <main className="relative z-10 w-full max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Brand Narrative (Left Column) */}
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hidden lg:flex flex-col space-y-8 pr-12"
                >
                    <div className="space-y-4">
                        <span className="inline-flex items-center px-4 py-1 rounded-full bg-[#004983]/10 text-[#004983] font-['Manrope'] font-bold text-xs tracking-wider uppercase">
                            Institutional Access
                        </span>
                        <h1 className="font-['Manrope'] font-extrabold text-5xl text-[#004983] leading-[1.1] tracking-tight">
                            Optimizing Patient <br/>
                            <span className="text-[#004e61]">Throughput Horizon.</span>
                        </h1>
                        <p className="text-[#424752] text-lg max-w-md leading-relaxed">
                            Access the Clinical Horizon centralized command center for real-time ward overview and patient flow logistics.
                        </p>
                    </div>

                    {/* Dynamic Stats/Feature Pills */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/50 backdrop-blur-md p-5 rounded-2xl border border-white shadow-sm">
                            <CircleDot className="text-[#004983] mb-2 w-6 h-6" />
                            <h3 className="font-['Manrope'] font-bold text-[#191c1d]">Bed Allocation</h3>
                            <p className="text-xs text-[#424752]">Real-time occupancy tracking across all wards.</p>
                        </div>
                        <div className="bg-white/50 backdrop-blur-md p-5 rounded-2xl border border-white shadow-sm">
                            <Activity className="text-[#004e61] mb-2 w-6 h-6" />
                            <h3 className="font-['Manrope'] font-bold text-[#191c1d]">Predictive Analytics</h3>
                            <p className="text-xs text-[#424752]">Flow forecasting based on discharge patterns.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Glassmorphic Login Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center"
                >
                    <div className="bg-white/75 backdrop-blur-[24px] w-full max-w-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-[#004983]/10 border border-white/40">
                        {/* Logo Anchor */}
                        <div className="flex flex-col items-center mb-10">
                            <div className="w-16 h-16 bg-[#004983] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#004983]/20">
                                <Activity className="text-white w-8 h-8" />
                            </div>
                            <h2 className="font-['Manrope'] font-extrabold text-2xl tracking-tighter text-[#004983]">Clinical Horizon</h2>
                            <p className="text-[#424752] text-sm font-medium uppercase tracking-widest text-[10px] mt-1">Bed Management Systems</p>
                        </div>

                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 text-sm"
                            >
                                <AlertCircle size={18} />
                                {error}
                            </motion.div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-['Manrope'] font-bold uppercase tracking-widest text-[#424752] mb-2 ml-1" htmlFor="email">Identity Access</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                    <input 
                                        className="w-full pl-12 pr-4 py-4 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all placeholder:text-[#727783] text-[#191c1d]" 
                                        id="email" 
                                        placeholder="Employee ID or Email" 
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2 px-1">
                                    <label className="block text-xs font-['Manrope'] font-bold uppercase tracking-widest text-[#424752]" htmlFor="password">Secure Credential</label>
                                    <button type="button" className="text-[11px] font-bold text-[#004983] hover:underline">Forgot? Access Support</button>
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783] group-focus-within:text-[#004983] transition-colors w-5 h-5" />
                                    <input 
                                        className="w-full pl-12 pr-4 py-4 bg-[#edeeef]/50 border-none rounded-xl focus:ring-2 focus:ring-[#004983]/20 focus:bg-white transition-all placeholder:text-[#727783] text-[#191c1d]" 
                                        id="password" 
                                        placeholder="••••••••" 
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Role Awareness Notification */}
                            <div className="bg-[#004e61]/5 p-4 rounded-xl flex items-start gap-3 border border-[#004e61]/10">
                                <AlertCircle className="text-[#004e61] w-5 h-5 mt-0.5" />
                                <p className="text-[11px] text-[#424752] leading-relaxed">
                                    System will automatically redirect to your assigned <strong>Ward Control</strong> dashboard based on your credentials.
                                </p>
                            </div>

                            <button 
                                type="submit"
                                disabled={loading}
                                className="btn-premium w-full !py-4 rounded-xl text-white font-['Manrope'] font-bold text-sm tracking-wide shadow-xl shadow-[#004983]/20 disabled:opacity-50"
                            >
                                {loading ? 'Authenticating...' : 'Authenticate Securely'}
                            </button>
                        </form>

                        {/* Footer Links */}
                        <div className="mt-10 pt-8 border-t border-[#727783]/10 text-center">
                            <p className="text-sm text-[#424752]">
                                New medical staff member? 
                                <Link to="/register" className="text-[#004983] font-bold hover:underline ml-1">Request Account Access</Link>
                            </p>
                        </div>
                    </div>
                    
                    {/* Compliance Footer */}
                    <footer className="mt-8 text-center px-4">
                        <div className="flex flex-wrap justify-center gap-4 mb-3">
                            <button className="text-[10px] font-semibold text-[#727783] uppercase tracking-tighter hover:text-[#004983]">Privacy Policy</button>
                            <span className="text-[#727783]/30 text-[10px]">•</span>
                            <button className="text-[10px] font-semibold text-[#727783] uppercase tracking-tighter hover:text-[#004983]">Terms of Service</button>
                            <span className="text-[#727783]/30 text-[10px]">•</span>
                            <button className="text-[10px] font-semibold text-[#727783] uppercase tracking-tighter hover:text-[#004983]">Security Compliance</button>
                        </div>
                        <p className="text-[10px] text-[#727783] font-medium">© 2024 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
                    </footer>
                </motion.div>
            </main>
        </div>
    );
};

export default LoginPage;
