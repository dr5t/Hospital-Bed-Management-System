import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';

const BedManagement = () => {
    const { user } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [beds, setBeds] = useState([]);
    const [loading, setLoading] = useState(false);
    const [newBed, setNewBed] = useState({
        id: '',
        ward: 'General Medicine',
        price: '',
        comfort: 'General Ward'
    });

    useEffect(() => {
        if (!user?.hospitalId) return;
        const unsubscribe = firebaseService.getBeds(user.hospitalId, (data) => {
            setBeds(data.length > 0 ? data : [
                { id: 'GM-302', ward: 'General Medicine', sub: 'North Wing, Level 3', status: 'Available', color: 'bg-tertiary-fixed text-on-tertiary-fixed-variant', price: 1500, comfort: 'General' },
                { id: 'ICU-108', ward: 'Critical Care (ICU)', sub: 'East Wing, Level 1', status: 'Occupied', color: 'bg-error-container text-error', price: 8500, comfort: 'Private' },
            ]);
        });
        return () => unsubscribe();
    }, [user]);

    const handleSaveBed = async () => {
        if (!newBed.id || !newBed.price) {
            alert('Please fill in all mandatory fields.');
            return;
        }
        setLoading(true);
        try {
            await firebaseService.addBed({
                ...newBed,
                hospitalId: user.hospitalId,
                status: 'Available',
                color: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
                price: Number(newBed.price)
            });
            setIsModalOpen(false);
            setNewBed({ id: '', ward: 'General Medicine', price: '', comfort: 'General Ward' });
        } catch (error) {
            console.error('Error adding bed:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto">

                <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 text-left">
                    <div>
                        <h1 className="text-3xl font-extrabold font-headline tracking-tight text-primary">Ward Inventory</h1>
                        <p className="text-on-surface-variant font-medium text-sm mt-1">Real-time occupancy and maintenance monitoring.</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="h-12 px-8 btn-neon-flow bg-primary text-white rounded-xl shadow-lg shadow-primary/20"
                        >
                            <span className="material-symbols-outlined text-[20px]">add</span>
                            Register New Bed
                        </button>
                    </div>
                </header>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 flex items-center gap-6 text-left transition-all hover:scale-[1.02]">
                        <div className="bg-primary/10 p-4 rounded-2xl shadow-sm">
                            <span className="material-symbols-outlined text-primary text-3xl">bed</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-1">Total Inventory</p>
                            <h3 className="text-3xl font-black font-headline text-on-surface tracking-tighter">{beds.length + 580}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 flex items-center gap-6 text-left transition-all hover:scale-[1.02]">
                        <div className="bg-tertiary/10 p-4 rounded-2xl shadow-sm">
                            <span className="material-symbols-outlined text-tertiary text-3xl">check_circle</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-1">Available Now</p>
                            <h3 className="text-3xl font-black font-headline text-tertiary tracking-tighter">{beds.filter(b => b.status === 'Available').length + 140}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-[2.5rem] border border-outline-variant/10 shadow-xl shadow-blue-900/5 flex items-center gap-6 text-left transition-all hover:scale-[1.02]">
                        <div className="bg-error/10 p-4 rounded-2xl shadow-sm">
                            <span className="material-symbols-outlined text-error text-3xl">build</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-1">Maintenance</p>
                            <h3 className="text-3xl font-black font-headline text-error tracking-tighter">14</h3>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

                    <div className="xl:col-span-3 bg-white/70 backdrop-blur-md rounded-[3rem] p-10 shadow-xl shadow-blue-900/5 border border-white/60 text-left">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-2xl font-black font-headline text-primary tracking-tight">Live Inventory Matrix</h2>
                            <div className="flex gap-3">
                                <button className="px-5 py-2 btn-neon-flow bg-white text-[10px] rounded-xl border border-outline-variant/10 shadow-sm">Filters</button>
                                <button className="px-5 py-2 btn-neon-flow bg-white text-[10px] rounded-xl border border-outline-variant/10 shadow-sm">Export CSV</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-separate border-spacing-y-4">
                                <thead>
                                    <tr className="text-outline text-[10px] font-black uppercase tracking-[0.2em]">
                                        <th className="px-8 pb-2">Unit ID</th>
                                        <th className="px-8 pb-2">Ward / Comfort</th>
                                        <th className="px-8 pb-2">Price / Day</th>
                                        <th className="px-8 pb-2">Status</th>
                                        <th className="px-8 pb-2 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {beds.map((bed, i) => (
                                        <tr key={i} className="bg-white/80 group hover:shadow-2xl hover:scale-[1.01] transition-all cursor-pointer">
                                            <td className="px-8 py-6 rounded-l-[2rem] border-y border-l border-outline-variant/10">
                                                <div className="font-headline font-black text-xl text-primary tracking-tighter">{bed.id}</div>
                                            </td>
                                            <td className="px-8 py-6 border-y border-outline-variant/10">
                                                <div className="text-sm font-bold text-on-surface">{bed.ward}</div>
                                                <div className="text-[10px] font-bold text-primary uppercase tracking-wider">{bed.comfort}</div>
                                            </td>
                                            <td className="px-8 py-6 border-y border-outline-variant/10">
                                                <div className="text-lg font-black text-on-surface">₹{bed.price}</div>
                                            </td>
                                            <td className="px-8 py-6 border-y border-outline-variant/10">
                                                <span className={`${bed.color} px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-transparent shadow-sm`}>
                                                    {bed.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 rounded-r-[2rem] border-y border-r border-outline-variant/10 text-right">
                                                <button className="text-primary hover:bg-primary/5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all">Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="xl:col-span-1 space-y-8">

                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white/40 text-left">
                            <h4 className="text-xs font-black font-headline text-primary mb-8 uppercase tracking-[0.25em] opacity-80">Ward Saturation</h4>
                            <div className="space-y-8">
                                {[
                                    { name: 'General Medicine', val: 84, color: 'bg-primary' },
                                    { name: 'Critical Care', val: 92, color: 'bg-error' },
                                    { name: 'Maternity', val: 45, color: 'bg-tertiary' },
                                ].map((ward, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-[11px] font-bold mb-2 uppercase tracking-wide opacity-70">
                                            <span>{ward.name}</span>
                                            <span className="text-on-surface">{ward.val}%</span>
                                        </div>
                                        <div className="w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden shadow-inner border border-outline-variant/5">
                                            <div className={`h-full ${ward.color} rounded-full transition-all duration-1000 shadow-sm`} style={{ width: `${ward.val}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[2.5rem] p-10 bg-error/5 border border-error/10 text-left group">
                            <div className="relative z-10">
                                <span className="material-symbols-outlined text-error mb-4 text-3xl scale-110 block" style={{ fontVariationSettings: "'FILL' 1" }}>engineering</span>
                                <h4 className="text-xl font-black font-headline text-error mb-2 tracking-tight">Maintenance Alert</h4>
                                <p className="text-xs text-on-error-container font-medium leading-relaxed mb-6">
                                    4 beds in North Wing have overdue safety inspections.
                                </p>
                                <button className="w-full py-4 btn-neon-flow bg-error text-white rounded-[1.25rem] shadow-lg shadow-error/20">
                                    Schedule Audit
                                </button>
                            </div>
                            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-error/5 rounded-full blur-[60px] group-hover:scale-125 transition-transform duration-700"></div>
                        </div>

                        <div className="bg-primary p-10 rounded-[2.5rem] shadow-2xl shadow-primary/20 text-white text-left relative overflow-hidden group">
                           <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
                           <h4 className="text-[10px] font-black font-headline text-on-primary-container mb-6 uppercase tracking-[0.25em] opacity-80">Shift Authority</h4>
                           <div className="flex items-center gap-4 relative z-10">
                                <div className="w-14 h-14 bg-white/20 rounded-2xl border-2 border-white/20 flex items-center justify-center text-white shadow-xl group-hover:border-white/40 transition-all">
                                    <span className="material-symbols-outlined text-[28px]">local_hospital</span>
                                </div>
                                <div>
                                    <p className="text-sm font-black font-headline leading-tight">Dr. Julian Vance</p>
                                    <p className="text-[10px] font-bold text-on-primary-container/80 uppercase tracking-widest mt-1">Chief Admin</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-on-surface/40 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 border border-white/60 text-left"
                        >
                            <div className="p-10 border-b border-outline-variant/10 text-left">
                                <h2 className="text-3xl font-black font-headline text-primary tracking-tighter">Register New Bed</h2>
                                <p className="text-sm text-on-surface-variant font-medium mt-1">Add a new unit to the clinical infrastructure.</p>
                            </div>
                            <div className="p-10 space-y-8">
                                <div>
                                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 opacity-70">Ward Classification</label>
                                    <select 
                                        className="w-full bg-[#f3f4f5] border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary appearance-none"
                                        value={newBed.ward}
                                        onChange={(e) => setNewBed({...newBed, ward: e.target.value})}
                                    >
                                        <option>General Medicine</option>
                                        <option>Critical Care (ICU)</option>
                                        <option>Pediatrics</option>
                                        <option>Maternity</option>
                                        <option>Surgical</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 opacity-70">Unified ID</label>
                                    <input 
                                        className="w-full bg-[#f3f4f5] border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary placeholder:text-outline/40" 
                                        placeholder="e.g. GM-305" 
                                        type="text"
                                        value={newBed.id}
                                        onChange={(e) => setNewBed({...newBed, id: e.target.value})}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 opacity-70">Price (₹/Day)</label>
                                        <input 
                                            className="w-full bg-[#f3f4f5] border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary placeholder:text-outline/40" 
                                            placeholder="e.g. 5000" 
                                            type="number"
                                            value={newBed.price}
                                            onChange={(e) => setNewBed({...newBed, price: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 opacity-70">Comfort Level</label>
                                        <select 
                                            className="w-full bg-[#f3f4f5] border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary appearance-none"
                                            value={newBed.comfort}
                                            onChange={(e) => setNewBed({...newBed, comfort: e.target.value})}
                                        >
                                            <option>General Ward</option>
                                            <option>Semi-Private</option>
                                            <option>Private Room</option>
                                            <option>Luxury Suite</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="p-10 bg-[#f8f9fa] flex justify-end gap-4 border-t border-outline-variant/10">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-8 py-3 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:bg-white rounded-2xl transition-all shadow-sm"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleSaveBed}
                                    disabled={loading}
                                    className="px-10 py-4 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center gap-2"
                                >
                                    {loading ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : null}
                                    Confirm Unit
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
};

export default BedManagement;
