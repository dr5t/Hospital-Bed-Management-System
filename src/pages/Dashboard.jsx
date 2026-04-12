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

const StatCard = ({ title, icon, value, color, trend }) => (
  <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm shadow-blue-900/5 transition-all hover:translate-y-[-2px]">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl bg-[#004983]/5 text-[#004983]`}>
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      {trend && (
        <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">trending_up</span> {trend}
        </span>
      )}
    </div>
    <h3 className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">{title}</h3>
    <p className="text-3xl font-extrabold mt-1 text-[#004983] font-headline">{value}</p>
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-headline text-[#191c1d]">Find a Bed</h1>
          <p className="text-on-surface-variant font-medium">Explore available medical resources in your area</p>
        </div>
        <div className="flex items-center bg-white px-4 py-2.5 rounded-xl border border-outline-variant/30 shadow-sm w-full md:w-64 focus-within:ring-2 focus-within:ring-[#004983]/10 transition-all">
          <span className="material-symbols-outlined text-outline text-lg">search</span>
          <input 
            type="text" 
            placeholder="Location or Hospital..."
            className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full ml-2"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hospitals.map(hospital => (
          <div key={hospital.id} className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant/30 shadow-sm group">
            <div className="h-48 overflow-hidden">
               <img src={hospital.image} alt={hospital.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-extrabold font-headline text-[#004983]">{hospital.name}</h3>
                <span className="bg-[#004e61]/5 text-[#004e61] text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-widest">Active</span>
              </div>
              <p className="text-on-surface-variant flex items-center gap-2 mb-8 font-medium">
                <span className="material-symbols-outlined text-sm">location_on</span> {hospital.location}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f8f9fa] p-4 rounded-xl border border-outline-variant/20">
                  <p className="text-[10px] font-bold text-outline-variant uppercase tracking-widest mb-1">Capacity</p>
                  <p className="text-lg font-extrabold text-[#191c1d]">{hospital.totalBeds}</p>
                </div>
                <div className="bg-[#004983]/5 p-4 rounded-xl border border-[#004983]/10">
                  <p className="text-[10px] font-bold text-[#004983] uppercase tracking-widest mb-1">Available</p>
                  <p className="text-lg font-extrabold text-[#004983]">{hospital.availableBeds}</p>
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

  const data = {
    labels: ['Available', 'Occupied', 'Cleaning'],
    datasets: [
      {
        data: [availableCount, occupiedCount, beds.filter(b => b.status === 'cleaning').length],
        backgroundColor: ['rgba(0, 73, 131, 0.8)', 'rgba(0, 198, 255, 0.8)', 'rgba(211, 228, 255, 0.8)'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold font-headline text-[#191c1d]">Facility Overview</h1>
          <p className="text-on-surface-variant font-medium">Live throughput tracking</p>
        </div>
        <Link to="/bed-manage" className="btn-primary shadow-lg shadow-[#004983]/20">Management Console</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Inventory" icon="inventory_2" value={beds.length} />
        <StatCard title="Total Occupancy" icon="hotel" value={occupiedCount} trend="High demand" />
        <StatCard title="Active Admissions" icon="groups" value={patients.length} />
        <StatCard title="Ready Status" icon="check_circle" value={availableCount} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
          <h3 className="text-lg font-extrabold font-headline text-[#004983] mb-8">Capacity Allocation</h3>
          <div className="h-64 flex justify-center">
            <Pie data={data} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
          <h3 className="text-lg font-extrabold font-headline text-[#004983] mb-8">Clinical Log</h3>
          <div className="space-y-4">
            {[
              { text: 'Patient admitted to ICU B2', time: '2m ago', icon: 'login' },
              { text: 'Ward 4B cleaning certified', time: '15m ago', icon: 'clean_hands' },
              { text: 'Emergency discharge complete', time: '1h ago', icon: 'logout' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-2xl border border-outline-variant/10">
                <div className="flex items-center gap-4">
                   <div className="p-2 bg-white rounded-lg shadow-sm text-[#004983]">
                     <span className="material-symbols-outlined text-lg">{activity.icon}</span>
                   </div>
                   <p className="text-sm font-semibold text-[#191c1d]">{activity.text}</p>
                </div>
                <span className="text-[10px] font-bold text-outline uppercase tracking-tight">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();

  const renderContent = () => {
    switch(user?.role) {
      case 'hospital_admin': return <HospitalAdminDashboard />;
      case 'admin':
      case 'superadmin': return <UserDashboard />; // Admin can also view beds
      default: return <UserDashboard />;
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
