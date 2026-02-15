'use client';

import { motion } from 'framer-motion';
import data from '@/data/resume.json';

export default function Milestones() {
    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-cyan-400 tracking-widest uppercase mb-2">The Timeline</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">Milestones</h3>
                </div>

                <div className="relative space-y-12 flex flex-col items-center">
                    {/* Central Line */}
                    <div className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent left-1/2 -translate-x-1/2 hidden md:block"></div>

                    {data.milestones.map((milestone, i) => (
                        <div key={i} className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
                            {/* Dot */}
                            <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.5)] mb-6 border-4 border-black" />

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="glass p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/20 transition-all"
                            >
                                <h4 className="text-xl font-bold text-white mb-3">{milestone.title}</h4>
                                <p className="text-slate-400 leading-relaxed">{milestone.description}</p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
