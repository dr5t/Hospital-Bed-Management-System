import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hospital, Lock, Mail, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(email, password);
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
          <div className="flex flex-col items-center mb-10">
            <div className="bg-primary p-4 rounded-2xl mb-4 shadow-lg shadow-primary/20">
              <Hospital className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold">Welcome Back</h1>
            <p className="text-text-secondary mt-2">Manage medical resources with ease</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2 px-1">
                <Mail size={16} className="text-primary"/> Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-4 rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-gray-200 dark:border-zinc-700 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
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
              className="btn-primary w-full py-4 rounded-2xl text-lg flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight size={20} /></>}
            </button>
          </form>

          <p className="text-center mt-8 text-text-secondary text-sm">
            Don't have an account? <Link to="#" className="text-primary font-bold hover:underline">Register Hospital</Link>
          </p>
        </div>
        
        {/* Mock Credentials Help */}
        <div className="mt-8 p-6 glass rounded-2xl text-sm space-y-2">
          <p className="font-bold opacity-70">Testing accounts:</p>
          <div className="grid grid-cols-2 gap-2 opacity-60">
            <p>Admin: admin@hospital.com</p>
            <p>User: user@test.com</p>
            <p>Super: super@admin.com</p>
            <p>Pass: password</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
