import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, content }) => (
    <div className="space-y-6">
        <h3 className="font-manrope font-black text-2xl text-primary tracking-tight flex items-center gap-4">
            <span className="w-1.5 h-8 bg-primary rounded-full"></span>
            {title}
        </h3>
        <p className="text-on-surface-variant font-medium text-base leading-relaxed opacity-70">
            {content}
        </p>
    </div>
);

const PrivacyTerms = () => {
    return (
        <div className="min-h-screen bg-surface-container py-20 px-6">
            <div className="max-w-4xl mx-auto">

                <div className="text-center mb-20 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-6 py-2 bg-primary/5 rounded-full border border-primary/10 mb-4"
                    >
                        <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Institutional Policy Control</span>
                    </motion.div>
                    <h1 className="font-manrope font-black text-6xl text-primary tracking-tighter leading-tight">Privacy & Terms of Institutional Use</h1>
                    <p className="text-on-surface-variant font-medium text-lg opacity-60">Last Updated: April 22, 2026 • System Version 4.2.0-ST</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-slate-900 rounded-[3rem] p-12 md:p-20 shadow-2xl shadow-blue-900/10 border border-outline-variant/10 space-y-16"
                >
                    <div className="p-8 bg-surface-container-low rounded-[1.5rem] border-l-8 border-tertiary">
                        <p className="text-sm font-bold text-on-surface-variant italic leading-relaxed">
                            "Clinical Horizon is an institutional-grade bed management and patient logistics platform. Access is restricted to authorized medical personnel and administrative staff. By utilizing this system, you agree to comply with all HIPAA regulations and institutional security protocols."
                        </p>
                    </div>

                    <Section
                        title="Institutional Data Harvesting"
                        content="Clinical Horizon collects real-time diagnostic telemetry, ward occupancy metrics, and clinician activity logs to optimize healthcare delivery. All data is encrypted at rest using AES-256 standards and processed within the secure hospital network infrastructure."
                    />

                    <Section
                        title="HIPAA & PII Compliance"
                        content="Personally Identifiable Information (PII) and Protected Health Information (PHI) are handled with the highest level of institutional security. Our system undergoes monthly third-party forensic audits to ensure zero leakage across the diagnostic telemetry stack."
                    />

                    <Section
                        title="Patient Consent & Data Ownership (DPDP Act Compliance)"
                        content="In accordance with the Digital Personal Data Protection (DPDP) Act, explicit patient consent is digitally recorded before processing any personal health data. Patients retain the right to revoke consent at any time. All admissions staff are required to verbally explain data usage rights."
                    />

                    <Section
                        title="Institutional Policies & Code of Conduct"
                        content="All medical officers, staff personnel, and administrators must adhere to the Clinical Horizon Code of Conduct. Deliberate misreporting of ward capacity or unauthorized retrieval of case studies constitutes a gross violation of employment terms."
                    />

                    <Section
                        title="Telemetry Sharing & Cross-Hospital Directives"
                        content="De-identified capacity metrics may be shared with regional healthcare coordination centers in Uttarakhand (e.g., Doon network integration) during emergency mass-casualty events to ensure optimal patient distribution across the institutional network."
                    />

                    <div className="pt-16 border-t border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                                <span className="material-symbols-outlined text-2xl">verified</span>
                            </div>
                            <div>
                                <p className="font-manrope font-black text-lg text-primary tracking-tight">System Certified</p>
                                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">Compliance ID: CH-PROTO-8842</p>
                            </div>
                        </div>
                        <button
                            onClick={() => window.print()}
                            className="btn-neon-flow px-10 py-4 bg-surface-container-high rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-primary shadow-sm flex items-center gap-3"
                        >
                            <span className="material-symbols-outlined text-lg">print</span>
                            Print Digital Policy
                        </button>
                    </div>
                </motion.div>

                <div className="mt-16 text-center">
                    <button
                        onClick={() => window.history.back()}
                        className="btn-neon-flow p-4 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 mx-auto"
                    >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Return to Institutional Hub
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrivacyTerms;
