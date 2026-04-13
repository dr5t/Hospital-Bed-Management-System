import React from 'react';
import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdmissionsHistory = () => {
    const occupancyData = {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
        datasets: [
            {
                label: 'Admissions',
                data: [42, 38, 55, 68, 82, 75, 48],
                borderColor: '#004983',
                backgroundColor: 'rgba(0, 73, 131, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#ffffff',
                pointBorderWidth: 3,
            },
            {
                label: 'Discharges',
                data: [30, 32, 45, 60, 58, 65, 52],
                borderColor: '#006874',
                backgroundColor: 'rgba(0, 104, 116, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#ffffff',
                pointBorderWidth: 3,
            }
        ],
    };

    const departmentData = {
        labels: ['ICU', 'Emergency', 'Surgery', 'Pediatrics', 'Oncology', 'Cardiac'],
        datasets: [
            {
                label: 'Occupancy %',
                data: [94, 88, 72, 65, 81, 78],
                backgroundColor: [
                    'rgba(186, 26, 26, 0.8)',
                    'rgba(0, 73, 131, 0.8)',
                    'rgba(0, 104, 116, 0.8)',
                    'rgba(81, 96, 111, 0.8)',
                    'rgba(0, 73, 131, 0.6)',
                    'rgba(0, 104, 116, 0.6)',
                ],
                borderRadius: 12,
            }
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#ffffff',
                titleColor: '#004983',
                bodyColor: '#191c1e',
                borderColor: 'rgba(0, 73, 131, 0.1)',
                borderWidth: 1,
                padding: 12,
                cornerRadius: 12,
                titleFont: { family: 'Manrope', weight: 'bold' },
                bodyFont: { family: 'Inter' }
            }
        },
        scales: {
            x: { grid: { display: false }, ticks: { font: { family: 'Inter', weight: 'bold', size: 10 } } },
            y: { grid: { color: 'rgba(0, 0, 0, 0.05)' }, ticks: { font: { family: 'Inter', weight: 'bold', size: 10 } } }
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Header with Perspective */}
            <div className="flex items-end justify-between">
                <div>
                    <span className="text-primary font-bold tracking-[0.4em] text-[10px] uppercase ml-1">Analytical Core</span>
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface mt-2">Admissions Analytics</h1>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-3 bg-white dark:bg-slate-900 border border-outline-variant/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-primary shadow-sm flex items-center gap-2 hover:bg-primary hover:text-white transition-all">
                        <span className="material-symbols-outlined text-lg">download</span>
                        Export Report
                    </button>
                    <div className="flex bg-surface-container-high p-1 rounded-2xl">
                        <button className="px-6 py-2.5 rounded-xl bg-white shadow-sm text-[10px] font-black uppercase tracking-widest text-primary">Live</button>
                        <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">24H</button>
                        <button className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">7D</button>
                    </div>
                </div>
            </div>

            {/* Top KPI Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { label: 'Total Admissions', value: '1,284', grow: '+12%', icon: 'login', color: 'text-primary' },
                    { label: 'Avg. Stay Duration', value: '4.2d', grow: '-0.4d', icon: 'schedule', color: 'text-tertiary' },
                    { label: 'Critical Capacity', value: '18%', grow: 'Stable', icon: 'emergency', color: 'text-error' },
                    { label: 'Historical High', value: '98%', grow: 'Oct 23', icon: 'trending_up', color: 'text-secondary' }
                ].map((kpi, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-sm border border-outline-variant/10 group hover:shadow-xl transition-all"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-white transition-all">
                                <span className="material-symbols-outlined">{kpi.icon}</span>
                            </div>
                            <span className={`text-[10px] font-black ${kpi.grow.startsWith('+') ? 'text-tertiary' : kpi.grow.startsWith('-') ? 'text-primary' : 'text-outline-variant'} uppercase tracking-widest`}>{kpi.grow}</span>
                        </div>
                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60 mb-2">{kpi.label}</p>
                        <p className={`text-4xl font-black font-headline tracking-tighter ${kpi.color}`}>{kpi.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Main Analytical Section */}
            <div className="grid grid-cols-12 gap-8">
                {/* Occupancy Trends (Large Chart) */}
                <div className="col-span-12 lg:col-span-8 bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black font-headline tracking-tight text-on-surface">Flow Dynamics</h2>
                            <p className="text-xs font-medium text-on-surface-variant opacity-60 mt-1">Real-time comparison of patient ingress vs egress</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary"></div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Admissions</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-tertiary"></div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Discharges</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <Line data={occupancyData} options={chartOptions} />
                    </div>
                </div>

                {/* Departmental Loading (Secondary Chart) */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
                    <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10 flex-1">
                        <h2 className="text-xl font-black font-headline tracking-tight text-on-surface mb-8">Capacity by Ward</h2>
                        <div className="h-[300px]">
                            <Bar data={departmentData} options={chartOptions} />
                        </div>
                    </div>

                    <div className="bg-primary p-10 rounded-[3rem] shadow-2xl shadow-primary/20 text-white relative overflow-hidden group">
                        <div className="relative z-10">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">AI Forecast</span>
                            <h3 className="text-2xl font-black font-headline mt-2 leading-tight">Patient surge predicted in 4 hours</h3>
                            <p className="text-sm mt-4 opacity-70 leading-relaxed font-medium">Historical patterns suggest a 15% increase in respiratory admissions tonight.</p>
                            <button className="mt-8 px-8 py-3 bg-white text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">Prepare Units</button>
                        </div>
                        <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/5 text-9xl group-hover:scale-110 transition-transform">auto_graph</span>
                    </div>
                </div>
            </div>

            {/* Historical Log Table */}
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-sm border border-outline-variant/10">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-black font-headline tracking-tight">Access Recent History</h2>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
                        <input className="w-80 h-12 pl-12 pr-4 bg-surface-container-low border-none rounded-2xl text-xs font-bold uppercase tracking-widest focus:ring-4 focus:ring-primary/10 transition-all" placeholder="Filter by patient name..." type="text" />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-outline-variant/5">
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Patient</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Ward</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Admitted</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Discharged</th>
                                <th className="pb-6 text-left text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Insurance Status</th>
                                <th className="pb-6 text-right text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {[
                                { name: 'Elena Rodriguez', ward: 'ICU-A', adm: 'Oct 12, 10:45', dis: 'In Session', status: 'VERIFIED', color: 'text-tertiary' },
                                { name: 'Samuel Thompson', ward: 'GEN-4B', adm: 'Oct 10, 09:15', dis: 'Oct 12, 14:20', status: 'PENDING', color: 'text-primary' },
                                { name: 'Marcus Vane', ward: 'Surg-2C', adm: 'Oct 11, 23:40', dis: 'Oct 12, 16:30', status: 'VERIFIED', color: 'text-tertiary' },
                                { name: 'Lila Thorne', ward: 'Card-3B', adm: 'Oct 09, 14:00', dis: 'In Session', status: 'FAILED', color: 'text-error' },
                            ].map((row, i) => (
                                <tr key={i} className="group hover:bg-surface-container/30 transition-all">
                                    <td className="py-6 px-4">
                                        <p className="font-bold underline text-primary cursor-pointer decoration-2 underline-offset-4">{row.name}</p>
                                    </td>
                                    <td className="py-6 px-4 font-black text-[10px] uppercase tracking-widest text-on-surface-variant">{row.ward}</td>
                                    <td className="py-6 px-4 font-medium text-sm text-on-surface-variant">{row.adm}</td>
                                    <td className="py-6 px-4 font-medium text-sm text-tertiary">{row.dis}</td>
                                    <td className="py-6 px-4">
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${row.color}`}>{row.status}</span>
                                    </td>
                                    <td className="py-6 px-4 text-right">
                                        <button className="p-2 hover:bg-surface-container rounded-lg transition-all text-on-surface-variant">
                                            <span className="material-symbols-outlined">more_horiz</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdmissionsHistory;
