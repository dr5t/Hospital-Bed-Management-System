import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { firebaseService } from '../services/firebaseService';
import { 
  Bed, 
  Users, 
  Activity, 
  MapPin, 
  Search,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowUpRight
} from 'lucide-react';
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
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="premium-card spotlight-card border border-white"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon className={color} size={24} />
      </div>
      {trend && (
        <span className="text-[10px] font-extrabold text-[#727783] flex items-center gap-1 uppercase tracking-widest">
          <ArrowUpRight size={14} /> {trend}
        </span>
      )}
    </div>
    <h3 className="text-[#424752] text-xs font-extrabold uppercase tracking-widest">{title}</h3>
    <p className="text-4xl font-extrabold mt-1 text-bolted">{value}</p>
  </motion.div>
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold font-['Manrope'] text-[#004983]">Find a Bed</h1>
          <p className="text-[#424752] font-medium">Explore available medical resources in your area</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              type="text" 
              placeholder="Location or Hospital..."
              className="pl-10 pr-4 py-3 rounded-xl glass border-none focus:ring-2 focus:ring-[#004983]/20 focus:bg-white outline-none w-64 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hospitals.map(hospital => (
          <motion.div 
            key={hospital.id} 
            layout
            className="premium-card overflow-hidden !p-0 group"
          >
            <img src={hospital.image} alt={hospital.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{hospital.name}</h3>
                <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-1 rounded-lg">Open 24/7</span>
              </div>
              <p className="text-text-secondary flex items-center gap-2 mb-6">
                <MapPin size={16} /> {hospital.location}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-zinc-800 p-3 rounded-xl border border-gray-100 dark:border-zinc-700">
                  <p className="text-xs text-text-secondary">Capacity</p>
                  <p className="text-lg font-bold">{hospital.totalBeds}</p>
                </div>
                <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
                  <p className="text-xs text-primary">Available</p>
                  <p className="text-lg font-bold text-primary">{hospital.availableBeds}</p>
                </div>
              </div>
            </div>
          </motion.div>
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
        label: 'Bed Status',
        data: [
          availableCount, 
          occupiedCount, 
          beds.filter(b => b.status === 'cleaning').length
        ],
        backgroundColor: [
          'rgba(52, 199, 89, 0.6)',
          'rgba(10, 132, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Hospital Overview</h1>
          <p className="text-text-secondary">Real-time metrics for your facility</p>
        </div>
        <Link to="/bed-manage" className="btn-premium">Manage Operations</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Beds" value={beds.length} icon={Bed} color="text-primary" />
        <StatCard title="Occupied" value={occupiedCount} icon={Activity} color="text-accent" />
        <StatCard title="Total Admissions" value={patients.length} icon={Users} color="text-secondary" />
        <StatCard title="Available" value={availableCount} icon={CheckCircle} color="text-secondary" />
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="premium-card">
          <h3 className="text-lg font-bold mb-6">Bed Allocation by Type</h3>
          <div className="h-64 flex justify-center">
            <Pie data={data} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="premium-card">
          <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { type: 'admission', text: 'John Doe admitted to ICU', time: '2 mins ago', icon: <ArrowUpRight className="text-primary"/> },
              { type: 'discharge', text: 'Jane Smith discharged from Gen Ward', time: '15 mins ago', icon: <CheckCircle className="text-secondary"/> },
              { type: 'update', text: 'Bed B12 status changed to Cleaning', time: '1 hr ago', icon: <Clock className="text-zinc-400"/> },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-800 rounded-xl">
                <div className="flex items-center gap-4">
                   <div className="p-2 bg-white dark:bg-zinc-700 rounded-lg shadow-sm">
                     {activity.icon}
                   </div>
                   <p className="text-sm font-medium">{activity.text}</p>
                </div>
                <span className="text-xs text-text-secondary">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [pendingHospitals, setPendingHospitals] = useState([]);

  useEffect(() => {
    const unsubscribe = firebaseService.getHospitals((data) => {
      setPendingHospitals(data.filter(h => h.status === 'pending'));
    });
    return () => unsubscribe();
  }, []);

  const handleApprove = async (id) => {
    await firebaseService.approveHospital(id);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">System Administration</h1>
        <p className="text-text-secondary">Global hospital network oversight</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Network Hospitals" value="1,248" icon={Hospital} color="text-primary" />
        <StatCard title="Waiting Approval" value={pendingHospitals.length} icon={AlertCircle} color="text-accent" />
        <StatCard title="System Health" value="Optimal" icon={Activity} color="text-secondary" />
      </div>

      <div className="premium-card">
        <h3 className="text-lg font-bold mb-6">Approval Requests</h3>
        {pendingHospitals.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 dark:border-zinc-800">
                  <th className="pb-4 font-semibold text-text-secondary">Hospital Name</th>
                  <th className="pb-4 font-semibold text-text-secondary">Location</th>
                  <th className="pb-4 font-semibold text-text-secondary">Capacity</th>
                  <th className="pb-4 font-semibold text-text-secondary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingHospitals.map(hospital => (
                  <tr key={hospital.id} className="border-b border-gray-50 dark:border-zinc-800/50">
                    <td className="py-4 font-bold">{hospital.name}</td>
                    <td className="py-4 text-text-secondary">{hospital.location}</td>
                    <td className="py-4">{hospital.totalBeds}</td>
                    <td className="py-4">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleApprove(hospital.id)}
                          className="bg-secondary text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-secondary-hover transition-colors"
                        >
                          Approve
                        </button>
                        <button className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 transition-colors">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-10 text-text-secondary italic">No pending approval requests</p>
        )}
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
      case 'superadmin': return <AdminDashboard />;
      default: return <UserDashboard />;
    }
  };

  return (
    <DashboardLayout>
      <div className="page-fade-in">
        {renderContent()}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
