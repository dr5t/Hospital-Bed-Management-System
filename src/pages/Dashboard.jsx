import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import SkeletonLoader from '../components/SkeletonLoader';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        {/* Institutional Priority Banner for Admitted Users */}
        {user?.role === 'user' && !isLoading && (
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 bg-[#004983] text-white p-8 rounded-[3rem] shadow-2xl shadow-primary/20 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/20 relative overflow-hidden group"
            >
                <div className="flex items-center gap-6 relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-[1.5rem] flex items-center justify-center backdrop-blur-md border border-white/30">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                    </div>
                    <div className="text-left">
                        <h2 className="text-2xl font-black font-headline tracking-tight">Active Clinical Enrollment</h2>
                        <p className="text-sm font-medium opacity-80 mt-1 uppercase tracking-widest">Unit GM-302 • Uttaranchal University</p>
                    </div>
                </div>
                <div className="flex gap-4 relative z-10">
                    <div className="bg-white/10 px-6 py-4 rounded-2xl backdrop-blur-md border border-white/20">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Status</p>
                        <p className="text-sm font-black mt-1">IN-PATIENT</p>
                    </div>
                    <div className="bg-white/10 px-6 py-4 rounded-2xl backdrop-blur-md border border-white/20">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Daily Rate</p>
                        <p className="text-sm font-black mt-1">₹1,500</p>
                    </div>
                </div>
                <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[120px] opacity-5 rotate-[-15deg]">emergency</span>
            </motion.div>
        )}

        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-left">
          <div>
            <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">{user?.role === 'user' ? 'Personal Health Matrix' : 'Hospital Capacity Overview'}</h1>
            <p className="text-on-surface-variant font-medium">
              {user?.role === 'user' ? 'Monitor your active admissions and institutional search history.' : 'Real-time bed availability across Clinical Horizon Central.'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant bg-surface-container px-4 py-2 rounded-full border border-outline-variant/10 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-container opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary-container"></span>
            </span>
            Live System Update: 14:05 PM
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonLoader key={i} className="h-[150px]" />)
          ) : (
            <>
              <motion.div 
                onClick={() => navigate('/bed-manage')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="bg-white p-7 rounded-[2rem] shadow-xl shadow-blue-900/5 border border-white/40 text-left cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="p-3 bg-secondary-container text-on-secondary-container rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-xl">grid_view</span>
                  </span>
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Total Capacity</span>
                </div>
                <div className="text-5xl font-black text-primary mb-1 font-headline tracking-tighter">500</div>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Active Hospital Beds</p>
              </motion.div>

              <motion.div 
                onClick={() => navigate('/patients')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="bg-white p-7 rounded-[2rem] shadow-xl shadow-blue-900/5 border border-white/40 text-left cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="p-3 bg-error-container text-on-error-container rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-xl">person</span>
                  </span>
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Occupied</span>
                </div>
                <div className="text-5xl font-black text-error mb-1 font-headline tracking-tighter">412</div>
                <div className="flex items-center gap-1.5 text-xs font-black text-error uppercase tracking-wider">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  <span>82.4% Census</span>
                </div>
              </motion.div>

              <motion.div 
                onClick={() => navigate('/admissions')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="bg-white p-7 rounded-[2rem] shadow-2xl shadow-tertiary/10 border-b-4 border-tertiary text-left cursor-pointer relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <span className="p-3 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                  </span>
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Available</span>
                </div>
                <div className="text-5xl font-black text-tertiary mb-1 font-headline tracking-tighter relative z-10">68</div>
                <p className="text-xs font-bold text-tertiary uppercase tracking-widest relative z-10">Ready for Admissions</p>
              </motion.div>

              <motion.div 
                onClick={() => navigate('/maintenance')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="bg-white p-7 rounded-[2rem] shadow-xl shadow-blue-900/5 border border-white/40 text-left cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="p-3 bg-secondary-fixed text-on-secondary-fixed-variant rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-xl">build</span>
                  </span>
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Maintenance</span>
                </div>
                <div className="text-5xl font-black text-secondary mb-1 font-headline tracking-tighter">20</div>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Out of Service</p>
              </motion.div>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60 text-left">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black tracking-tight font-headline text-primary">Ward Occupancy Breakdown</h2>
              <button onClick={() => navigate('/bed-manage')} className="btn-neon-flow p-3 rounded-xl text-primary text-[10px] font-black uppercase tracking-widest bg-surface-container-low hover:bg-surface-container-high transition-colors">View All Wards</button>
            </div>
            {isLoading ? (
                <SkeletonLoader className="h-64" />
            ) : (
                <div className="space-y-10">
                  {[
                    { name: 'Emergency (ER)', occupied: 42, total: 50, color: 'bg-error' },
                    { name: 'Intensive Care (ICU)', occupied: 18, total: 20, color: 'bg-error', glow: true },
                    { name: 'Cardiology', occupied: 25, total: 40, color: 'bg-primary' },
                    { name: 'Pediatrics', occupied: 15, total: 35, color: 'bg-tertiary' },
                  ].map((ward, i) => (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} key={i} className="space-y-3">
                      <div className="flex justify-between items-end text-sm mb-1 px-1">
                        <span className="font-black text-on-surface flex items-center gap-2">
                           <span className={`w-2 h-2 rounded-full ${ward.color}`}></span>
                           {ward.name}
                        </span>
                        <span className="text-xs font-bold text-on-surface-variant opacity-70">
                            <span className="text-on-surface">{ward.occupied}</span> / {ward.total} Beds ({Math.round((ward.occupied / ward.total) * 100)}%)
                        </span>
                      </div>
                      <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden border border-outline-variant/10 shadow-inner">
                        <motion.div
                          initial={{ width: 0 }} animate={{ width: `${(ward.occupied / ward.total) * 100}%` }} transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full ${ward.color} rounded-full relative`}
                        >
                            {ward.glow && <div className="absolute inset-0 bg-white/20 blur-[2px]"></div>}
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
            )}
          </div>

          <motion.div 
            onClick={() => navigate('/hospital-overview')}
            whileHover={{ scale: 1.02 }} 
            className="bg-primary p-10 rounded-[2.5rem] shadow-2xl shadow-primary/20 flex flex-col items-center justify-center text-center relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
            {isLoading ? (
                <SkeletonLoader type="circle" className="w-48 h-48 mb-8" />
            ) : (
                <>
                <div className="relative w-48 h-48 mb-8">
                  <svg className="w-full h-full transform -rotate-90 filter drop-shadow-lg">
                    <circle className="text-white/10" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="16"></circle>
                    <motion.circle
                        initial={{ strokeDashoffset: 502.65 }}
                        animate={{ strokeDashoffset: 502.65 * (1 - 0.824) }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="text-white shadow-white"
                        cx="96"
                        cy="96"
                        fill="transparent"
                        r="80"
                        stroke="currentColor"
                        strokeDasharray="502.65"
                        strokeWidth="16"
                        strokeLinecap="round"
                    ></motion.circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-white font-headline tracking-tighter">82%</span>
                    <span className="text-[10px] uppercase font-black text-on-primary-container tracking-[0.2em] opacity-80 mt-1">Global Load</span>
                  </div>
                </div>
                <h3 className="font-black text-xl mb-3 text-white font-headline group-hover:text-tertiary transition-colors">System Load: High</h3>
                <p className="text-sm text-on-primary-container leading-relaxed opacity-90 font-medium">
                    Admissions are currently prioritized through central intake triage.
                </p>
                </>
            )}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60 overflow-hidden text-left">
            <div className="p-8 border-b border-surface-container flex justify-between items-center">
              <h2 className="text-xl font-black font-headline text-primary uppercase tracking-tight">Recent Admissions</h2>
              <button onClick={() => navigate('/admissions-history')} className="material-symbols-outlined text-outline hover:text-primary transition-colors hover:rotate-180 duration-500">history</button>
            </div>
            <div className="overflow-x-auto p-4">
              {isLoading ? (
                  <SkeletonLoader type="table" />
              ) : (
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low/50 text-[10px] uppercase font-black text-outline tracking-[0.2em] rounded-xl">
                      <tr>
                        <th className="px-8 py-5 rounded-tl-xl rounded-bl-xl">Patient Identity</th>
                        <th className="px-8 py-5">Ward / Bed</th>
                        <th className="px-8 py-5">Timestamp</th>
                        <th className="px-8 py-5 rounded-tr-xl rounded-br-xl">Acuity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container text-sm">
                      {[
                        { name: 'Hardik Arora', ward: 'ER - Bed 04', time: '13:42 PM', status: 'Critical', color: 'text-error bg-error-container/20 border-error/10' },
                        { name: 'Himanshu Upadhyay', ward: 'Cardio - Bed 12', time: '13:15 PM', status: 'Stable', color: 'text-primary bg-primary-container/10 border-primary/10' },
                        { name: 'Hardik Arora', ward: 'ICU - Bed 02', time: '12:50 PM', status: 'Critical', color: 'text-error bg-error-container/20 border-error/10' },
                      ].map((row, i) => (
                        <motion.tr 
                          onClick={() => navigate('/patients')}
                          whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.8)' }} 
                          key={i} 
                          className="hover:bg-white/50 transition-colors group cursor-pointer font-medium rounded-xl"
                        >
                          <td className="px-8 py-6 rounded-tl-xl rounded-bl-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-outline border border-outline-variant/10 group-hover:border-primary/20 group-hover:text-primary transition-all">
                                    {row.name.charAt(0)}
                                </div>
                                <span className="text-on-surface font-bold group-hover:text-primary transition-colors">{row.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-on-surface-variant font-bold text-xs">{row.ward}</td>
                          <td className="px-8 py-6 text-outline font-bold text-[11px]">{row.time}</td>
                          <td className="px-8 py-6 rounded-tr-xl rounded-br-xl">
                            <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-transparent ${row.color}`}>
                              {row.status}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
              )}
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/60 overflow-hidden text-left">
            <div className="p-8 border-b border-surface-container flex justify-between items-center">
              <h2 className="text-xl font-black font-headline text-primary uppercase tracking-tight">Pending Discharges</h2>
              <button onClick={() => navigate('/discharge')} className="material-symbols-outlined text-outline hover:text-primary transition-colors hover:-translate-x-1 duration-300">exit_to_app</button>
            </div>
            <div className="overflow-x-auto p-4">
              {isLoading ? (
                  <SkeletonLoader type="table" />
              ) : (
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low/50 text-[10px] uppercase font-black text-outline tracking-[0.2em]">
                      <tr>
                        <th className="px-8 py-5 rounded-tl-xl rounded-bl-xl">Patient Identity</th>
                        <th className="px-8 py-5">Ward / Bed</th>
                        <th className="px-8 py-5">ETA Horizon</th>
                        <th className="px-8 py-5 rounded-tr-xl rounded-br-xl">Protocol</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container text-sm">
                      {[
                        { name: 'Himanshu Upadhyay', ward: 'Gen Med - 102', eta: '14:30 PM', task: 'Cleaning Req.', color: 'text-tertiary bg-tertiary-fixed border-tertiary/10' },
                        { name: 'Hardik Arora', ward: 'Gen Med - 215', eta: '15:00 PM', task: 'Med Review', color: 'text-secondary bg-secondary-container border-secondary/10' },
                        { name: 'Himanshu Upadhyay', ward: 'Surg - Bed 44', eta: '16:15 PM', task: 'Paperwork', color: 'text-secondary bg-secondary-container border-secondary/10' },
                      ].map((row, i) => (
                        <motion.tr 
                          onClick={() => navigate('/discharge')}
                          whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.8)' }} 
                          key={i} 
                          className="hover:bg-white/50 transition-colors group cursor-pointer font-medium rounded-xl"
                        >
                          <td className="px-8 py-6 rounded-tl-xl rounded-bl-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-outline border border-outline-variant/10 group-hover:border-primary/20 group-hover:text-primary transition-all">
                                    {row.name.charAt(0)}
                                </div>
                                <span className="text-on-surface font-bold group-hover:text-primary transition-colors">{row.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-on-surface-variant font-bold text-xs">{row.ward}</td>
                          <td className="px-8 py-6 text-outline font-bold text-[11px]">{row.eta}</td>
                          <td className="px-8 py-6 rounded-tr-xl rounded-br-xl">
                            <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-transparent ${row.color}`}>
                              {row.task}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
