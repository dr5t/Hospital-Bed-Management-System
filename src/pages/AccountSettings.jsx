import React from 'react';
import { motion } from 'framer-motion';

const SettingGroup = ({ title, children }) => (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-outline-variant/10">
        <h3 className="font-manrope font-black text-xl text-primary mb-8 tracking-tight flex items-center gap-3">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            {title}
        </h3>
        <div className="space-y-8">
            {children}
        </div>
    </div>
);

const SettingRow = ({ label, description, children, icon }) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-outline-variant/5 last:border-0 last:pb-0">
        <div className="flex items-start gap-4 flex-1">
            <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <div>
                <p className="font-headline font-bold text-on-surface text-sm tracking-tight">{label}</p>
                <p className="text-xs text-on-surface-variant font-medium mt-0.5 opacity-70 leading-relaxed">{description}</p>
            </div>
        </div>
        <div className="flex items-center gap-4 shrink-0">
            {children}
        </div>
    </div>
);

const AccountSettings = () => {
    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            {/* Header Hero */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-surface-container rounded-3xl p-10 border border-outline-variant/10 shadow-sm relative overflow-hidden">
                <div className="flex items-center gap-8 relative z-10">
                    <div className="relative group cursor-pointer hover:scale-105 transition-transform duration-500">
                        <img 
                            className="w-24 h-24 rounded-[2rem] object-cover ring-4 ring-white shadow-2xl" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ_CCMQnndY2fyzB2-0m5pZ-EZXI2_Va3VT7k6PDI__zs27hbLGi0UtMwmFNh8XVDYbO_Kp4LJ3GdwcHCWbzLqvogyspcxF8L0SaFohR-BYSoaRNwsUqFrozN2scXhYadymPsIv0Mvc89HjKY0jZUhPMRYu7rfgDDudTz-HBJHeevqk1sFRfrNg3bxQggJ5fyobF15eWDB5WuXQPerXYUdsjdiWFBXlKcvjVG_VRrKg1zbuqIGXJ08uCLcFxgTBUJJ9yBSk8ncNDSj" 
                            alt="Profile" 
                        />
                        <div className="absolute inset-0 bg-primary/20 rounded-[2rem] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-[2px]">
                            <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-manrope font-black text-3xl text-primary tracking-tighter">Clinical Account Hub</h2>
                        <div className="flex items-center gap-4 mt-2">
                            <span className="px-4 py-1.5 bg-tertiary-fixed text-tertiary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg shadow-sm">Super Admin Status</span>
                            <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest opacity-60">ID: CF-0001842</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4 relative z-10">
                    <button className="px-8 py-3.5 bg-white text-primary rounded-2xl text-[10px] font-black uppercase tracking-widest border border-primary/10 shadow-sm hover:translate-y-[-2px] active:scale-95 transition-all">Export Preferences</button>
                    <button className="px-10 py-3.5 horizon-gradient text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">Save Changes</button>
                </div>
                <span className="material-symbols-outlined absolute -right-10 -bottom-10 text-[200px] text-primary/5 rotate-[-15deg] select-none" style={{ fontVariationSettings: "'FILL' 1" }}>manage_accounts</span>
            </div>

            {/* Profile Information Settings */}
            <SettingGroup title="Institutional Identity">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Full Legal Name</label>
                        <input className="w-full bg-surface-container-low border-none rounded-2xl p-5 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all focus:bg-white" type="text" defaultValue="Dr. Shauryam Tiwaram" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] ml-1">Professional Email</label>
                        <input className="w-full bg-surface-container-low border-none rounded-2xl p-5 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all focus:bg-white" type="email" defaultValue="st@clinicalhorizon.gov" />
                    </div>
                </div>
                <SettingRow 
                    icon="face_retouching_natural"
                    label="Biometric Verification" 
                    description="Enable FaceID or Fingerprint login for seamless institutional access on mobile devices."
                >
                    <div className="w-14 h-8 bg-primary rounded-full relative cursor-pointer shadow-inner shadow-black/10">
                        <div className="absolute top-1 right-1 w-6 h-6 bg-white rounded-full shadow-md"></div>
                    </div>
                </SettingRow>
            </SettingGroup>

            {/* Security & Access */}
            <SettingGroup title="Security & Authentication">
                <SettingRow 
                    icon="lock_reset"
                    label="Credential Recovery" 
                    description="Last reset on Oct 14, 2023. We recommend rotating clinical credentials every 90 days for compliance."
                >
                    <button className="text-primary font-black text-[10px] uppercase tracking-[0.2em] px-6 py-2.5 bg-primary/5 rounded-xl hover:bg-primary hover:text-white transition-all">Reset Password</button>
                </SettingRow>
                <SettingRow 
                    icon="shield_person"
                    label="Multi-Factor Auth (MFA)" 
                    description="Authentication required via Google Authenticator for every external terminal login."
                >
                     <span className="px-4 py-1.5 bg-primary-container text-primary text-[9px] font-black uppercase tracking-widest rounded-lg border border-primary/10">Active & Configured</span>
                </SettingRow>
                <SettingRow 
                    icon="devices_other"
                    label="Active Terminal Sessions" 
                    description="You are currently signed into 3 institutional terminals including this portal."
                >
                    <button className="text-error font-black text-[10px] uppercase tracking-[0.2em] px-6 py-2.5 border-2 border-dashed border-error/20 rounded-xl hover:bg-error/5 transition-all">Revoke All</button>
                </SettingRow>
            </SettingGroup>

            {/* Clinical Preferences */}
            <SettingGroup title="Clinical UX Configuration">
                <SettingRow 
                    icon="dark_mode"
                    label="Institutional Dark Mode" 
                    description="Optimize the diagnostic interface for low-light clinical environments."
                >
                    <div className="flex bg-surface-container-low p-1.5 rounded-2xl shadow-inner ring-1 ring-outline-variant/10">
                        <button className="px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-primary hover:bg-white transition-all">Light</button>
                        <button className="px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20">Dark</button>
                    </div>
                </SettingRow>
                <SettingRow 
                    icon="notifications_active"
                    label="Push Notifications" 
                    description="Get real-time alerts for bed assignments, threshold breaches, and administrative approvals."
                >
                      <div className="w-14 h-8 bg-surface-container-highest rounded-full relative cursor-pointer shadow-inner">
                        <div className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"></div>
                    </div>
                </SettingRow>
                <SettingRow 
                    icon="translate"
                    label="Standard Interface Language" 
                    description="Choose the primary language for clinical reports and institutional dashboards."
                >
                    <select className="bg-surface-container-low border-none rounded-2xl p-3 text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-primary/20 appearance-none min-w-[160px]">
                        <option>English (Institutional)</option>
                        <option>Spanish (ES-MX)</option>
                        <option>French (FR-CA)</option>
                    </select>
                </SettingRow>
            </SettingGroup>

            {/* Danger Zone */}
            <div className="bg-error-container/10 border-2 border-dashed border-error/20 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 group hover:bg-error-container/20 transition-colors">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-error/10 flex items-center justify-center text-error group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>running_with_errors</span>
                    </div>
                    <div>
                        <h4 className="font-manrope font-black text-xl text-error tracking-tight">Deactivate Professional Account</h4>
                        <p className="text-xs text-error font-medium opacity-60 max-w-sm leading-relaxed">This action will immediately revoke your institutional credentials and log you out of all clinical terminals. This cannot be undone.</p>
                    </div>
                </div>
                <button className="px-10 py-4 bg-error text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-error/20 transition-all hover:translate-y-[-2px] active:scale-95">Deactivate Profile</button>
            </div>
        </div>
    );
};

export default AccountSettings;
