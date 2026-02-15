'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import data from '@/data/resume.json';
import { Github, Linkedin, Code, Terminal, Mail, Phone, ArrowDown } from 'lucide-react';

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const scale = useTransform(scrollY, [0, 500], [1, 0.9]);
    const blur = useTransform(scrollY, [0, 400], ["0px", "10px"]);

    const socialLinks = [
        {
            icon: <Github size={20} />,
            href: data.profile.links.github,
            label: "GitHub",
            hoverClass: "group-hover:bg-[#2ea44f] group-hover:border-[#2ea44f] group-hover:text-white"
        },
        {
            icon: <Linkedin size={20} />,
            href: data.profile.links.linkedin,
            label: "LinkedIn",
            hoverClass: "group-hover:bg-[#0077b5] group-hover:border-[#0077b5] group-hover:text-white"
        },
        {
            icon: <Code size={20} />,
            href: data.profile.links.hackerrank,
            label: "HackerRank",
            hoverClass: "group-hover:bg-[#2ec866] group-hover:border-[#2ec866] group-hover:text-white"
        },
        {
            icon: <Terminal size={20} />,
            href: data.profile.links.codechef,
            label: "CodeChef",
            hoverClass: "group-hover:bg-[#5b4638] group-hover:border-[#5b4638] group-hover:text-white"
        },
    ];

    return (
        <motion.section
            style={{ y, opacity, scale, filter: blur }}
            className="h-screen flex flex-col items-center justify-center text-center px-4 relative z-10 overflow-hidden"
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-4xl space-y-8 flex flex-col items-center"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="inline-block"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 drop-shadow-[0_0_35px_rgba(6,182,212,0.4)]">
                        {data.profile.name}
                    </h1>
                </motion.div>

                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
                    {data.profile.about}
                </p>

                {/* Contact Info */}
                <div className="flex flex-wrap gap-4 justify-center items-center mt-4 text-sm">
                    <a
                        href={`mailto:${data.profile.email}`}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all text-slate-300 hover:text-cyan-400 group"
                    >
                        <Mail size={16} className="group-hover:scale-110 transition-transform" />
                        <span>{data.profile.email}</span>
                    </a>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 cursor-default hover:border-purple-500/30 transition-all">
                        <Phone size={16} />
                        <span>{data.profile.phone}</span>
                    </div>
                </div>

                <motion.div
                    className="flex gap-4 justify-center mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    {socialLinks.map((link, i) => (
                        <a
                            key={i}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group relative block"
                            aria-label={link.label}
                        >
                            <div className={`p-3.5 rounded-full bg-white/5 border border-white/10 text-slate-300 transition-all duration-300 backdrop-blur-sm group-hover:scale-110 ${link.hoverClass} shadow-[0_4px_20px_rgba(0,0,0,0.2)]`}>
                                {link.icon}
                            </div>
                            <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-slate-900/90 border border-white/10 text-white text-xs font-medium rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl z-20 scale-90 group-hover:scale-100 translate-y-2 group-hover:translate-y-0">
                                {link.label}
                            </span>
                        </a>
                    ))}
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="animate-bounce text-slate-500">
                    <ArrowDown size={24} />
                </div>
            </motion.div>
        </motion.section>
    );
}
