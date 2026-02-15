'use client';

// import { motion } from 'framer-motion';
import { TrendingUp, Bot } from 'lucide-react';
import data from '@/data/resume.json';

export default function StrategicBento() {
    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-sm font-semibold text-cyan-400 tracking-widest uppercase mb-2">The Logic Layer</h2>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Strategic Bento</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Card A: Business Building */}
                    <div className="glass p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex flex-col justify-between min-h-[300px] hover:border-cyan-500/20 transition-colors text-center items-center">
                        <div>
                            <div className="bg-indigo-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-indigo-400 mx-auto">
                                <TrendingUp size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{data.strategies[0].title}</h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                {data.strategies[0].description}
                            </p>
                        </div>
                    </div>

                    {/* Card B: AI Workflow Architect */}
                    <div className="glass p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex flex-col justify-between min-h-[300px] hover:border-purple-500/20 transition-colors text-center items-center">
                        <div>
                            <div className="bg-purple-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-purple-400 mx-auto">
                                <Bot size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{data.strategies[1].title}</h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                {data.strategies[1].description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
