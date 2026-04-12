import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';
import { Users, UserPlus, Search, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const PatientManagement = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!user?.hospitalId) return;
    const unsubscribe = firebaseService.getPatients(user.hospitalId, (data) => {
      setPatients(data);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <DashboardLayout>
      <div className="space-y-8 page-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Patient Admissions</h1>
            <p className="text-text-secondary">Track hospital intake and discharge workflows</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <UserPlus size={20} /> Admit New Patient
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="premium-card">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search by Patient Name or Disease..." 
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-primary"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                {patients.map(patient => (
                  <motion.div 
                    key={patient.id}
                    whileHover={{ scale: 1.01 }}
                    className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 dark:bg-zinc-800 rounded-[2rem] border border-gray-100 dark:border-zinc-700"
                  >
                    <div className="flex items-center gap-6 mb-4 md:mb-0">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{patient.name}</h3>
                        <p className="text-sm text-text-secondary">{patient.age} years • {patient.disease}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-xs text-text-secondary uppercase font-bold tracking-wider">Bed ID</p>
                        <p className="font-bold">{patient.bedId.toUpperCase()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-text-secondary uppercase font-bold tracking-wider">Admitted</p>
                        <p className="font-bold">{patient.admissionDate}</p>
                      </div>
                      <button className="p-3 bg-white dark:bg-zinc-700 shadow-sm border border-gray-100 dark:border-zinc-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors">
                        <ArrowUpRight size={20} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="premium-card">
              <h3 className="font-bold mb-6 flex items-center gap-2"><Clock className="text-primary"/> Recent Activity</h3>
              <div className="relative pl-6 border-l-2 border-gray-100 dark:border-zinc-800 space-y-8">
                <div className="relative">
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-secondary border-4 border-white dark:border-zinc-900"></div>
                  <p className="text-sm font-bold">Patient Discharged</p>
                  <p className="text-xs text-text-secondary">Sarah Connor • 45m ago</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-zinc-900"></div>
                  <p className="text-sm font-bold">New Admission</p>
                  <p className="text-xs text-text-secondary">John Wick • 2h ago</p>
                </div>
              </div>
            </div>

            <div className="premium-card">
              <h3 className="font-bold mb-4">Admissions Summary</h3>
              <div className="flex items-center gap-4 p-4 bg-secondary/5 rounded-2xl mb-4">
                <div className="p-3 bg-secondary/10 rounded-xl text-secondary"><CheckCircle size={24}/></div>
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-text-secondary">Discharges today</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-2xl">
                <div className="p-3 bg-primary/10 rounded-xl text-primary"><Users size={24}/></div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs text-text-secondary">Active Admissions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientManagement;
