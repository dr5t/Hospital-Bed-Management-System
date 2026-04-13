import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';

const Approvals = () => {
    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumb / Focus Header */}
                <div className="mb-12 text-left">
                    <div className="flex items-center gap-2 text-on-surface-variant text-[10px] font-black uppercase tracking-[0.25em] mb-6 bg-surface-container-low w-fit px-4 py-1.5 rounded-full border border-outline-variant/10 shadow-sm">
                        <span>Hospital Network</span>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <span>Pending Approvals</span>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <span className="text-primary">St. Jude Medical Center</span>
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <h2 className="text-5xl font-black tracking-tight text-primary mb-4 font-headline uppercase leading-tight">St. Jude Medical Center</h2>
                            <div className="flex flex-wrap items-center gap-6">
                                <div className="flex items-center gap-2 text-on-surface-variant font-bold text-sm">
                                    <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                                    <span>789 Healthcare Way, Los Angeles, CA 90001</span>
                                </div>
                                <span className="px-4 py-1.5 bg-error-container text-error text-[10px] font-black rounded-full tracking-widest uppercase border border-error/10 shadow-sm">Pending Review</span>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 border-2 border-primary text-primary rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary/5 transition-all active:scale-95 shadow-sm bg-white">
                                Request Further Info
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    {/* Column: Main Details */}
                    <div className="md:col-span-8 space-y-10 text-left">
                        {/* Application Details Section */}
                        <section className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-blue-900/5 border border-white/60 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                            <h3 className="text-2xl font-black text-tertiary mb-10 flex items-center gap-4 font-headline tracking-tight relative z-10 uppercase">
                                <span className="p-3 bg-tertiary/10 rounded-2xl">
                                    <span className="material-symbols-outlined text-3xl">info</span>
                                </span>
                                Application Identity
                            </h3>
                            <div className="grid grid-cols-2 gap-y-10 gap-x-12 relative z-10">
                                {[
                                    { label: 'Founding Date', val: 'May 14, 1982' },
                                    { label: 'License ID', val: 'CAL-90210-MED-X' },
                                    { label: 'Accreditation Status', val: 'Joint Commission Platinum', icon: 'verified' },
                                    { label: 'Primary Contact', val: 'Dr. Sarah Jenkins', sub: 'Chief Medical Officer • s.jenkins@stjude.med' },
                                ].map((item, i) => (
                                    <div key={i}>
                                        <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.25em] mb-2 opacity-60">{item.label}</p>
                                        <div className="flex items-center gap-2">
                                            {item.icon && <span className="material-symbols-outlined text-tertiary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>}
                                            <p className="text-xl text-on-surface font-black font-headline tracking-tighter">{item.val}</p>
                                        </div>
                                        {item.sub && <p className="text-xs font-bold text-on-surface-variant mt-1 opacity-70">{item.sub}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Facility Overview Section */}
                        <section className="bg-primary p-12 rounded-[3rem] shadow-2xl shadow-primary/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[100px] group-hover:scale-110 transition-transform"></div>
                            <h3 className="text-2xl font-black text-white mb-12 relative z-10 font-headline tracking-tight uppercase">Facility Capacity & Specialized Units</h3>
                            
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                                {[
                                    { num: '450', label: 'Beds', icon: 'bed', color: 'text-white' },
                                    { num: '24/7', label: 'ER Care', icon: 'emergency', color: 'text-error-container' },
                                    { num: '85', label: 'ICU Units', icon: 'monitor_heart', color: 'text-tertiary-fixed' },
                                    { num: 'L1', label: 'Trauma', icon: 'helicopter', color: 'text-primary-fixed' },
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] text-center border border-white/10 shadow-xl transition-all hover:scale-[1.05] cursor-default">
                                        <span className={`material-symbols-outlined text-4xl mb-3 ${stat.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>{stat.icon}</span>
                                        <p className={`text-4xl font-black ${stat.color} font-headline tracking-tighter`}>{stat.num}</p>
                                        <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mt-2">{stat.label}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                                <div>
                                    <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em] mb-6">Response Capabilities</p>
                                    <ul className="space-y-4">
                                        {['Biohazard Containment Level 3', 'Multi-organ Transplant Surgery'].map((item, i) => (
                                            <li key={i} className="flex items-center gap-4 text-sm font-bold text-white">
                                                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed shadow-[0_0_15px_rgba(182,235,255,0.4)]"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em] mb-6">Intake Readiness</p>
                                    <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden shadow-inner flex items-center p-0.5 border border-white/5">
                                        <motion.div 
                                            initial={{ width: '0%' }}
                                            animate={{ width: '92%' }}
                                            transition={{ duration: 1.5, ease: 'easeOut' }}
                                            className="h-full bg-tertiary-fixed rounded-full relative"
                                        >
                                            <div className="absolute inset-0 bg-white/30 blur-[2px]"></div>
                                        </motion.div>
                                    </div>
                                    <p className="text-right text-[10px] font-black text-tertiary-fixed mt-3 tracking-widest uppercase">92% Reserves Capacity</p>
                                </div>
                            </div>
                        </section>

                        {/* Verification Documents */}
                        <section className="text-left">
                            <h3 className="text-xl font-black text-on-surface mb-8 font-headline tracking-tight uppercase px-2">Verification Documents</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {[
                                    { name: 'Medical_License.pdf', date: 'Dec 2023', size: '4.2 MB', icon: 'description' },
                                    { name: 'Accreditation_Cert.pdf', date: 'Jan 2024', size: '1.8 MB', icon: 'verified_user' },
                                    { name: 'Bylaws_Legal.pdf', date: 'Nov 2023', size: '12.5 MB', icon: 'gavel' },
                                ].map((doc, i) => (
                                    <div key={i} className="group bg-white p-6 rounded-[2rem] border border-outline-variant/20 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-2xl hover:scale-[1.05] transition-all hover:border-primary/30">
                                        <div className="w-16 h-16 bg-surface-container-low rounded-[1.5rem] flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                                            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{doc.icon}</span>
                                        </div>
                                        <p className="text-sm font-black text-on-surface mb-1">{doc.name}</p>
                                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-50">{doc.date} • {doc.size}</p>
                                        <span className="material-symbols-outlined text-outline mt-6 group-hover:text-primary transition-colors text-xl">download</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Column: Action Panel & Notes */}
                    <div className="md:col-span-4 space-y-10 text-left">
                        {/* Action Panel */}
                        <section className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/10 text-on-surface relative overflow-hidden group border border-white/60">
                            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
                            <h3 className="text-2xl font-black mb-8 font-headline tracking-tight text-primary uppercase">Decision Authority</h3>
                            <div className="space-y-6 relative z-10">
                                <button className="w-full py-6 bg-primary text-white rounded-[1.5rem] font-black text-[12px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
                                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                                    Approve Hospital
                                </button>
                                <button className="w-full py-6 border-2 border-outline-variant/20 text-on-surface-variant rounded-[1.5rem] font-black text-[12px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 hover:bg-error/5 hover:border-error transition-all hover:text-error active:scale-95">
                                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
                                    Reject Application
                                </button>
                            </div>
                            <div className="mt-12 pt-10 border-t border-outline-variant/10">
                                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] mb-6 opacity-60">Assigned Auditor</p>
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-primary-fixed shadow-lg">
                                        <img 
                                            className="w-full h-full object-cover" 
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-QIqwvNeU5Q3NRpQ_9cPzPnxoghIVVF2Y7PNYnauspnQI6yDu1isYEE0LQB6shbUHjSElVaB29e8kQoebcN-U93sI8N0j34P71XHythq5HcAy4Qf60DllLxRgX-XkP7pY94v04_6Qvsoz7YAmGYfRy-D3jZ1dHvECpu6Jdhro5bRuI9Z4F1Gr0eHfD_okn54U4kEJeuFNssMvFlY1RD5pIcjFsul-Bd9L-67HS4nkJnHkXbh1qZfiCy_jkqurePkEKvu5ylVRhRHD"
                                            alt="Admin Maria"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-base font-black font-headline tracking-tight text-on-surface">Admin Maria Voss</p>
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-[0.15em] mt-1">Compliance Division</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Audit Log / Notes */}
                        <section className="bg-[#edeeef] rounded-[2.5rem] p-10 border border-outline-variant/5 shadow-inner text-left">
                            <h3 className="text-xl font-black text-primary mb-6 font-headline tracking-tight uppercase">Audit Trail</h3>
                            <textarea 
                                className="w-full bg-white border-none rounded-[1.5rem] p-6 text-sm font-bold text-on-surface-variant focus:ring-4 focus:ring-primary/10 h-44 resize-none shadow-sm placeholder:opacity-50" 
                                placeholder="Add clinical compliance notes or infrastructure audit summaries..."
                            />
                            <div className="mt-8 space-y-6">
                                {[
                                    { role: 'System Log', time: '2h ago', note: 'Document \'Accreditation_Cert.pdf\' verified against state database. Authentic.', color: 'text-primary' },
                                    { role: 'Maria Voss', time: '5h ago', note: 'Initial facility walk-through confirmed ICU capacity matches claim.', color: 'text-primary' },
                                ].map((log, i) => (
                                    <div key={i} className="bg-white/60 p-5 rounded-2xl shadow-sm border border-white relative overflow-hidden group">
                                         <div className="absolute left-0 top-0 w-1 h-full bg-primary opacity-20 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${log.color}`}>{log.role}</span>
                                            <span className="text-[9px] font-bold text-on-surface-variant opacity-50">{log.time}</span>
                                        </div>
                                        <p className="text-xs font-bold text-on-surface-variant leading-relaxed italic opacity-80">"{log.note}"</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Regional Discovery Card */}
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-56 group cursor-pointer">
                            <img 
                                className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUblMuqFqde66RG5LwdSvrGM3L-t7Gp_T3sCxej61zDjJPKAsoSpstcUbw71HYgdGLY3zR-dYfW1KrIaQ3L4k7xMI_sFQ7mMfbkKh4sBqLpIED9QvwRFnn1rJ6nUVzlzoSGgA9yH7jpct75BEIbM036-Fyjpu9UyL3IuykSjotsmPNS4QjN4JtUWfE3Tm7bslzbq7JgxsQaJu-RGk2jS0kXHCO00qTAuIQrRlZ8Tv7OcEcpv9dhDq3w8zg0U52QlWtBL3Hp8whWzO"
                                alt="Map Location"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-8">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-primary text-white rounded-full shadow-lg">
                                        <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>location_searching</span>
                                    </div>
                                    <div>
                                        <p className="text-white text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Discovery Hub</p>
                                        <p className="text-white text-lg font-black font-headline tracking-tighter">View Regional Density</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Approvals;
