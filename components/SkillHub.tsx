'use client';

import { motion, Variants } from 'framer-motion';
import data from '@/data/resume.json';
import { Cpu, Code, Brain } from 'lucide-react';

const floating: Variants = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

export default function SkillHub() {
    const { ece, cse, selfLearned } = data.skills;

    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-purple-400 tracking-widest uppercase mb-2">The Tech Stack</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">Skill Hub</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* ECE Column */}
                    <motion.div
                        variants={floating}
                        animate="animate"
                        className="glass p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg flex flex-col items-center text-center"
                    >
                        <div className="mb-6 p-4 bg-blue-500/10 rounded-full text-blue-400 mx-auto">
                            <Cpu size={32} />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-6">Electronics (ECE)</h4>
                        <ul className="space-y-3 w-full">
                            {ece.map(skill => (
                                <li key={skill} className="py-2 border-b border-white/5 text-slate-300 last:border-0 hover:text-white transition-colors">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* CSE Column */}
                    <motion.div
                        variants={floating}
                        animate="animate"
                        transition={{ delay: 0.5 }}
                        className="glass p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg flex flex-col items-center text-center"
                    >
                        <div className="mb-6 p-4 bg-emerald-500/10 rounded-full text-emerald-400 mx-auto">
                            <Code size={32} />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-6">Computer Science</h4>
                        <ul className="space-y-3 w-full">
                            {cse.map(skill => (
                                <li key={skill} className="py-2 border-b border-white/5 text-slate-300 hover:text-white transition-colors">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Self-Learned Column */}
                    <motion.div
                        variants={floating}
                        animate="animate"
                        transition={{ delay: 1 }}
                        className="glass p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg flex flex-col items-center text-center"
                    >
                        <div className="mb-6 p-4 bg-purple-500/10 rounded-full text-purple-400 mx-auto">
                            <Brain size={32} />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-6">Innovation & AI</h4>
                        <ul className="space-y-3 w-full">
                            {selfLearned.map(skill => (
                                <li key={skill} className="py-2 border-b border-white/5 text-slate-300 hover:text-white transition-colors">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
