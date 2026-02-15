'use client';

import { motion } from 'framer-motion';
import { Download, Cpu, Lightbulb, Zap } from 'lucide-react';

export default function Navbar() {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
        >
            <div className="flex items-center gap-1">
                <button 
                    onClick={() => scrollToSection('skills')}
                    className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all relative group"
                    aria-label="Skills"
                >
                    <Cpu size={20} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Skills</span>
                </button>
                <button 
                    onClick={() => scrollToSection('innovation')}
                    className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all relative group"
                    aria-label="Innovation"
                >
                    <Lightbulb size={20} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Projects</span>
                </button>
                <button 
                    onClick={() => scrollToSection('strategy')}
                    className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all relative group"
                    aria-label="Strategy"
                >
                    <Zap size={20} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Strategy</span>
                </button>
            </div>

            <div className="w-px h-6 bg-white/10 mx-1" />

            <a 
                href="/resume.pdf" // Ensure this file exists in public/ or update path
                download
                className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
            >
                <span>Resume</span>
                <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
        </motion.nav>
    );
}
