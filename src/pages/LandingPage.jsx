import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-surface font-body text-on-surface antialiased overflow-x-hidden">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 nav-gradient-animate backdrop-blur-xl neon-border animate-neon-pulse">
        <nav className="flex justify-between items-center px-8 py-4 w-full">
          <div className="flex items-center gap-8">
            <span className="text-3xl font-black tracking-tighter text-gradient text-neon font-headline">Clinical Horizon</span>
            <div className="hidden md:flex gap-6 items-center">
              <Link to="/login" className="text-primary font-black border-b-2 border-primary font-headline text-lg hover:text-tertiary transition-colors" href="#">Dashboard</Link>
              <a className="text-on-surface-variant/60 hover:text-primary transition-all duration-300 font-headline font-bold text-sm uppercase tracking-widest" href="#">Hospital Network</a>
              <a className="text-on-surface-variant/60 hover:text-primary transition-all duration-300 font-headline font-bold text-sm uppercase tracking-widest" href="#">Resources</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex bg-slate-100/50 rounded-full px-4 py-2 items-center gap-2">
              <span className="material-symbols-outlined text-slate-500 text-sm">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 text-sm w-48 text-on-surface"
                placeholder="Search facilities..."
                type="text"
              />
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90 text-slate-600">
                <span className="material-symbols-outlined">dark_mode</span>
              </button>
              <button className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90 text-slate-600">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <Link to="/login" className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 active:scale-90 text-slate-600">
                <span className="material-symbols-outlined">account_circle</span>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="pt-24 min-h-screen">
        {/* Hero Section: Split Layout */}
        <section className="max-w-[1440px] mx-auto px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold tracking-widest uppercase">
              System Version 4.0 Live
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold font-headline leading-[1.1] tracking-tight text-on-surface">
              The Horizon of <span className="text-gradient">Patient Care</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed font-medium">
              Optimize facility workflows with real-time bed tracking, predictive occupancy analytics, and seamless patient flow orchestration.
            </p>

            {/* Integrated Search Card */}
            <div className="glass-panel p-6 rounded-[2.5rem] shadow-2xl shadow-primary/10 border border-white/40 max-w-2xl bg-white/80">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-surface-container-high rounded-full">
                  <span className="material-symbols-outlined text-primary">local_hospital</span>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Facility</span>
                    <input className="bg-transparent border-none p-0 focus:ring-0 text-on-surface placeholder:text-outline text-sm" placeholder="Select Hospital" type="text" />
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-surface-container-high rounded-full">
                  <span className="material-symbols-outlined text-primary">bed</span>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Department</span>
                    <input className="bg-transparent border-none p-0 focus:ring-0 text-on-surface placeholder:text-outline text-sm" placeholder="ICU / Emergency" type="text" />
                  </div>
                </div>
                <button className="btn-gradient text-on-primary px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2">
                  <span>Analyze</span>
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                </button>
              </div>
            </div>
          </div>

          {/* High-Quality Visual Anchor */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-tertiary/10 blur-3xl opacity-50 rounded-full"></div>
            <div className="relative rounded-full overflow-hidden aspect-square border-[12px] border-surface-container shadow-2xl">
              <img
                className="w-full h-full object-cover"
                alt="high-tech hospital hallway"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZxfepKPuK-5zqmTSVLHeDe3RzHOp8Wp4onQ-Y8Ss9F6i1RG6Ury-5HfUJFwb7ghuRwspdCumj1p1hP1t-742fLQGQNqeU4Hg9lP2gM9ibSmxMfQzFTmGlGyKu5O6hhJgMDJzFVojleBMqWxWkR2IV8Q9RChNKqvxoUsO43L5RwEQ22GxEhDtXHUR4iqM96IeFpb5PZ74cSGKpDDiZYEs8twI3aJin0B7BAZDv94QtbgxDx41XsoeyYepkrB-mRdBmzAgxdYbrN7N_"
              />
              {/* Glass Data Overlay */}
              <div className="absolute bottom-12 left-12 glass-panel p-6 rounded-xl border border-white/20 shadow-xl max-w-xs text-left bg-white/60">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-tertiary-fixed rounded-xl text-on-tertiary-fixed">
                    <span className="material-symbols-outlined">insights</span>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-sm">Live Occupancy</h4>
                    <p className="text-xs text-on-surface-variant">Central Metropolitan</p>
                  </div>
                </div>
                <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[82%]"></div>
                </div>
                <p className="mt-2 text-right text-xs font-bold text-primary">82% Capacity</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Counter Section */}
        <section className="bg-surface-container-low py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Uptime', val: '98.4%', sub: 'Mission critical reliability', color: 'primary' },
                { label: 'Latency', val: '14ms', sub: 'Real-time synchronization', color: 'tertiary' },
                { label: 'Hospitals', val: '520+', sub: 'Global network integration', color: 'primary-container' },
                { label: 'Efficiency', val: '24%', sub: 'Average increase in flow', color: 'error' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4">
                  <div className={`w-32 h-32 rounded-full border-4 border-${stat.color}/20 flex items-center justify-center relative`}>
                    <div className={`absolute inset-0 border-4 border-${stat.color} border-t-transparent rounded-full rotate-45`}></div>
                    <span className="text-3xl font-extrabold font-headline text-on-surface">{stat.val}</span>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-sm text-on-surface uppercase tracking-widest">{stat.label}</h5>
                    <p className="text-xs text-on-surface-variant">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hospital CTA Section */}
        <section className="py-24 px-8">
          <div className="max-w-7xl mx-auto rounded-[3rem] bg-primary relative overflow-hidden group shadow-2xl">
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
                  <Link to="/register" className="bg-white text-primary px-8 py-4 rounded-full font-bold shadow-xl hover:bg-primary-fixed transition-colors flex items-center gap-2">
                    Request Facility Demo
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                  <button className="border-2 border-on-primary/30 text-on-primary px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
                    View Case Studies
                  </button>
                </div>
              </div>
              <div className="w-full md:w-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/20">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      className="w-16 h-16 rounded-full object-cover border-2 border-white/40"
                      alt="Dr. Elena Rodriguez"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKGx_flvxkOyWkmzpvrVKeeGw70WUeKV-xn-z46SJXSgFokD2A0ttny7-A7ouQV-ezo_PW1VWfY9WvcvKR8GqGVGADH7EisgGGYBoBDK8qYKx76979a8RLrYRcvvuYFriMw8zb2IxsrKGEyvA4LtQZmMKKZFzgZYND_y41oO9yV6HsOEb3w5DAPdSYxiOco3BTOh5KB8zIQ6TxO8AF5NaYME4Ba1kegyR6oMxADWVKjxFL3X45NO_wXNOmp8lbBnkgl-YFnUucwjaZ"
                    />
                    <div className="text-left">
                      <p className="text-on-primary font-bold">Dr. Elena Rodriguez</p>
                      <p className="text-on-primary-container text-xs opacity-80">Chief of Operations, Metro Health</p>
                    </div>
                  </div>
                  <p className="text-on-primary/90 italic font-body leading-relaxed max-w-xs text-left">
                    "Clinical Horizon transformed our patient flow. We've seen a 30% reduction in ED boarding times in just six months."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <span className="text-blue-900 font-extrabold font-headline text-xl">Clinical Horizon</span>
            <p className="text-xs text-slate-500 font-medium">© 2026 Clinical Horizon Bed Management Systems. All Rights Reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" href="#">Privacy Policy</a>
            <a className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" href="#">Terms of Service</a>
            <a className="text-xs text-slate-500 hover:text-primary transition-colors font-medium" href="#">Security Compliance</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
