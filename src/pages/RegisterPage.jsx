import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hospital, Lock, Mail, User, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await register(formData.email, formData.password, { 
      name: formData.name, 
      role: formData.role 
    });

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[#f0f4f8] dark:bg-zinc-950 transition-colors">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative"
      >
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl relative bg-white/40 dark:bg-zinc-900/40">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-primary p-4 rounded-2xl mb-4 shadow-lg shadow-primary/20">
              <Hospital className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold">Create Account</h1>
            <p className="text-text-secondary mt-2 text-center">Join the medical management network</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2 px-1">
                <User size={16} className="text-primary"/> Full Name
              </label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="John Doe Mary"
                className="w-full p-4 rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2 px-1">
                <Mail size={16} className="text-primary"/> Email Address
              </label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="admin@hospital.com"
                className="w-full p-4 rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2 px-1">
                <Lock size={16} className="text-primary"/> Password
              </label>
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="••••••••"
                className="w-full p-4 rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2 px-1">
                Role Assignment
              </label>
              <select 
                value={formData.role} 
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full p-4 rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 focus:ring-2 focus:ring-primary outline-none transition-all appearance-none"
              >
                <option value="user">Regular User</option>
                <option value="hospital_admin">Hospital Administrator</option>
              </select>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-50 text-red-600 flex items-center gap-3 text-sm font-medium"
              >
                <AlertCircle size={18} /> {error}
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary w-full py-4 rounded-2xl text-lg flex items-center justify-center gap-2 disabled:opacity-70 mt-4"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <>Create Account <ArrowRight size={20} /></>}
            </button>
          </form>

          <p className="text-center mt-8 text-text-secondary text-sm">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
