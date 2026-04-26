import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

const HospitalNetwork = () => {
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="bg-surface text-on-surface min-h-screen font-body">

            <nav className="fixed top-0 w-full z-50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-16">
                <div className="flex items-center gap-8">
                    <Link to="/" className="text-xl font-bold text-primary dark:text-blue-100 tracking-tighter font-headline">Clinical Horizon</Link>
                    <div className="hidden md:flex items-center gap-6 font-manrope font-semibold tracking-tight">
                        <Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Dashboard</Link>
                        <Link to="/hospital-network" className="text-primary dark:text-blue-300 border-b-2 border-primary dark:border-blue-300 pb-1">Hospital Network</Link>
                        <Link to="/resources" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Resources</Link>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <motion.button 
                        onClick={() => navigate('/notifications')}
                        whileHover={{ scale: 1.1 }} 
                        whileTap={{ scale: 0.9 }} 
                        className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors"
                    >
                        <span className="material-symbols-outlined">notifications</span>
                    </motion.button>
                    <motion.button 
                        onClick={() => navigate('/settings')}
                        whileHover={{ scale: 1.1 }} 
                        whileTap={{ scale: 0.9 }} 
                        className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors"
                    >
                        <span className="material-symbols-outlined">settings</span>
                    </motion.button>
                    <div onClick={() => navigate('/settings')} className="w-8 h-8 rounded-full overflow-hidden ml-2 ring-2 ring-primary/20 cursor-pointer hover:ring-primary transition-all">
                        <img alt="Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK7lAkXO2n6X3CYhj2gmw8G6SEpSAX3VkdDqy9IGrhn9HoPyGCEl-vSVsavKDkeyZfzR3LuldZrIID4WL_08UcmNLjWfqcpnR2YqvC5Q_ARn3_GjnsXZlxtDTVDbKPTAYO9IxKEK2UHdGckf8pBbG6co0-AB_Hv9MR74pwLxzEq3X59iuX3j0XB_KeGmvxehVJIw5ikupbNfYooO0BL73n32N94pBZRPUxTYSsXv0ZFhRD6dv55P9bAjKAI4kKrigNmuZFf2C7w9rA"/>
                    </div>
                </div>
            </nav>

            <div className="pt-20 px-8 pb-12 max-w-[1440px] mx-auto text-left">

                <header className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                            <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary mb-2">Hospital Network</h1>
                            <p className="text-on-surface-variant max-w-xl">Real-time capacity tracking and facility analytics across the Clinical Horizon ecosystem.</p>
                        </motion.div>
                        <div className="flex gap-3">
                            <div className="bg-surface-container-low px-6 py-3 rounded-xl flex flex-col hover:bg-surface-container-high transition-colors cursor-default">
                                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Network Capacity</span>
                                <span className="text-2xl font-black font-headline text-on-surface">84.2%</span>
                            </div>
                            <div className="bg-surface-container-low px-6 py-3 rounded-xl flex flex-col hover:bg-surface-container-high transition-colors cursor-default">
                                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Active Facilities</span>
                                <span className="text-2xl font-black font-headline text-on-surface">12</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    <div className="lg:col-span-8 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden relative shadow-xl shadow-blue-900/5 h-[450px] border border-white/60">
                        <div className="absolute top-8 left-8 z-10">
                            <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-white/40">
                                <h3 className="font-headline font-black text-lg mb-1">Regional Distribution</h3>
                                <div className="flex items-center gap-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> High Density
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-tertiary"></span> Emerging Ward
                                    </div>
                                </div>
                            </div>
                        </div>
                        {isLoading ? (
                           <SkeletonLoader className="h-full w-full !rounded-[2.5rem]" />
                        ) : (
                           <div className="w-full h-full bg-slate-100 flex items-center justify-center relative">
                               <img
                                   className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply"
                                   alt="Network Map"
                                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxrh0Q2Br7F7tCd1INnPzpX8bmvb--j-uboD9tauq_T3YbgnmK-wjQ9usbNt7Qtk8zr4IGbkg1USmPidO_xTN_h_JTMwQvPOpEhm1qc0mv0KEPyFr_wPyqrkLA1gTr5Oq-sEUOd7uaErJwJPwfDEFlFlKMwPDWLnICWTfQs4LnrpXgDbYhg5l9H2l8NT0CzsVhisXqltESPNDXJrsBtT-LjIdX2ul0b-eyB9oJplY4fedh2huLb7Yge8Yem_EkpD_f79s6cJMuuLPM"
                               />
                               <div className="absolute inset-0 flex items-center justify-center">
                                   <div className="relative flex items-center justify-center h-full w-full">
                                       <motion.div
                                           initial={{ scale: 0, opacity: 0.8 }}
                                           animate={{ scale: 4, opacity: 0 }}
                                           transition={{ repeat: Infinity, duration: 4, ease: "easeOut" }}
                                           className="absolute h-16 w-16 bg-primary rounded-full"
                                       ></motion.div>
                                       <motion.div
                                           initial={{ scale: 0, opacity: 0.8 }}
                                           animate={{ scale: 4, opacity: 0 }}
                                           transition={{ repeat: Infinity, duration: 4, delay: 1, ease: "easeOut" }}
                                           className="absolute h-16 w-16 bg-tertiary rounded-full"
                                       ></motion.div>
                                       <div className="h-6 w-6 bg-primary rounded-full border-[4px] border-white shadow-2xl relative z-10"></div>
                                   </div>
                               </div>
                           </div>
                        )}
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-8">
                        <motion.div whileHover={{ scale: 1.02 }} className="bg-primary p-10 rounded-[2.5rem] text-white flex-grow relative overflow-hidden group shadow-2xl shadow-primary/20 cursor-default">
                            <div className="absolute -right-16 -bottom-16 opacity-10 group-hover:scale-110 transition-transform duration-700">
                                <span className="material-symbols-outlined text-[240px]">sync_alt</span>
                            </div>
                            <div className="relative z-10 h-full flex flex-col">
                                <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/60 mb-4">Inter-Facility Flows</span>
                                <h2 className="text-4xl font-headline font-black mb-8 leading-tight">Transfer <br/>Pulse</h2>
                                <div className="mt-auto space-y-6">
                                    <div className="flex justify-between items-center px-1">
                                        <span className="text-xs font-bold opacity-80 uppercase tracking-widest">Active Transfers</span>
                                        <span className="text-3xl font-black font-headline">24</span>
                                    </div>
                                    <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden shadow-inner font-black">
                                        <motion.div
                                            initial={{ width: '0%' }}
                                            animate={{ width: '65%' }}
                                            transition={{ duration: 1.5, delay: 0.5 }}
                                            className="bg-white h-full relative"
                                        >
                                            <div className="absolute inset-0 bg-white/20 blur shadow-sm"></div>
                                        </motion.div>
                                    </div>
                                    <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-relaxed">12% increase in trauma redirections since last shift (08:00).</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-12">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 mt-4">
                            <h2 className="text-2xl font-black font-headline text-on-surface uppercase tracking-tight">Facility Directory</h2>
                            <div className="flex items-center gap-4 flex-wrap">
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
                                    <input className="bg-surface-container-high border-none rounded-full pl-12 pr-6 py-4 text-xs font-black uppercase tracking-widest focus:ring-2 focus:ring-primary/20 w-80 shadow-sm transition-all hover:bg-white" placeholder="Search facilities..." type="text"/>
                                </div>
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-neon-flow bg-surface-container-low hover:bg-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-3 border border-outline-variant/10 shadow-sm transition-all duration-300">
                                    <span className="material-symbols-outlined text-sm">filter_list</span>
                                    Filter Network
                                </motion.button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => <SkeletonLoader key={i} className="h-64" />)
                            ) : (
                                <>
                                    {[
                                        { name: 'Doon Medical College Hospital', type: 'Primary Level 1 Trauma', load: 94, beds: '128 / 136', dist: '1.2 km • City Center', tags: ['Cardiology', 'Neurology'], color: 'error' },
                                        { name: "Uttaranchal University", type: 'Multi-Specialty', load: 62, beds: '54 / 88', dist: '4.5 km • Clement Town', tags: ['Pediatrics', 'Surgery'], color: 'tertiary', border: true },
                                        { name: 'Synergy Institute of Medical Sciences', type: 'General Community', load: 81, beds: '97 / 120', dist: '7.8 km • Canal Road', tags: ['Orthopedics', 'Rehab'], color: 'primary' },
                                        { name: 'Max Super Speciality Hospital', type: 'Advanced Care', load: 45, beds: '18 / 40', dist: '10.2 km • Malsi', tags: ['Oncology', 'Neurology'], color: 'primary' },
                                    ].map((hospital, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            whileHover={{ y: -10, scale: 1.02 }}
                                            transition={{ delay: i * 0.1, duration: 0.3 }}
                                            onClick={() => navigate('/hospital-overview')}
                                            className={`bg-white rounded-[2.5rem] p-10 group shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all border border-white/60 relative overflow-hidden cursor-pointer ${hospital.border ? 'border-l-[12px] border-l-tertiary' : ''}`}
                                        >
                                            <div className="flex justify-between items-start mb-10">
                                                <div>
                                                    <span className="text-[10px] font-black text-on-surface-variant/40 tracking-[0.2em] mb-1 block uppercase">{hospital.type}</span>
                                                    <h3 className="text-xl font-black font-headline group-hover:text-primary transition-colors leading-tight">{hospital.name}</h3>
                                                </div>
                                                <div className={`bg-${hospital.color}-container text-${hospital.color} text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter border border-${hospital.color}/10`}>
                                                    {hospital.load > 90 ? 'REACHING CAPACITY' : hospital.load > 80 ? 'HIGH LOAD' : 'OPTIMAL LOAD'}
                                                </div>
                                            </div>
                                            <div className="flex items-end justify-between mb-10">
                                                <div className="flex flex-col">
                                                    <span className="text-5xl font-black font-headline tracking-tighter text-on-surface leading-none group-hover:scale-110 origin-left transition-transform duration-300">{hospital.load}%</span>
                                                    <span className="text-[10px] font-black text-on-surface-variant/40 mt-3 uppercase tracking-widest">Census Utilization</span>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">Ward Inventory</p>
                                                    <p className="text-lg font-black font-headline text-on-surface">{hospital.beds} Beds</p>
                                                </div>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="flex flex-wrap gap-2">
                                                    {hospital.tags.map((tag, j) => (
                                                        <span key={j} className="text-[10px] font-black px-4 py-2 bg-surface-container-high rounded-full uppercase tracking-widest text-primary/70">{tag}</span>
                                                    ))}
                                                </div>
                                                <div className="flex items-center gap-3 text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">
                                                    <span className="material-symbols-outlined text-lg">location_on</span>
                                                    {hospital.dist}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    <motion.div whileHover={{ y: -10, scale: 1.02 }}>
                                       <Link to="/admin" className="bg-primary/5 rounded-[2.5rem] border-4 border-dashed border-primary/20 p-10 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-primary/10 hover:shadow-2xl hover:shadow-primary/20 h-full transition-all duration-500">
                                           <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-125 transition-transform group-hover:rotate-12 group-hover:bg-primary group-hover:text-white">
                                               <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>add_business</span>
                                           </div>
                                           <h3 className="font-black font-headline text-xl text-primary mb-3 uppercase tracking-tight">Onboard Facility</h3>
                                           <p className="text-[10px] font-bold text-on-surface-variant/60 px-6 uppercase tracking-widest leading-loose">Add specialized clinics or private hospitals to the Clinical Horizon monitoring grid.</p>
                                       </Link>
                                    </motion.div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <motion.button 
                onClick={() => navigate('/transfer')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="btn-neon-flow fixed bottom-10 right-10 horizon-gradient text-white px-8 py-5 rounded-[2rem] shadow-2xl flex items-center gap-4 z-50"
            >
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>emergency_share</span>
                <span className="font-black text-xs uppercase tracking-[0.2em]">Initiate Redirection</span>
            </motion.button>
        </div>
    );
};

export default HospitalNetwork;
