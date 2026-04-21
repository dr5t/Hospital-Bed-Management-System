import React from 'react';
import { motion } from 'framer-motion';

const ChatBubble = ({ sender, role, time, message, isSelf, avatar }) => (
    <div className={`flex items-end gap-3 ${isSelf ? 'flex-row-reverse' : ''}`}>
        {!isSelf && (
            <img src={avatar} className="w-10 h-10 rounded-2xl object-cover bg-surface-container" alt={sender} />
        )}
        <div className={`max-w-[70%] space-y-1 ${isSelf ? 'items-end' : ''}`}>
            {!isSelf && (
                <div className="flex items-center gap-2 ml-1">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">{sender}</span>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-40">{role}</span>
                </div>
            )}
            <div className={`p-5 rounded-[1.5rem] text-sm font-medium leading-relaxed shadow-sm ${isSelf ? 'bg-primary text-white rounded-br-none' : 'bg-surface-container-low text-on-surface rounded-bl-none border border-outline-variant/10'}`}>
                {message}
            </div>
            <p className={`text-[9px] font-bold text-outline-variant uppercase tracking-widest px-2 ${isSelf ? 'text-right' : ''}`}>{time}</p>
        </div>
    </div>
);

const StaffChat = () => {
    return (
        <div className="max-w-7xl mx-auto h-[calc(100vh-12rem)] flex gap-8">

            <div className="w-80 flex flex-col gap-6 h-full">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-outline-variant/10 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-black font-headline text-primary tracking-tighter">Coordination</h2>
                        <button className="w-10 h-10 rounded-xl btn-neon-flow bg-primary/5 text-primary">
                             <span className="material-symbols-outlined text-xl">add_comment</span>
                        </button>
                    </div>

                    <div className="space-y-2 overflow-y-auto no-scrollbar flex-1">
                        {[
                            { name: 'On-Call: ICU A', msg: 'Patient PX-902 in transit...', time: '2m', active: true, icon: 'medical_services' },
                            { name: 'Surgical Team 4C', msg: 'Rehab unit cleared.', time: '14m', active: false, icon: 'orthopedics' },
                            { name: 'Emergency Broadcast', msg: 'Bed lockdown in effect.', time: '1h', active: false, icon: 'campaign' },
                            { name: 'Ward 2B Logistics', msg: 'Cleaning complete.', time: '2h', active: false, icon: 'clean_hands' },
                        ].map((channel, i) => (
                            <div key={i} className={`p-4 rounded-2xl flex items-center gap-4 transition-all cursor-pointer group ${channel.active ? 'bg-primary/5 border border-primary/20' : 'hover:bg-surface-container-low border border-transparent'}`}>
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${channel.active ? 'bg-primary text-white shadow-lg' : 'bg-surface-container text-on-surface-variant opacity-60'}`}>
                                    <span className="material-symbols-outlined">{channel.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <p className={`text-xs font-black truncate ${channel.active ? 'text-primary' : 'text-on-surface'}`}>{channel.name}</p>
                                        <span className="text-[9px] font-bold text-outline-variant">{channel.time}</span>
                                    </div>
                                    <p className="text-[10px] font-medium text-on-surface-variant truncate opacity-60">{channel.msg}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-outline-variant/10">
                        <div className="bg-surface-container rounded-2xl p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
                                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-on-surface uppercase tracking-widest">Protocol Sync</p>
                                <p className="text-[9px] font-bold text-tertiary uppercase tracking-widest">Optimized</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-outline-variant/10 flex flex-col overflow-hidden">

                <div className="px-10 py-6 border-b border-outline-variant/5 flex items-center justify-between bg-surface-container/30">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <div className="w-14 h-14 bg-primary-fixed rounded-2xl flex items-center justify-center text-on-primary-fixed-variant shadow-sm">
                                <span className="material-symbols-outlined text-3xl">medical_services</span>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-tertiary border-2 border-white rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-manrope font-black text-2xl text-primary tracking-tighter">On-Call: ICU A coordination</h3>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-[10px] font-black text-tertiary uppercase tracking-[0.2em]">Active Session</span>
                                <span className="w-1 h-1 bg-outline-variant rounded-full opacity-30"></span>
                                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">12 Participants</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-all">
                            <span className="material-symbols-outlined">call</span>
                        </button>
                        <button className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-all">
                            <span className="material-symbols-outlined">video_call</span>
                        </button>
                        <button className="w-12 h-12 rounded-xl btn-neon-flow bg-primary shadow-lg shadow-primary/20 text-white">
                             <span className="material-symbols-outlined">person_add</span>
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-10 space-y-10 no-scrollbar">
                    <div className="flex justify-center">
                        <span className="px-6 py-1.5 bg-surface-container-high rounded-full text-[9px] font-black text-on-surface-variant uppercase tracking-[0.3em]">Institutional Log Started Today</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-outline-variant opacity-40 py-20">
                        <span className="material-symbols-outlined text-6xl mb-2">forum</span>
                        <p className="text-sm font-bold uppercase tracking-widest">No active messages</p>
                    </div>
                </div>

                <div className="p-10 bg-surface-container/20 border-t border-outline-variant/10">
                    <div className="flex items-center gap-6 bg-white dark:bg-slate-800 rounded-2xl p-2 shadow-sm ring-1 ring-outline-variant/20 focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                        <button className="w-12 h-12 rounded-xl flex items-center justify-center text-outline-variant hover:text-primary transition-all">
                            <span className="material-symbols-outlined">attach_file</span>
                        </button>
                        <input className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium placeholder:text-outline/50" placeholder="Type coordinate message..." type="text" />
                        <div className="flex items-center gap-2">
                            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-outline-variant hover:text-primary transition-all">
                                <span className="material-symbols-outlined">sentiment_satisfied</span>
                            </button>
                            <button className="w-16 h-12 rounded-xl btn-neon-flow horizon-gradient text-white shadow-lg">
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffChat;
