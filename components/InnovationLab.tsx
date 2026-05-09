'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import data from '@/data/resume.json';
import React, { useRef } from 'react';
import { CircuitBoard, Layers, Radio } from 'lucide-react';

function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            <div style={{ transform: "translateZ(30px)" }} className="h-full">
                {children}
            </div>
        </motion.div>
    );
}

export default function InnovationLab() {
    const projects = data.projects;
    const icons = [<Radio key="0" />, <Layers key="1" />, <CircuitBoard key="2" />];

    return (
        <section className="relative z-10 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-[1180px] px-4">
                <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
                    <p className="mx-auto inline-flex items-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-[#cffafe] shadow-[0_0_28px_rgba(103,232,249,0.08)]">
                        Selected Work
                    </p>
                    <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black uppercase leading-tight tracking-[3px] text-white sm:text-4xl lg:text-5xl">
                        Projects with practical engineering intent.
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg sm:leading-8">
                        These builds show how I approach real problems: define the system, prototype the core behavior, and connect technical choices to a useful outcome.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {projects.map((project, i) => (
                        <TiltCard key={project.id} className="premium-card group flex h-full min-h-[420px] flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-2 hover:border-[#6ee7f9]/45 hover:shadow-[0_32px_100px_rgba(103,232,249,0.12)]">
                            <div className="relative h-40 overflow-hidden border-b border-[#6ee7f9]/14 bg-[#081722]">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(103,232,249,0.24),transparent_34%),radial-gradient(circle_at_80%_60%,rgba(52,211,153,0.16),transparent_32%),linear-gradient(135deg,rgba(251,191,36,0.08),transparent)]" />
                                <div className="absolute inset-x-6 bottom-5 h-16 rounded-[4px] border border-[#6ee7f9]/16 bg-black/25 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-md" />
                                <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 text-[#cffafe] transition-transform group-hover:scale-105">
                                    {icons[i] || <Radio />}
                                </div>
                                <span className="absolute right-6 top-6 rounded-[4px] border border-[#6ee7f9]/18 bg-black/30 px-3 py-1 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-slate-300 backdrop-blur-md">
                                    0{i + 1}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-6 sm:p-7">
                                <h3 className="text-2xl font-bold uppercase tracking-[0.04em] text-white transition-colors group-hover:text-cyan-100">{project.title}</h3>
                                <p className="mt-3 text-sm font-semibold leading-6 text-cyan-100">{project.impact}</p>
                                <p className="mt-4 flex-grow text-sm leading-7 text-slate-400">
                                    {project.description}
                                </p>
                                <div className="mt-7 flex flex-wrap gap-2">
                                    {project.tech.map(t => (
                                        <span key={t} className="rounded-[4px] border border-[#6ee7f9]/16 bg-black/20 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase text-slate-200">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
