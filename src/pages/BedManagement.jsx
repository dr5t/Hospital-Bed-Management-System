import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const StatPod = ({ icon, label, value, colorClass, iconBg }) => (
    <div className="bg-surface-container-lowest p-6 rounded-full border border-outline-variant/10 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
        <div className={`${iconBg} p-4 rounded-xl`}>
            <span className={`material-symbols-outlined ${colorClass} text-3xl`}>{icon}</span>
        </div>
        <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{label}</p>
            <h3 className="text-2xl font-black font-headline text-on-surface">{value}</h3>
        </div>
    </div>
);

const BedRow = ({ bed }) => {
    const getStatusChip = (status) => {
        switch (status) {
            case 'available': return 'bg-tertiary-fixed text-on-tertiary-fixed-variant';
            case 'occupied': return 'bg-error-container text-error';
            case 'cleaning': return 'bg-secondary-container text-on-secondary-container';
            default: return 'bg-slate-200 text-slate-600';
        }
    };

    return (
        <tr className="bg-surface-container-lowest group hover:shadow-md transition-all">
            <td className="px-6 py-5 rounded-l-2xl">
                <div className="font-headline font-bold text-lg text-primary">{bed.name || `BED-${bed.id.slice(0,4)}`}</div>
            </td>
            <td className="px-6 py-5">
                <div className="text-sm font-medium">{bed.ward || 'General Medicine'}</div>
                <div className="text-[11px] text-on-surface-variant">{bed.location || 'North Wing, Level 3'}</div>
            </td>
            <td className="px-6 py-5">
                <span className={`${getStatusChip(bed.status)} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight`}>
                    {bed.status}
                </span>
            </td>
            <td className="px-6 py-5 rounded-r-2xl text-right">
                <button className="text-primary hover:bg-primary/5 px-4 py-2 rounded-lg text-xs font-bold transition-all">Edit Status</button>
            </td>
        </tr>
    );
};

const BedManagement = () => {
    const { user } = useAuth();
    const [beds, setBeds] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!user?.hospitalId) return;
        const unsubscribe = firebaseService.getBeds(user.hospitalId, (data) => {
            setBeds(data);
        });
        return () => unsubscribe();
    }, [user]);

    const filteredBeds = beds.filter(b => 
        (b.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (b.location || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 relative text-left">
                {/* Page Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold font-headline tracking-tight text-primary">Ward Inventory</h2>
                        <p className="text-on-surface-variant text-sm mt-1">Real-time occupancy and maintenance monitoring.</p>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="bg-primary hover:bg-primary-container text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-primary/20 hover:scale-[1.02]"
                        >
                            <span className="material-symbols-outlined text-[20px]">add</span>
                            Register New Bed
                        </button>
                    </div>
                </header>

                {/* Stats Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <StatPod 
                        icon="bed" 
                        label="Total Inventory" 
                        value={beds.length || 582} 
                        colorClass="text-primary" 
                        iconBg="bg-primary/10" 
                    />
                    <StatPod 
                        icon="check_circle" 
                        label="Available Now" 
                        value={beds.filter(b => b.status === 'available').length || 148} 
                        colorClass="text-tertiary" 
                        iconBg="bg-tertiary/10" 
                    />
                    <StatPod 
                        icon="build" 
                        label="In Maintenance" 
                        value={beds.filter(b => b.status === 'cleaning').length || 14} 
                        colorClass="text-error" 
                        iconBg="bg-error/10" 
                    />
                </section>

                {/* Content Area: The Bento Grid Approach */}
                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                    {/* Main Table Section */}
                    <div className="xl:col-span-3 bg-surface-container-low rounded-[2rem] p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold font-headline text-on-surface">Live Inventory</h3>
                            <div className="flex gap-2">
                                <button className="px-4 py-1.5 bg-surface-container-lowest text-xs font-semibold rounded-lg hover:bg-surface-container-high transition-colors">Filters</button>
                                <button className="px-4 py-1.5 bg-surface-container-lowest text-xs font-semibold rounded-lg hover:bg-surface-container-high transition-colors">Export CSV</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-separate border-spacing-y-3">
                                <thead>
                                    <tr className="text-on-surface-variant text-[11px] font-bold uppercase tracking-[0.1em]">
                                        <th className="px-6 pb-2">Bed ID</th>
                                        <th className="px-6 pb-2">Ward Location</th>
                                        <th className="px-6 pb-2">Current Status</th>
                                        <th className="px-6 pb-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredBeds.map(bed => (
                                        <BedRow key={bed.id} bed={bed} />
                                    ))}
                                    {/* Static for Fidelity if list is short */}
                                    <BedRow bed={{ id: 's1', name: 'ICU-108', ward: 'Critical Care (ICU)', location: 'East Wing, Level 1', status: 'occupied' }} />
                                    <BedRow bed={{ id: 's2', name: 'PD-415', ward: 'Pediatrics', location: 'South Wing, Level 4', status: 'cleaning' }} />
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Side Panel: Stats & Highlights */}
                    <div className="xl:col-span-1 space-y-6">
                        {/* Capacity Progress */}
                        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/10">
                            <h4 className="text-sm font-bold font-headline text-on-surface mb-6 uppercase tracking-wider">Ward Capacity</h4>
                            <div className="space-y-6">
                                {[
                                    { label: 'General Medicine', val: '84%', color: 'bg-primary' },
                                    { label: 'Critical Care', val: '92%', color: 'bg-error' },
                                    { label: 'Maternity', val: '45%', color: 'bg-tertiary' }
                                ].map(ward => (
                                    <div key={ward.label}>
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="font-medium">{ward.label}</span>
                                            <span className="font-bold">{ward.val}</span>
                                        </div>
                                        <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                                            <div className={`h-full ${ward.color}`} style={{ width: ward.val }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Maintenance Alert Glass Card */}
                        <div className="relative overflow-hidden rounded-[2rem] p-8 bg-error-container/30 border border-error/10">
                            <div className="relative z-10">
                                <span className="material-symbols-outlined text-error mb-2">engineering</span>
                                <h4 className="text-lg font-bold font-headline text-on-error-container mb-2">Maintenance Required</h4>
                                <p className="text-xs text-on-error-container/80 leading-relaxed mb-4">4 beds in North Wing have overdue safety inspections.</p>
                                <button className="w-full py-2 bg-error text-white text-xs font-bold rounded-xl shadow-lg shadow-error/20 hover:bg-red-700 transition-colors">Schedule Inspections</button>
                            </div>
                            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-error/10 rounded-full blur-2xl"></div>
                        </div>

                        {/* Quick View */}
                        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/10">
                            <h4 className="text-sm font-bold font-headline text-on-surface mb-6 uppercase tracking-wider">Shift Manager</h4>
                            <div className="flex items-center gap-4">
                                <img 
                                    className="w-12 h-12 rounded-full object-cover grayscale opacity-80" 
                                    alt="Julian Vance" 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsqMe98ncAivHRrVz85dytzbavV5lcpiJyzLKRxH_whl0K8kUeagNgdVtEoNF75DynTAalCb783MV151SfMxgu1H30IFyglxqupVlxVPKjPxaQ9VIB0JUlDRQ-Gbu8pewZDKWlkQrLcaoDpSFruKDRDYl4voL6ntC8K6mMH4mH3bHuVDOpG8aSINvVtvWE6YQHWBUS00SMfrrejb9ZcdGMyOiA72o6rdVWkVCGpdEaGIf95YS7f6KzKQ2ZXyt2M3_Xv1UFTqURQoLB"
                                />
                                <div className="text-left">
                                    <p className="text-sm font-bold">Dr. Julian Vance</p>
                                    <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Chief Admin</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modal Overlay (Add Bed) */}
                <AnimatePresence>
                    {isModalOpen && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/40 backdrop-blur-sm px-4"
                        >
                            <motion.div 
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                                className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl"
                            >
                                <div className="p-8 border-b border-outline-variant/10">
                                    <h2 className="text-2xl font-black font-headline text-primary text-left">Register New Bed</h2>
                                    <p className="text-sm text-on-surface-variant text-left">Add a new unit to the hospital inventory system.</p>
                                </div>
                                <div className="p-8 space-y-6 text-left">
                                    <div>
                                        <label className="block text-xs font-bold text-on-surface-variant uppercase mb-2">Ward Type</label>
                                        <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none">
                                            <option>General Medicine</option>
                                            <option>Critical Care (ICU)</option>
                                            <option>Pediatrics</option>
                                            <option>Maternity</option>
                                            <option>Surgical</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-on-surface-variant uppercase mb-2">Bed Number / ID</label>
                                        <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" placeholder="e.g. GM-305" type="text"/>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-on-surface-variant uppercase mb-2">Wing</label>
                                            <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" placeholder="North" type="text"/>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-on-surface-variant uppercase mb-2">Floor</label>
                                            <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" placeholder="Level 3" type="text"/>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 bg-surface-container-low flex justify-end gap-3">
                                    <button 
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-6 py-2.5 text-sm font-bold text-on-surface-variant hover:bg-white rounded-xl transition-all"
                                    >Cancel</button>
                                    <button 
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-8 py-2.5 bg-primary text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/20"
                                    >Confirm Registration</button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                {/* Floating Tonal Gradient */}
                <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#004983]/[0.02] to-transparent pointer-events-none z-0"></div>
            </div>
        </DashboardLayout>
    );
};

export default BedManagement;
