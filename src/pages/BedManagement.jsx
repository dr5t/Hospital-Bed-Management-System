import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';
import { Bed, Plus, Search, Filter, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
const BedManagement = () => {
  const { user } = useAuth();
  const [beds, setBeds] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!user?.hospitalId) return;
    const unsubscribe = firebaseService.getBeds(user.hospitalId, (data) => {
      setBeds(data);
    });
    return () => unsubscribe();
  }, [user]);

  const addBed = async () => {
    await firebaseService.addBed({
      hospitalId: user.hospitalId,
      type: 'General',
      status: 'available',
      updatedAt: new Date().toISOString()
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-secondary/10 text-secondary';
      case 'occupied': return 'bg-primary/10 text-primary';
      case 'cleaning': return 'bg-yellow-100 text-yellow-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 page-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Bed Management</h1>
            <p className="text-text-secondary">Configure and monitor bed availability in real-time</p>
          </div>
          <button onClick={addBed} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> Add New Bed
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3 premium-card">
            <div className="flex items-center gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="text" 
                  placeholder="Filter by Bed ID or Type..." 
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-3 glass rounded-xl hover:bg-gray-50">
                <Filter size={18} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-zinc-800">
                    <th className="pb-4 font-semibold text-text-secondary">Bed ID</th>
                    <th className="pb-4 font-semibold text-text-secondary">Ward Type</th>
                    <th className="pb-4 font-semibold text-text-secondary">Status</th>
                    <th className="pb-4 font-semibold text-text-secondary">Last Updated</th>
                    <th className="pb-4 font-semibold text-text-secondary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {beds.map(bed => (
                    <tr key={bed.id} className="border-b border-gray-50 dark:border-zinc-800/50 hover:bg-gray-50/50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="py-4 font-bold flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getStatusColor(bed.status)}`}>
                          <Bed size={16} />
                        </div>
                        {bed.id.toUpperCase()}
                      </td>
                      <td className="py-4">{bed.type}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(bed.status)}`}>
                          {bed.status}
                        </span>
                      </td>
                      <td className="py-4 text-text-secondary text-sm">Today, 10:45 AM</td>
                      <td className="py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"><Edit size={16}/></button>
                          <button className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"><Trash2 size={16}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="premium-card">
              <h3 className="font-bold mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Total Assets</span>
                  <span className="font-bold">{beds.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Online Status</span>
                  <span className="text-secondary font-bold">100%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-4">
                  <div className="bg-primary h-2 rounded-full w-[70%]"></div>
                </div>
              </div>
            </div>
            
            <div className="premium-card bg-primary text-white">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm opacity-80 mb-4">Contact system support for integration of new medical IoT sensors.</p>
              <button className="w-full py-2 bg-white text-primary rounded-lg font-bold text-sm">View Documentation</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BedManagement;
