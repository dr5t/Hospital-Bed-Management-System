import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { firebaseService } from '../services/firebaseService';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title 
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const StatPod = ({ title, icon, value, colorClass, iconBg, trend }) => (
    <div className="bg-surface-container-lowest p-6 rounded-full border border-outline-variant/10 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02] text-left">
        <div className={`${iconBg} p-4 rounded-xl`}>
            <span className={`material-symbols-outlined ${colorClass} text-3xl`}>{icon}</span>
        </div>
        <div className="flex-1">
            <div className="flex items-center justify-between pr-4">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{title}</p>
                {trend && (
                    <span className="text-[10px] font-bold text-[#004e61] px-2 py-0.5 bg-[#b6ebff] rounded-full uppercase tracking-tighter">
                        {trend}
                    </span>
                )}
            </div>
            <h3 className="text-2xl font-black font-headline text-on-surface mt-0.5">{value}</h3>
        </div>
    </div>
);

const UserDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    const unsubscribe = firebaseService.getHospitals((data) => {
      setHospitals(data.filter(h => h.status === 'approved'));
    });
    return () => unsubscribe();
  }, []);

  const filteredHospitals = hospitals.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 text-left">
      <header>
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#004983]/10 text-[#004983] gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#004983] animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Global Network Status: Operational</span>
        </div>
        <h2 className="text-4xl font-extrabold font-headline tracking-tighter text-[#004983] mb-4">Find Hospital Capacity</h2>
        <p className="text-on-surface-variant font-medium text-lg max-w-xl">
            Explore live medical resources and ward status across the <span className="text-[#004983] font-bold">Horizon Network</span>.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredHospitals.map(hospital => (
          <div key={hospital.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-outline-variant/10 shadow-sm group hover:shadow-xl transition-all duration-500">
            <div className="h-56 overflow-hidden relative">
               <img src={hospital.image} alt={hospital.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute top-4 right-4 h-2 w-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-extrabold font-headline text-[#191c1d] group-hover:text-[#004983] transition-colors">{hospital.name}</h3>
              </div>
              <p className="text-sm font-medium text-on-surface-variant flex items-center gap-2 mb-8">
                <span className="material-symbols-outlined text-outline text-lg">location_on</span> {hospital.location}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f3f4f5] p-5 rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-outline-variant uppercase tracking-widest mb-1">Total Beds</p>
                  <p className="text-xl font-black text-[#191c1d]">{hospital.totalBeds}</p>
                </div>
                <div className="bg-[#d3e4ff] p-5 rounded-2xl border border-[#004983]/10">
                  <p className="text-[10px] font-bold text-[#004882] uppercase tracking-widest mb-1">Available</p>
                  <p className="text-xl font-black text-[#004983]">{hospital.availableBeds}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const HospitalAdminDashboard = () => {
  const { user } = useAuth();
  const [beds, setBeds] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    if (!user?.hospitalId) return;
    const unsubBeds = firebaseService.getBeds(user.hospitalId, setBeds);
    const unsubPatients = firebaseService.getPatients(user.hospitalId, setPatients);
    return () => {
      unsubBeds();
      unsubPatients();
    };
  }, [user]);

  const occupiedCount = beds.filter(b => b.status === 'occupied').length;
  const availableCount = beds.filter(b => b.status === 'available').length;
  const cleaningCount = beds.filter(b => b.status === 'cleaning').length;

  const chartData = {
    labels: ['Available', 'Occupied', 'Cleaning'],
    datasets: [
      {
        data: [availableCount, occupiedCount, cleaningCount],
        backgroundColor: ['#b6ebff', '#004983', '#d4e4f6'],
        borderWidth: 0,
        hoverOffset: 12
      },
    ],
  };

  return (
    <div className="space-y-12 text-left">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#004983]/10 text-[#004983] gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#004983] animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Real-Time Facility Stream</span>
          </div>
          <h2 className="text-5xl font-extrabold font-headline tracking-tighter text-[#191c1d] mb-3">Facility Overview</h2>
          <p className="text-on-surface-variant font-medium text-lg max-w-xl">Monitoring live throughput and inventory status for <span className="text-[#004983] font-bold">Mercy General</span>.</p>
        </div>
        <Link to="/bed-manage" className="flex items-center gap-3 px-8 py-4 horizon-gradient text-white rounded-2xl font-bold font-headline shadow-lg shadow-[#004983]/20 transition-all hover:scale-[1.02] active:scale-95">
            <span className="material-symbols-outlined">analytics</span>
            Command Console
        </Link>
      </header>

      {/* High-Fidelity StatPods */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatPod title="Total Inventory" icon="inventory_2" value={beds.length || 0} iconBg="bg-primary/10" colorClass="text-primary" />
        <StatPod title="Current Occupancy" icon="hotel" value={`${Math.round((occupiedCount/(beds.length||1))*100)}%`} iconBg="bg-tertiary/10" colorClass="text-tertiary" trend="Active" />
        <StatPod title="Patient Registry" icon="groups" value={patients.length || 0} iconBg="bg-secondary-container" colorClass="text-[#51606f]" />
        <StatPod title="Ready Status" icon="check_circle" value={availableCount || 0} iconBg="bg-primary/10" colorClass="text-primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Capacity Chart Bento */}
        <div className="bg-white p-12 rounded-[3rem] border border-outline-variant/10 shadow-sm relative overflow-hidden group">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black font-headline text-[#191c1d]">Capacity Allocation</h3>
            <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">Live Matrix</span>
          </div>
          <div className="h-72 flex justify-center relative z-10">
            <Pie data={chartData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, font: { family: 'Inter', weight: 'bold', size: 10 } } } } }} />
          </div>
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#004983]/[0.02] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        </div>

        {/* Activity Feed Bento */}
        <div className="bg-white p-12 rounded-[3rem] border border-outline-variant/10 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black font-headline text-[#191c1d]">Clinical Log</h3>
            <button className="text-[10px] font-bold text-[#004983] uppercase tracking-widest hover:underline">View All Registry</button>
          </div>
          <div className="space-y-6">
            {[
              { text: 'Patient admitted to ICU B2', time: '2m ago', icon: 'login', status: 'critical' },
              { text: 'Ward 4B cleaning certified', time: '15m ago', icon: 'clean_hands', status: 'standard' },
              { text: 'Emergency discharge complete', time: '1h ago', icon: 'logout', status: 'Standard' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-[#f3f4f5] rounded-3xl border border-outline-variant/10 transition-transform hover:scale-[1.01] cursor-pointer">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#004983]">
                     <span className="material-symbols-outlined text-2xl">{activity.icon}</span>
                   </div>
                   <div className="text-left">
                       <p className="text-sm font-bold text-[#191c1d]">{activity.text}</p>
                       <p className="text-[10px] text-outline font-bold uppercase tracking-widest mt-0.5">{activity.time}</p>
                   </div>
                </div>
                <span className="material-symbols-outlined text-outline/40">chevron_right</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Tonal Gradient */}
      <div className="fixed bottom-0 right-0 w-1/2 h-screen bg-gradient-to-tl from-[#004983]/[0.03] to-transparent pointer-events-none z-0"></div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();

  const renderContent = () => {
    switch(user?.role) {
      case 'hospital_admin': return <HospitalAdminDashboard />;
      case 'admin':
      case 'superadmin': return <HospitalAdminDashboard />; 
      default: return <UserDashboard />;
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
