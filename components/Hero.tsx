'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import data from '@/data/resume.json';
import { ArrowDown, ArrowRight, Code, Cpu, Download, Github, Linkedin, Mail, MapPin, Phone, Sparkles, Terminal } from 'lucide-react';

const resumePath = "/Technical Resume.pdf";

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 95]);
    const opacity = useTransform(scrollY, [0, 440], [1, 0.15]);
    const scale = useTransform(scrollY, [0, 500], [1, 0.96]);
    const blur = useTransform(scrollY, [0, 430], ["0px", "6px"]);

    const socialLinks = [
        {
            icon: <Github size={20} />,
            href: data.profile.links.github,
            label: "GitHub",
        },
        {
            icon: <Linkedin size={20} />,
            href: data.profile.links.linkedin,
            label: "LinkedIn",
        },
        {
            icon: <Code size={20} />,
            href: data.profile.links.hackerrank,
            label: "HackerRank",
        },
        {
            icon: <Terminal size={20} />,
            href: data.profile.links.codechef,
            label: "CodeChef",
        },
    ];

    return (
        <motion.section
            id="home"
            style={{ y, opacity, scale, filter: blur }}
            className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden px-3 pb-20 pt-28 sm:px-4 sm:pt-32"
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]"
            >
                <motion.div className="max-w-3xl" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                    <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-2 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase text-[#cffafe] shadow-[0_0_32px_rgba(103,232,249,0.12)]">
                        <Sparkles size={16} className="shrink-0" />
                        {data.profile.title} at {data.profile.university}
                    </div>

                    <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.98] tracking-[3px] text-white sm:text-6xl lg:text-7xl">
                        Hardware thinking. AI-speed execution.
                    </h1>

                    <a
                        href={resumePath}
                        download="Mohamed_Taaha_Resume.pdf"
                        className="resume-command mt-6 inline-flex items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-[#6ee7f9]/55 bg-[#6ee7f9]/10 px-5 py-3 font-[family-name:var(--font-data-tech)] text-sm font-black uppercase text-[#ecfeff] shadow-[0_20px_70px_rgba(103,232,249,0.16)] transition-all hover:-translate-y-1 hover:border-[#6ee7f9] hover:bg-[#6ee7f9]/18 hover:text-white"
                    >
                        <span className="relative z-10">$ download_resume</span>
                        <Download size={18} className="relative z-10" />
                    </a>

                    <p className="mt-6 max-w-2xl text-lg font-light leading-8 text-slate-200 sm:text-xl">
                        I build embedded systems, IoT prototypes, and AI workflows that solve practical problems with engineering discipline and product clarity.
                    </p>

                    <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                        ECE student focused on ESP32, sensing systems, automation, and useful product experiences.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#projects"
                            className="group inline-flex items-center justify-center gap-2 rounded-[4px] bg-gradient-to-r from-[#6ee7f9] to-[#34d399] px-5 py-3 font-[family-name:var(--font-data-tech)] text-sm font-black uppercase text-slate-950 shadow-[0_20px_70px_rgba(103,232,249,0.18)] transition-all hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_90px_rgba(103,232,249,0.24)]"
                        >
                            View My Work
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </a>
                        <a
                            href={`mailto:${data.profile.email}`}
                            className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#34d399]/25 bg-white/5 px-5 py-3 font-[family-name:var(--font-data-tech)] text-sm font-black uppercase text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:-translate-y-1 hover:scale-[1.02] hover:border-[#34d399]/55 hover:bg-[#34d399]/10"
                        >
                            Contact Me
                            <Mail size={18} />
                        </a>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase text-slate-300">
                        <span className="inline-flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-3 py-2">
                            <MapPin size={15} className="shrink-0 text-[#6ee7f9]" />
                            VIT Chennai
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-3 py-2">
                            CGPA {data.profile.cgpa}
                        </span>
                        <a href="tel:+919940485919" className="inline-flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-3 py-2 transition-colors hover:border-[#6ee7f9]/40 hover:bg-[#6ee7f9]/10 hover:text-white">
                            <Phone size={15} className="shrink-0 text-[#6ee7f9]" />
                            {data.profile.phone}
                        </a>
                    </div>
                </motion.div>

                <motion.aside
                    initial={{ opacity: 0, x: 24, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.15 }}
                    className="premium-card relative overflow-hidden p-6 sm:p-8"
                >
                    <div className="absolute right-5 top-4 font-[family-name:var(--font-data-tech)] text-[10px] font-bold uppercase text-[#6ee7f9]/55">x:08 y:79</div>
                    <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#6ee7f9]/12 blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#34d399]/10 blur-3xl" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#6ee7f9] via-[#fbbf24] to-[#34d399]" />

                    <div className="relative">
                        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 text-[#cffafe] shadow-[0_0_45px_rgba(103,232,249,0.18)]">
                            <Cpu size={32} />
                        </div>

                        <p className="section-kicker">Profile Snapshot</p>
                        <h2 className="mt-4 text-3xl font-black uppercase leading-tight tracking-[0.05em] text-white sm:text-4xl">
                            {data.profile.name}
                        </h2>
                        <p className="mt-3 text-slate-400">
                            Embedded systems, AI automation, and product-oriented engineering.
                        </p>
                    </div>

                    <div className="relative mt-8 grid grid-cols-2 gap-3">
                        {[
                            ['8.79', 'CGPA'],
                            ['ESP32', 'IoT builds'],
                            ['Python', 'Gold badge'],
                            ['AI', 'Automation'],
                        ].map(([value, label]) => (
                            <div key={label} className="rounded-[4px] border border-[#6ee7f9]/14 bg-black/20 p-4 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#6ee7f9]/45 hover:bg-[#6ee7f9]/8 hover:shadow-[0_0_34px_rgba(103,232,249,0.12)]">
                                <div className="text-2xl font-black text-white">{value}</div>
                                <div className="diagnostic-label mt-1">{label}</div>
                                <div className="segmented-meter mt-4" aria-hidden="true">
                                    {Array.from({ length: 8 }).map((_, segment) => (
                                        <span key={segment} data-active={segment <= (label === "CGPA" ? 6 : label === "IoT builds" ? 5 : 4)} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="relative mt-7 flex gap-3">
                        {socialLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group relative rounded-[4px] border border-white/10 bg-white/5 p-3 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#6ee7f9]/40 hover:text-[#6ee7f9]"
                                aria-label={link.label}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </motion.aside>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="animate-bounce text-slate-500" aria-hidden="true">
                    <ArrowDown size={24} />
                </div>
            </motion.div>
        </motion.section>
    );
}
