import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
            {/* Background Aesthetic Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
            <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-tertiary/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>

            {/* Error Graphic */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="relative mb-12"
            >
                <div className="w-48 h-48 bg-surface-container rounded-[3rem] flex items-center justify-center shadow-2xl relative z-10">
                    <span className="material-symbols-outlined text-[100px] text-primary/20 select-none" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                    <span className="absolute inset-0 flex items-center justify-center font-manrope font-black text-6xl text-primary tracking-tighter mix-blend-multiply opacity-80">404</span>
                </div>
                {/* Decorative orbiting icons */}
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[-40px] border-2 border-dashed border-primary/10 rounded-full -z-10"
                ></motion.div>
                <div className="absolute top-[-10px] right-[-10px] w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-error animate-bounce">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                </div>
            </motion.div>

            {/* Text Content */}
            <div className="max-w-xl space-y-6 relative z-10">
                <h1 className="font-manrope font-black text-5xl text-primary tracking-tighter leading-tight">Patient Record Not Located</h1>
                <p className="text-on-surface-variant font-medium text-lg leading-relaxed opacity-70">
                    The clinical resource or terminal you are attempting to access does not exist or has been moved within the institutional hierarchy. 
                    <span className="block mt-4 italic font-bold text-primary/60 uppercase text-xs tracking-widest">Error Trace: ST-HORIZON-404</span>
                </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mt-16 relative z-10">
                <button 
                    onClick={() => navigate(-1)}
                    className="px-10 py-4 bg-white dark:bg-slate-800 text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm border border-primary/10 hover:translate-y-[-2px] active:scale-95 transition-all"
                >
                    Return to Previous Ward
                </button>
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="px-12 py-4 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                    <span className="material-symbols-outlined text-lg">dashboard</span>
                    Command Center
                </button>
            </div>

            {/* Institutional Link */}
            <div className="mt-20 opacity-30 select-none">
                <div className="flex items-center gap-3 justify-center text-primary">
                    <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_hospital</span>
                    </div>
                    <span className="font-manrope font-black text-sm tracking-tight">Clinical Horizon</span>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
