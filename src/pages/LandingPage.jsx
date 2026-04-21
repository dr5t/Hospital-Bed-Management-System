import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, useSpring, useTransform, useMotionValue, useInView } from 'framer-motion';

const StatCounter = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const displayValue = useTransform(springValue, (latest) => {

    return Number.isInteger(value) ? Math.floor(latest) : latest.toFixed(1);
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  return (
    <motion.span ref={ref} className="text-4xl font-extrabold font-headline text-on-surface">
      {displayValue}
    </motion.span>
  );
};

const LandingPage = () => {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showCaseStudyModal, setShowCaseStudyModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('facility');
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  const facilitiesList = ['Doon Medical College Hospital', 'Graphic Era Hospital', 'Synergy Institute of Medical Sciences', 'Max Super Speciality Hospital'];
  const departmentsList = ['ICU / Emergency', 'Cardiology', 'Neurology', 'Pediatrics', 'Surgery', 'Orthopedics'];
  
  const [facQuery, setFacQuery] = useState('');
  const [depQuery, setDepQuery] = useState('');
  const [facOpen, setFacOpen] = useState(false);
  const [depOpen, setDepOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className="bg-surface font-body text-on-surface antialiased overflow-x-hidden">

      <header className="fixed top-0 w-full z-50 nav-gradient-animate backdrop-blur-xl neon-border animate-neon-pulse">
        <nav className="flex justify-between items-center px-8 py-4 w-full">
          <div className="flex items-center gap-8">
            <span className="text-3xl font-black tracking-tighter text-gradient text-neon font-headline">Clinical Horizon</span>
            <div className="hidden md:flex gap-6 items-center">
              <Link to="/login" className="nav-link-flow text-primary border-b-2 border-primary font-headline text-lg hover:border-tertiary transition-colors">Dashboard</Link>
              <Link to="/hospital-network" className="nav-link-flow text-on-surface-variant/60 font-headline text-sm uppercase tracking-widest hover:text-primary transition-colors">Hospital Network</Link>
              <Link to="/resources" className="nav-link-flow text-on-surface-variant/60 font-headline text-sm uppercase tracking-widest hover:text-primary transition-colors">Resources</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} className="hidden lg:flex bg-slate-100/50 hover:bg-slate-100 transition-colors rounded-full px-4 py-2 items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-slate-500 text-sm">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 text-sm w-48 text-on-surface"
                placeholder="Search facilities..."
                type="text"
                onKeyDown={(e) => { if(e.key === 'Enter') navigate('/nearby') }}
              />
            </motion.div>
            <div className="flex gap-2">
              <motion.button onClick={() => setIsDarkMode(!isDarkMode)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 text-slate-600">
                <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
              </motion.button>
              <motion.button onClick={() => navigate('/notifications')} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 text-slate-600">
                <span className="material-symbols-outlined">notifications</span>
              </motion.button>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Link to="/login" className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 text-slate-600 block">
                    <span className="material-symbols-outlined">account_circle</span>
                  </Link>
              </motion.div>
            </div>
          </div>
        </nav>
      </header>

      <main className="min-h-screen">

        <section className="max-w-[1440px] mx-auto px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8 text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold tracking-widest uppercase shadow-sm">
              System Version 4.0 Live
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold font-headline leading-[1.1] tracking-tight text-on-surface">
              The Horizon of <span className="text-gradient">Patient Care</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed font-medium">
              Optimize facility workflows with real-time bed tracking, predictive occupancy analytics, and seamless patient flow orchestration.
            </p>

            <motion.div whileHover={{ y: -5 }} className="glass-panel p-2 rounded-full shadow-2xl shadow-primary/20 border border-white/60 max-w-3xl bg-white/90 transition-shadow">
              <div className="flex flex-col md:flex-row relative">
                {/* Facility Input Group */}
                <div className="flex-1 flex items-center gap-3 px-6 py-2 border-b md:border-b-0 md:border-r border-outline-variant/20 relative group">
                  <span className="material-symbols-outlined text-primary">local_hospital</span>
                  <div className="flex flex-col text-left w-full">
                    <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Facility</span>
                    <input 
                      value={facQuery}
                      onChange={(e) => { setFacQuery(e.target.value); setFacOpen(true); }}
                      onFocus={() => setFacOpen(true)}
                      onBlur={() => setTimeout(() => setFacOpen(false), 200)}
                      className="bg-transparent border-none p-0 focus:ring-0 text-on-surface font-bold placeholder:text-outline/50 placeholder:font-normal text-sm w-full" 
                      placeholder="Search Hospital Name" 
                      type="text" 
                    />
                  </div>
                  {facOpen && facQuery && (
                    <div className="absolute top-[120%] left-0 w-full bg-white rounded-2xl shadow-xl border border-outline-variant/10 overflow-hidden z-50 p-2">
                        {facilitiesList.filter(f => f.toLowerCase().includes(facQuery.toLowerCase())).length > 0 ? (
                            facilitiesList.filter(f => f.toLowerCase().includes(facQuery.toLowerCase())).map((f, i) => (
                                <div key={i} onClick={() => {setFacQuery(f); setFacOpen(false);}} className="px-4 py-3 hover:bg-surface-container-high rounded-xl cursor-pointer text-sm font-bold transition-colors">
                                    {f}
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-3 text-sm text-outline font-medium italic">No result found.</div>
                        )}
                    </div>
                  )}
                </div>

                {/* Department Input Group */}
                <div className="flex-1 flex items-center gap-3 px-6 py-2 relative group">
                  <span className="material-symbols-outlined text-primary">bed</span>
                  <div className="flex flex-col text-left w-full">
                    <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Department</span>
                    <input 
                      value={depQuery}
                      onChange={(e) => { setDepQuery(e.target.value); setDepOpen(true); }}
                      onFocus={() => setDepOpen(true)}
                      onBlur={() => setTimeout(() => setDepOpen(false), 200)}
                      className="bg-transparent border-none p-0 focus:ring-0 text-on-surface font-bold placeholder:text-outline/50 placeholder:font-normal text-sm w-full" 
                      placeholder="e.g. ICU / Cardiology" 
                      type="text" 
                    />
                  </div>
                  {depOpen && depQuery && (
                    <div className="absolute top-[120%] left-0 w-full bg-white rounded-2xl shadow-xl border border-outline-variant/10 overflow-hidden z-50 p-2">
                        {departmentsList.filter(d => d.toLowerCase().includes(depQuery.toLowerCase())).length > 0 ? (
                            departmentsList.filter(d => d.toLowerCase().includes(depQuery.toLowerCase())).map((d, i) => (
                                <div key={i} onClick={() => {setDepQuery(d); setDepOpen(false);}} className="px-4 py-3 hover:bg-surface-container-high rounded-xl cursor-pointer text-sm font-bold transition-colors">
                                    {d}
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-3 text-sm text-outline font-medium italic">No result found.</div>
                        )}
                    </div>
                  )}
                </div>

                {/* Unified Button */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full md:w-auto p-1">
                    <Link to="/dashboard" className="btn-neon-flow bg-primary text-white h-full px-8 py-3 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-primary/30 w-full md:w-max group hover:bg-tertiary transition-colors">
                      <span className="font-bold tracking-widest uppercase text-xs">Analyze</span>
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">trending_up</span>
                    </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Live Occupancy moved below the search bar */}
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="mt-4 relative z-10 glass-panel p-6 rounded-[1.5rem] border border-white/20 shadow-xl max-w-sm text-left bg-white/70 backdrop-blur-xl hover:bg-white/90 transition-colors cursor-default">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-tertiary-fixed rounded-xl text-on-tertiary-fixed shadow-sm">
                  <span className="material-symbols-outlined uppercase animate-pulse">insights</span>
                </div>
                <div>
                  <h4 className="font-headline font-black text-sm">Live Occupancy</h4>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mt-0.5">Uttarakhand Region</p>
                </div>
              </div>
              <div className="h-2.5 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                <motion.div initial={{ width: 0 }} animate={{ width: "82%" }} transition={{ duration: 1.5, delay: 0.8 }} className="h-full bg-primary w-[82%] relative">
                   <div className="absolute inset-0 bg-white/20 blur-[1px]"></div>
                </motion.div>
              </div>
              <p className="mt-3 text-right text-[10px] uppercase font-black tracking-widest text-primary">82% Capacity</p>
            </motion.div>

          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-tertiary/10 blur-3xl opacity-50 rounded-full group-hover:opacity-80 transition-opacity duration-700"></div>
            <div className="relative rounded-full overflow-hidden aspect-square border-[12px] border-surface-container shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <img
                className="w-full h-full object-cover"
                alt="high-tech hospital hallway"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZxfepKPuK-5zqmTSVLHeDe3RzHOp8Wp4onQ-Y8Ss9F6i1RG6Ury-5HfUJFwb7ghuRwspdCumj1p1hP1t-742fLQGQNqeU4Hg9lP2gM9ibSmxMfQzFTmGlGyKu5O6hhJgMDJzFVojleBMqWxWkR2IV8Q9RChNKqvxoUsO43L5RwEQ22GxEhDtXHUR4iqM96IeFpb5PZ74cSGKpDDiZYEs8twI3aJin0B7BAZDv94QtbgxDx41XsoeyYepkrB-mRdBmzAgxdYbrN7N_"
              />
            </div>
          </motion.div>
        </section>

        <section className="bg-surface-container-low py-24 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { label: 'Uptime', val: 98.4, suffix: '%', target: 98.4, sub: 'Mission critical reliability', color: 'var(--primary)' },
                { label: 'Latency', val: 14, suffix: 'ms', target: 75, sub: 'Real-time synchronization', color: 'var(--tertiary)' },
                { label: 'Hospitals', val: 520, suffix: '+', target: 60, sub: 'Global network integration', color: 'var(--secondary)' },
                { label: 'Efficiency', val: 24, suffix: '%', target: 24, sub: 'Average increase in flow', color: 'var(--error)' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className="flex flex-col items-center text-center space-y-6 group cursor-default"
                >
                  <div className="relative w-40 h-40 flex items-center justify-center">

                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="74"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-surface-container-highest opacity-30 group-hover:opacity-50 transition-opacity"
                      />

                      <motion.circle
                        cx="80"
                        cy="80"
                        r="74"
                        fill="transparent"
                        stroke={stat.color}
                        strokeWidth="8"
                        strokeDasharray={465}
                        initial={{ strokeDashoffset: 465 }}
                        whileInView={{ strokeDashoffset: 465 - (465 * stat.target) / 100 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.5, duration: 2, ease: "easeOut" }}
                        strokeLinecap="round"
                        style={{ filter: `drop-shadow(0 0 8px ${stat.color}44)` }}
                      />
                    </svg>

                    <div className="flex flex-col items-center z-10">
                      <div className="flex items-baseline group-hover:scale-110 transition-transform duration-300">
                        <StatCounter value={stat.val} />
                        <span className="text-xl font-black text-on-surface ml-0.5">{stat.suffix}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-base text-on-surface uppercase tracking-[0.2em]">{stat.label}</h5>
                    <p className="text-sm text-on-surface-variant font-medium opacity-70 group-hover:opacity-100 transition-opacity">{stat.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-8">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-7xl mx-auto rounded-[3rem] bg-primary relative overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 opacity-10 mix-blend-overlay">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white to-transparent"></div>
            </div>
            <div className="relative px-8 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="max-w-2xl space-y-6">
                <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-on-primary leading-tight">
                  Ready to Orchestrate Your Facility?
                </h2>
                <p className="text-on-primary-container text-lg opacity-90">
                  Join the leading healthcare institutions using Clinical Horizon to reduce wait times and improve patient outcomes through intelligent logistics.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link to="/register" className="btn-neon-flow bg-white text-primary px-8 py-4 rounded-full flex items-center gap-2 shadow-2xl hover:bg-surface-container-lowest transition-colors">
                        Request Facility Demo
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <button onClick={() => setShowCaseStudyModal(true)} className="btn-neon-flow border-2 border-white/30 bg-white/5 hover:bg-white/10 text-on-primary px-8 py-4 rounded-full transition-colors">
                        View Case Studies
                      </button>
                  </motion.div>
                </div>
              </div>
              <motion.div whileHover={{ y: -10 }} className="w-full md:w-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/20 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      className="w-16 h-16 rounded-full object-cover border-2 border-white/40"
                      alt="Dr. Hardik Arora"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKGx_flvxkOyWkmzpvrVKeeGw70WUeKV-xn-z46SJXSgFokD2A0ttny7-A7ouQV-ezo_PW1VWfY9WvcvKR8GqGVGADH7EisgGGYBoBDK8qYKx76979a8RLrYRcvvuYFriMw8zb2IxsrKGEyvA4LtQZmMKKZFzgZYND_y41oO9yV6HsOEb3w5DAPdSYxiOco3BTOh5KB8zIQ6TxO8AF5NaYME4Ba1kegyR6oMxADWVKjxFL3X45NO_wXNOmp8lbBnkgl-YFnUucwjaZ"
                    />
                    <div className="text-left">
                      <p className="text-on-primary font-bold">Dr. Hardik Arora</p>
                      <p className="text-on-primary-container text-xs opacity-80">Chief of Operations, Doon Hospital</p>
                    </div>
                  </div>
                  <p className="text-on-primary/90 italic font-body leading-relaxed max-w-xs text-left mb-4">
                    "Clinical Horizon transformed our patient flow. We've seen a 30% reduction in ED boarding times in just six months."
                  </p>
                  <button onClick={() => setShowReviewModal(true)} className="text-white text-xs font-bold underline hover:text-white/80 transition-colors">Add Your Review</button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="w-full py-12 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <span className="text-blue-900 font-extrabold font-headline text-xl">Clinical Horizon</span>
            <p className="text-xs text-slate-500 font-medium">© 2026 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
          </div>
          <div className="flex gap-8">
            <Link className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" to="/privacy">Privacy Policy</Link>
            <Link className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" to="/privacy">Terms of Service</Link>
            <Link className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" to="/privacy">Security Compliance</Link>
          </div>
        </div>
      </footer>

      {showReviewModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
            <button onClick={() => setShowReviewModal(false)} className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="text-2xl font-black font-headline text-primary mb-4">Submit a Review</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 block">Your Name</label>
                <input type="text" className="w-full bg-surface-container-low border border-outline/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/40 transition-colors" placeholder="e.g. Dr. Ramesh" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 block">Facility / Hospital</label>
                <input type="text" className="w-full bg-surface-container-low border border-outline/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/40 transition-colors" placeholder="e.g. Graphic Era Hospital" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 block">Feedback</label>
                <textarea rows="4" className="w-full bg-surface-container-low border border-outline/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/40 transition-colors" placeholder="Share your experience..."></textarea>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { alert('Review submitted for approval!'); setShowReviewModal(false); }} className="btn-neon-flow w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors">
                Submit Feedback
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}

      {showCaseStudyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface rounded-3xl p-8 max-w-2xl w-full shadow-2xl relative">
            <button onClick={() => setShowCaseStudyModal(false)} className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="text-3xl font-black font-headline text-primary mb-2">Case Study: Trauma Workflow Optimization</h3>
            <p className="text-on-surface-variant text-sm mb-6">Location: Doon Hospital, Dehradun</p>
            <div className="space-y-4 text-on-surface text-sm leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <p><strong>Challenge:</strong> Emergency department overcrowding and inefficient bed allocation led to increased wait times for critical patients.</p>
              <p><strong>Solution:</strong> Implemented Clinical Horizon's real-time bed tracking and AI-driven predictive occupancy analytics across 5 separate wards.</p>
              <p><strong>Result:</strong> 
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>30% reduction in ED boarding times.</li>
                  <li>15% increase in optimal bed utilization.</li>
                  <li>Improved staff coordination using automated alerts.</li>
                </ul>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
