import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const ResourceHub = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [microProgress, setMicroProgress] = useState(85);
    const [microStatus, setMicroStatus] = useState('85% COMPLETE');
    const [isValidating, setIsValidating] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);
    const handleValidation = () => {
        setIsValidating(true);
        setMicroStatus('ANALYZING...');
        
        let current = microProgress;
        const interval = setInterval(() => {
            current += Math.floor(Math.random() * 5) + 1;
            if (current >= 100) {
                current = 100;
                setMicroProgress(100);
                setMicroStatus('VALIDATION COMPLETE');
                setIsValidating(false);
                clearInterval(interval);
            } else {
                setMicroProgress(current);
                setMicroStatus(`${current}% COMPLETE`);
            }
        }, 150);
    };
    return (
        <div className="bg-surface text-on-surface min-h-screen font-body">

            <nav className="fixed top-0 w-full z-50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-16">
                <div className="flex items-center gap-8">
                    <Link to="/" className="text-xl font-bold text-primary dark:text-blue-100 tracking-tighter font-headline">Clinical Horizon</Link>
                    <div className="hidden md:flex items-center gap-6 font-manrope font-semibold tracking-tight">
                        <Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Dashboard</Link>
                        <Link to="/hospital-network" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Hospital Network</Link>
                        <Link to="/resources" className="text-primary dark:text-blue-300 border-b-2 border-primary dark:border-blue-300 pb-1">Resources</Link>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
                        <input className="pl-10 pr-4 py-2 bg-surface-container-high border-none rounded-full text-[10px] font-black uppercase tracking-widest w-64 focus:ring-2 focus:ring-primary shadow-sm hover:bg-white transition-colors" placeholder="Search clinical docs..." type="text" />
                    </div>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors">
                        <span className="material-symbols-outlined">settings</span>
                    </motion.button>
                    <div className="w-8 h-8 rounded-full overflow-hidden ml-2 ring-2 ring-primary/20">
                        <img alt="Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK7lAkXO2n6X3CYhj2gmw8G6SEpSAX3VkdDqy9IGrhn9HoPyGCEl-vSVsavKDkeyZfzR3LuldZrIID4WL_08UcmNLjWfqcpnR2YqvC5Q_ARn3_GjnsXZlxtDTVDbKPTAYO9IxKEK2UHdGckf8pBbG6co0-AB_Hv9MR74pwLxzEq3X59iuX3j0XB_KeGmvxehVJIw5ikupbNfYooO0BL73n32N94pBZRPUxTYSsXv0ZFhRD6dv55P9bAjKAI4kKrigNmuZFf2C7w9rA" />
                    </div>
                </div>
            </nav>

            <main className="max-w-[1440px] mx-auto pt-28 px-8 pb-20 text-left">

                <header className="mb-16">
                    <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-5xl font-black font-headline text-primary mb-6 tracking-tighter uppercase">Resource Hub</motion.h1>
                    <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-on-surface-variant max-w-2xl text-lg leading-relaxed font-medium">
                        Access the centralized directory for facility assets, clinical protocols, and professional development training modules.
                    </motion.p>
                </header>

                <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-3 mb-16 flex items-center gap-4 shadow-2xl shadow-primary/5 border border-white/60 focus-within:ring-4 focus-within:ring-primary/20 transition-all">
                    <div className="flex-1 flex items-center px-6 gap-4 border-r border-outline-variant/20">
                        <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
                        <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface text-lg font-headline font-bold placeholder:text-outline/40" placeholder="Search protocols, manuals, or training..." type="text" />
                    </div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Link to="/logs" className="btn-neon-flow bg-primary text-white px-10 py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-3">
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            <span>Advanced Analytics</span>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} className="h-64" />)
                    ) : (
                        [
                            { title: 'Protocols', icon: 'clinical_notes', count: 142, sub: 'Validated clinical procedures, ER workflows, and medication guidelines.', color: 'primary' },
                            { title: 'Equipment Manuals', icon: 'biotech', count: 85, sub: 'User guides for ventilators, MRI systems, and ward diagnostic tools.', color: 'tertiary' },
                            { title: 'Staff Training', icon: 'school', count: 12, sub: 'CME modules, onboarding videos, and certification tracker tools.', color: 'secondary' },
                        ].map((cat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ duration: 0.3, delay: i * 0.1 }}
                                className="group relative overflow-hidden bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/5 transition-all border border-white/60 cursor-pointer"
                            >
                                <div className={`absolute top-0 right-0 w-40 h-40 bg-${cat.color}/5 rounded-full -mr-20 -mt-20 transition-transform duration-500 group-hover:scale-[2]`}></div>
                                <span className={`material-symbols-outlined text-5xl text-${cat.color} mb-8 block font-black group-hover:rotate-12 transition-transform duration-500`} style={{ fontVariationSettings: "'FILL' 1" }}>{cat.icon}</span>
                                <h3 className="text-2xl font-black font-headline mb-4 tracking-tight uppercase">{cat.title}</h3>
                                <p className="text-on-surface-variant mb-8 text-xs font-bold uppercase tracking-widest opacity-60 leading-loose">{cat.sub}</p>
                                <div className={`flex items-center gap-2 text-${cat.color} font-black text-[10px] uppercase tracking-[0.2em]`}>
                                    <span>Browse {cat.count} {cat.title === 'Staff Training' ? 'Courses' : 'Documents'}</span>
                                    <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>

                <section className="space-y-10">
                    <div className="flex justify-between items-end px-2">
                        <div>
                            <h2 className="text-3xl font-black font-headline text-on-surface uppercase tracking-tight">Recent Compliance Updates</h2>
                            <p className="text-on-surface-variant font-bold text-xs uppercase tracking-widest opacity-40 mt-1">Critical documents updated within the last 48 hours</p>
                        </div>
                        <button className="text-primary font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:underline">
                            Audit Trail <span className="material-symbols-outlined text-sm">history</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[550px]">

                        <div className="lg:col-span-7 bg-white rounded-[3.5rem] overflow-hidden flex flex-col relative group border border-white/60 shadow-2xl shadow-blue-900/5">
                            {isLoading ? (
                                <SkeletonLoader className="h-full w-full !rounded-[3.5rem]" />
                            ) : (
                                <>
                                <div className="h-1/2 w-full overflow-hidden relative">
                                    <img
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        alt="Medical Workspace"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKxJxJz5RaEnlHvrVJB6Ja8yFU1XCXcVlq3XV7eIVeao0efLlKurMS-DXJ28B4NfSTwgc8EZMs64nitoI1OP-PoK0IqoXQWXiom2tWmeILxFgSH0I1q_L69CK7J1EvXE_5-4gDfJavu0l7KgZsmE6yF7AvkSop7_XhVE5X9lsDyya1XLQ15b7DxuufqDiGr-xE-WnhqiF_6UMQVhjZ59uOchkJGgI6zkO09pRKZ6uSrGaidF8dotBqgBQir4FTtGj71d2MswB0zKG4"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                                </div>
                                <div className="p-10 flex-1 flex flex-col justify-between relative z-10">
                                    <div>
                                        <div className="flex gap-3 mb-6">
                                            <span className="bg-error-container text-error text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter border border-error/10">Urgent Update</span>
                                            <span className="bg-primary/10 text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter">ICU Protocol</span>
                                        </div>
                                        <h4 className="text-3xl font-black font-headline mb-4 tracking-tight leading-tight uppercase">Cardiac Life Support (ACLS) - 2026 Revision</h4>
                                        <p className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest leading-loose opacity-60 line-clamp-2">New guidelines regarding drug administration sequences during resuscitation efforts. Mandatory review for all Ward A nursing staff.</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-8">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-10 h-10 rounded-full border-[3px] border-white overflow-hidden shadow-sm hover:-translate-y-1 transition-transform cursor-pointer">
                                                    <img
                                                        src={`https://lh3.googleusercontent.com/aida-public/AB6AXuAf_i1G2ZeVpH6iungudv78DdeP3SZ49MYcgwNEaRW-eHZTsjRK2N3BCar9fXDOg7pu4WgfS4KApMlvItyhOWWGNBKYHcXDxfJlJA_wGcLNwKH6eI1lOUl7p4F3RIQMXQwvgyNlTPpkRSPRn5F6bpFDcrwFnPvuunZZUGhmmakd4tmCahL7xyJmheQemtrqeoHqtz29vWgZQho1phKHIgPQk5lAbRWqLcRHjrfqaTBxbcl1l6P8ur9mQ01jEJuB5bkL9Gc-1mpgafd_`}
                                                        alt="Author"
                                                    />
                                                </div>
                                            ))}
                                            <div className="w-10 h-10 rounded-full border-[3px] border-white bg-surface-container-high flex items-center justify-center text-[10px] font-black text-primary shadow-sm hover:-translate-y-1 transition-transform cursor-pointer">+4</div>
                                        </div>
                                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => alert("Loading ACLS Review Matrix...")} className="btn-neon-flow bg-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
                                            Review Matrix <span className="material-symbols-outlined text-sm">open_in_new</span>
                                        </motion.button>
                                    </div>
                                </div>
                                </>
                            )}
                        </div>

                        <div className="lg:col-span-5 flex flex-col gap-8">
                            <motion.div whileHover={{ scale: 1.02 }} className="flex-1 bg-white rounded-[3rem] p-10 flex flex-col justify-between border border-white/60 shadow-xl shadow-blue-900/5 group">
                                {isLoading ? (
                                    <SkeletonLoader className="h-full w-full" />
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-2">Equipment Manual</p>
                                                <h5 className="text-xl font-black font-headline uppercase tracking-tight group-hover:text-primary transition-colors">Microscope</h5>
                                            </div>
                                            <div className="w-14 h-14 bg-secondary-container rounded-[1.5rem] flex items-center justify-center text-on-secondary-container shadow-sm group-hover:rotate-12 transition-transform">
                                                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>biotech</span>
                                            </div>
                                        </div>
                                        <div className="mt-8">
                                            <div className="flex justify-between text-[10px] font-black text-on-surface-variant tracking-widest mb-3 uppercase">
                                                <span className="opacity-40 tracking-[0.3em]">Reading Horizon</span>
                                                <span className={microStatus === 'VALIDATION COMPLETE' ? 'text-tertiary' : 'text-primary'}>{microStatus}</span>
                                            </div>
                                            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden shadow-inner p-0.5">
                                                <motion.div
                                                    initial={{ width: '85%' }}
                                                    animate={{ width: `${microProgress}%` }}
                                                    className={`${microStatus === 'VALIDATION COMPLETE' ? 'bg-tertiary' : 'bg-primary'} h-full rounded-full shadow-sm transition-all duration-300`}
                                                />
                                            </div>
                                        </div>
                                        <motion.button 
                                            whileHover={{ scale: 1.02 }} 
                                            whileTap={{ scale: 0.98 }} 
                                            onClick={handleValidation}
                                            disabled={isValidating || microProgress === 100}
                                            className={`btn-neon-flow w-full mt-6 py-4 font-black text-[10px] uppercase tracking-widest border-2 rounded-2xl bg-surface-container-low transition-colors ${microProgress === 100 ? 'border-tertiary/20 text-tertiary' : 'border-primary/10 text-primary hover:border-primary/30'}`}
                                        >
                                            {microProgress === 100 ? 'Review Final Report' : (isValidating ? 'Validating...' : 'Resume Validation')}
                                        </motion.button>
                                    </>
                                )}
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.02 }} className="flex-1 horizon-gradient text-white rounded-[3rem] p-10 flex flex-col justify-between relative overflow-hidden group shadow-2xl shadow-primary/20">
                                {isLoading ? (
                                    <SkeletonLoader className="h-full w-full" />
                                ) : (
                                    <>
                                        <div className="absolute right-[-10%] bottom-[-10%] opacity-10 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-700">
                                            <span className="material-symbols-outlined text-[180px]">verified_user</span>
                                        </div>
                                        <div className="relative z-10">
                                            <h5 className="text-2xl font-black font-headline mb-3 tracking-tight uppercase leading-none">Compliance Check</h5>
                                            <p className="text-white/70 text-xs font-bold uppercase tracking-widest leading-loose">Your quarterly safety certifications expire in 12 days.</p>
                                        </div>
                                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-neon-flow bg-white text-primary w-fit px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl relative z-10 min-w-40 h-10 flex items-center justify-center cursor-pointer">Start Renewal</motion.button>
                                    </>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="mt-24">
                    <div className="flex items-end justify-between px-2 mb-10">
                        <div>
                            <h2 className="text-2xl font-black font-headline text-on-surface uppercase tracking-tight">Featured Documentation</h2>
                            <p className="text-on-surface-variant font-bold text-xs uppercase tracking-widest opacity-40 mt-1">Direct access to critical manuals and clinical SOPs</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Ventilator V4-Elite User Manual', type: 'Manual', size: '12.4 MB', updated: '2h ago' },
                            { title: 'Infection Control Protocol v9.2', type: 'Protocol', size: '4.8 MB', updated: '1d ago' },
                            { title: 'MRI Calibration Workflow 2026', type: 'Manual', size: '22.1 MB', updated: '5h ago' },
                            { title: 'Pediatric Emergency Dosage Chart', type: 'Clinical', size: '1.2 MB', updated: 'Recently' },
                        ].map((doc, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ x: 10 }}
                                className="bg-white rounded-3xl p-6 flex items-center gap-6 border border-white/60 shadow-lg shadow-blue-900/5 group cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                    <span className="material-symbols-outlined text-3xl">description</span>
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h6 className="font-bold text-on-surface group-hover:text-primary transition-colors">{doc.title}</h6>
                                        <span className="bg-surface-container-highest text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest opacity-60">{doc.type}</span>
                                    </div>
                                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-40">Size: {doc.size} • Updated {doc.updated}</p>
                                </div>
                                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">download</span>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="mt-24">
                    <h2 className="text-2xl font-black font-headline text-on-surface mb-10 uppercase tracking-tight px-2">Asset Directories</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {isLoading ? (
                            Array.from({ length: 6 }).map((_, i) => <SkeletonLoader key={i} className="h-32 !rounded-[2rem]" />)
                        ) : (
                            [
                                { label: 'Formulary', icon: 'pill' },
                                { label: 'Directory', icon: 'contact_phone' },
                                { label: 'Facilities', icon: 'apartment' },
                                { label: 'Ethics', icon: 'policy' },
                                { label: 'HR Forms', icon: 'folder_shared' },
                                { label: 'Infection', icon: 'bug_report' },
                            ].map((link, i) => (
                                <motion.button whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }} key={i} onClick={() => alert(`Opening ${link.label} Directory...`)} className="flex flex-col items-center justify-center p-8 bg-white rounded-[2rem] hover:bg-surface-container-high transition-all border border-white/60 shadow-lg shadow-blue-900/5 group cursor-pointer">
                                    <span className={`material-symbols-outlined text-4xl mb-4 text-primary transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12`} style={{ fontVariationSettings: "'FILL' 1" }}>{link.icon}</span>
                                    <span className="text-[10px] font-black font-headline uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">{link.label}</span>
                                </motion.button>
                            ))
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ResourceHub;
