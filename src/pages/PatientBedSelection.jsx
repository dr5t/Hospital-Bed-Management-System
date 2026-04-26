import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { firebaseService } from '../services/firebaseService';
import { useAuth } from '../context/AuthContext';

const PatientBedSelection = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const hospital = location.state?.hospital || { id: 'h1', name: 'Uttaranchal University' };
    
    const [beds, setBeds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBed, setSelectedBed] = useState(null);
    const [isConfirming, setIsConfirming] = useState(false);

    useEffect(() => {
        const unsubscribe = firebaseService.getBeds(hospital.id, (data) => {
            setBeds(data.length > 0 ? data.filter(b => b.status === 'Available') : [
                { id: 'GM-302', ward: 'General Medicine', price: 1500, comfort: 'General Ward', status: 'Available' },
                { id: 'GM-304', ward: 'General Medicine', price: 1500, comfort: 'General Ward', status: 'Available' },
                { id: 'PV-501', ward: 'Private Wing', price: 5500, comfort: 'Private Room', status: 'Available' },
                { id: 'LX-101', ward: 'Luxury Wing', price: 12000, comfort: 'Luxury Suite', status: 'Available' },
            ]);
            setLoading(false);
        });
        return () => unsubscribe();
    }, [hospital.id]);

    const handleAdmit = async () => {
        if (!selectedBed) return;
        setIsConfirming(true);
        try {
            await firebaseService.admitPatient({
                patientId: user.uid,
                patientName: user.name,
                hospitalId: hospital.id,
                hospitalName: hospital.name,
                bedId: selectedBed.id,
                ward: selectedBed.ward,
                comfort: selectedBed.comfort,
                price: selectedBed.price,
                admittedAt: new Date().toISOString()
            });
            alert('Admission request submitted successfully! Redirecting to dashboard...');
            navigate('/dashboard');
        } catch (error) {
            console.error('Error admitting patient:', error);
            alert('Failed to submit admission request.');
        } finally {
            setIsConfirming(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-10">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 text-left">
                    <div>
                        <button 
                            onClick={() => navigate('/nearby')}
                            className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mb-6 hover:translate-x-[-4px] transition-transform"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            Back to Nearby
                        </button>
                        <h1 className="text-4xl font-extrabold text-primary tracking-tighter mb-2 font-headline uppercase">{hospital.name}</h1>
                        <p className="text-on-surface-variant font-medium text-sm">Select your preferred bed category and confirm enrollment.</p>
                    </div>
                    <div className="bg-white px-8 py-5 rounded-3xl shadow-xl shadow-blue-900/5 border border-outline-variant/10">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Available Units</p>
                        <p className="text-3xl font-black font-headline text-tertiary tracking-tighter">{beds.length}</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {loading ? (
                                Array.from({ length: 4 }).map((_, i) => (
                                    <div key={i} className="h-48 bg-surface-container animate-pulse rounded-[2.5rem]"></div>
                                ))
                            ) : beds.map((bed) => (
                                <motion.div
                                    key={bed.id}
                                    whileHover={{ y: -5 }}
                                    onClick={() => setSelectedBed(bed)}
                                    className={`cursor-pointer p-8 rounded-[2.5rem] border-2 transition-all text-left relative overflow-hidden ${
                                        selectedBed?.id === bed.id 
                                        ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/10' 
                                        : 'border-outline-variant/10 bg-white hover:border-primary/30'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedBed?.id === bed.id ? 'bg-primary text-white' : 'bg-surface-container text-primary'}`}>
                                            <span className="material-symbols-outlined text-2xl">bed</span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Per Day</p>
                                            <p className="text-2xl font-black font-headline text-on-surface tracking-tighter">₹{bed.price}</p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black font-headline text-primary tracking-tighter mb-1">{bed.id}</h3>
                                    <p className="text-sm font-bold text-on-surface">{bed.ward}</p>
                                    <div className="mt-4 inline-flex px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-lg text-[9px] font-black uppercase tracking-widest">
                                        {bed.comfort}
                                    </div>
                                    {selectedBed?.id === bed.id && (
                                        <div className="absolute -right-2 -bottom-2">
                                            <span className="material-symbols-outlined text-[100px] text-primary/5 rotate-[-15deg]">check_circle</span>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-outline-variant/10 text-left sticky top-10">
                            <h3 className="text-xl font-black font-headline text-primary mb-8 tracking-tight">Admission Summary</h3>
                            
                            {!selectedBed ? (
                                <div className="py-12 flex flex-col items-center justify-center text-center opacity-40">
                                    <span className="material-symbols-outlined text-5xl mb-4">clinical_notes</span>
                                    <p className="text-xs font-bold uppercase tracking-widest">Select a bed to proceed</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/5">
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3">Facility</p>
                                        <p className="font-bold text-on-surface">{hospital.name}</p>
                                    </div>
                                    <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/5">
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3">Unit & Category</p>
                                        <p className="font-bold text-on-surface">{selectedBed.id} • {selectedBed.comfort}</p>
                                    </div>
                                    <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                                        <div className="flex justify-between items-center">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-primary">Daily Rate</p>
                                            <p className="text-xl font-black font-headline text-primary">₹{selectedBed.price}</p>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <button 
                                            onClick={handleAdmit}
                                            disabled={isConfirming}
                                            className="w-full py-5 btn-neon-flow bg-primary text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
                                        >
                                            {isConfirming ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <>
                                                    Confirm Admission
                                                    <span className="material-symbols-outlined text-lg">verified_user</span>
                                                </>
                                            )}
                                        </button>
                                        <p className="text-[9px] text-on-surface-variant text-center mt-6 font-bold uppercase tracking-widest opacity-50 leading-relaxed">
                                            By confirming, you agree to the hospital's clinical protocols and financial policy.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientBedSelection;
