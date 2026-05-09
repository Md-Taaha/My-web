'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, Cpu, Download, Home, Mail, Route, Sparkles } from 'lucide-react';
import data from '@/data/resume.json';

const resumePath = "/Technical Resume.pdf";

const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: BriefcaseBusiness },
    { id: 'why-me', label: 'Why Me', icon: Sparkles },
    { id: 'milestones', label: 'Journey', icon: Route },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('home');

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        const sections = navItems
            .map((item) => document.getElementById(item.id))
            .filter(Boolean) as HTMLElement[];

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible?.target.id) {
                    setActiveSection(visible.target.id);
                }
            },
            { rootMargin: '-22% 0px -58% 0px', threshold: [0.15, 0.35, 0.6] }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-3 left-1/2 z-50 flex w-[calc(100%-1rem)] max-w-max -translate-x-1/2 items-center gap-1.5 rounded-[4px] border border-[#6ee7f9]/20 bg-[#061018]/86 p-1.5 font-[family-name:var(--font-data-tech)] shadow-[0_18px_70px_rgba(0,0,0,0.34),0_0_36px_rgba(103,232,249,0.06)] backdrop-blur-xl sm:top-5 sm:gap-2"
        >
            <div className="flex min-w-0 items-center gap-1">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`group relative inline-flex items-center gap-2 rounded-[4px] p-2.5 text-xs font-black uppercase transition-all hover:bg-[#6ee7f9]/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6ee7f9] sm:px-3 ${activeSection === item.id ? 'bg-[#6ee7f9]/10 text-[#cffafe] shadow-[0_0_24px_rgba(103,232,249,0.14)]' : 'text-slate-400'}`}
                            aria-label={item.label}
                            aria-current={activeSection === item.id ? 'page' : undefined}
                        >
                            <Icon size={18} />
                            <span className="hidden text-xs font-bold lg:inline">
                                {item.label}
                            </span>
                            <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-[4px] border border-[#6ee7f9]/20 bg-[#07111b] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl transition-all group-hover:translate-y-0.5 group-hover:opacity-100 lg:hidden">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            <a
                href={resumePath}
                download="Mohamed_Taaha_Resume.pdf"
                className="resume-command group flex items-center gap-2 overflow-hidden rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/8 px-2.5 py-2.5 text-xs font-black uppercase text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#6ee7f9]/55 hover:bg-[#6ee7f9]/12 active:scale-95 sm:px-4"
            >
                <span className="relative z-10 hidden md:inline">Resume</span>
                <Download size={16} className="relative z-10 transition-transform group-hover:-translate-y-0.5" />
            </a>

            <a 
                href={`mailto:${data.profile.email}`}
                className="group flex items-center gap-2 rounded-[4px] bg-[#6ee7f9] px-2.5 py-2.5 text-xs font-black uppercase text-slate-950 shadow-[0_0_32px_rgba(103,232,249,0.18)] transition-all hover:-translate-y-0.5 hover:bg-white active:scale-95 sm:px-4"
            >
                <span className="hidden sm:inline">Contact</span>
                <Mail size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            </a>
        </motion.nav>
    );
}
