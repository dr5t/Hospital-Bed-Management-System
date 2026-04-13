import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';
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
      type: 'General Ward',
      status: 'available',
      updatedAt: new Date().toISOString()
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'available': return 'bg-[#004e61]/5 text-[#004e61] border-[#004e61]/10';
      case 'occupied': return 'bg-[#004983]/5 text-[#004983] border-[#004983]/10';
      case 'cleaning': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold font-headline text-[#191c1d]">Bed Inventory Matrix</h1>
            <p className="text-on-surface-variant font-medium">Coordinate facility assets with real-time telemetry.</p>
          </div>
          <button 
            onClick={addBed} 
            className="horizon-gradient px-6 py-3 rounded-xl text-white font-headline font-bold text-sm shadow-lg shadow-[#004983]/20 flex items-center gap-2 hover:scale-[1.02] transition-transform"
          >
            <span className="material-symbols-outlined text-xl">add_circle</span> 
            Provision New Unit
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 bg-white rounded-[2.5rem] p-10 border border-outline-variant/30 shadow-sm relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-4 mb-10">
              <div className="relative flex-1 group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-[#004983] transition-colors">search</span>
                <input 
                  type="text" 
                  placeholder="Filter by Terminal ID or Ward..." 
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#f8f9fa] border-none focus:ring-2 focus:ring-[#004983]/10 transition-all font-medium text-sm text-on-surface"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-4 bg-[#004983]/5 text-[#004983] rounded-xl hover:bg-[#004983]/10 transition-colors flex items-center gap-2 font-bold text-sm">
                <span className="material-symbols-outlined">tune</span>
                Refine Search
              </button>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-separate border-spacing-y-3">
                <thead>
                  <tr className="text-outline uppercase text-[10px] font-bold tracking-widest">
                    <th className="px-6 pb-2">Facility Unit</th>
                    <th className="px-6 pb-2">Protocol Type</th>
                    <th className="px-6 pb-2">Operational Status</th>
                    <th className="px-6 pb-2">Last Sync</th>
                    <th className="px-6 pb-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {beds.map(bed => (
                    <tr key={bed.id} className="group hover:bg-[#f8f9fa] transition-colors">
                      <td className="px-6 py-4 bg-[#f8f9fa]/50 rounded-l-2xl border-y border-l border-outline-variant/10">
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border font-bold ${getStatusStyle(bed.status)}`}>
                                <span className="material-symbols-outlined text-xl">bed</span>
                            </div>
                            <span className="font-extrabold font-headline text-[#191c1d] tracking-tight">{bed.name || bed.id.toUpperCase().slice(0, 7)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 bg-[#f8f9fa]/50 border-y border-outline-variant/10 text-sm font-semibold text-on-surface-variant">
                        {bed.type}
                      </td>
                      <td className="px-6 py-4 bg-[#f8f9fa]/50 border-y border-outline-variant/10">
                        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(bed.status)}`}>
                          {bed.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 bg-[#f8f9fa]/50 border-y border-outline-variant/10 text-xs font-bold text-outline">
                        12:45 UTC
                      </td>
                      <td className="px-6 py-4 bg-[#f8f9fa]/50 rounded-r-2xl border-y border-r border-outline-variant/10 text-right">
                        <div className="flex gap-2 justify-end">
                          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#004983] hover:text-white text-[#004983] rounded-lg transition-all"><span className="material-symbols-outlined text-lg">edit</span></button>
                          <button className="w-8 h-8 flex items-center justify-center hover:bg-red-600 hover:text-white text-[#outline] rounded-lg transition-all"><span className="material-symbols-outlined text-lg">delete</span></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
              <h3 className="font-headline font-extrabold text-[#004983] text-lg mb-6">Matrix Analytics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-outline uppercase tracking-widest">Total Inventory</span>
                    <span className="font-extrabold text-[#004983]">{beds.length}</span>
                  </div>
                  <div className="w-full bg-[#edeeef] rounded-full h-1.5 overflow-hidden">
                    <div className="horizon-gradient h-full w-[85%]"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-[#f8f9fa] rounded-2xl border border-outline-variant/10">
                  <span className="text-xs font-bold text-[#424752] uppercase tracking-tighter">System Uptime</span>
                  <span className="text-[#004e61] font-extrabold text-sm">100.00%</span>
                </div>
                <p className="text-[10px] text-outline font-medium leading-relaxed">
                    Bed status telemetry is synchronized with the **Clinical Horizon** cloud node every 500ms.
                </p>
              </div>
            </div>
            
            <div className="bg-[#004983] p-10 rounded-[2.5rem] text-white shadow-xl shadow-[#004983]/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <h3 className="font-headline font-bold text-xl mb-4 text-white">Need Protocol Support?</h3>
              <p className="text-sm text-[#c5dbff] mb-8 leading-relaxed">Access the standard operating procedures for asset provision and decontamination.</p>
              <button className="w-full py-4 bg-white text-[#004983] rounded-2xl font-bold text-sm shadow-lg shadow-black/5 hover:scale-[1.02] transition-transform">
                Open Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BedManagement;
