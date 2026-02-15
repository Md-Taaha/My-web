'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import data from '@/data/resume.json';
import React, { useRef } from 'react';
import { Radio, CircuitBoard, Layers } from 'lucide-react';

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
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-cyan-400 tracking-widest uppercase mb-2">Project Showcase</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">Innovation Lab</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <TiltCard key={project.id} className="glass rounded-3xl bg-white/5 border border-white/10 p-8 h-full flex flex-col hover:border-cyan-500/30 transition-colors group text-center items-center">
                            <div className="mb-6 p-4 w-fit rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 text-cyan-300 group-hover:scale-110 transition-transform mx-auto">
                                {icons[i] || <Radio />}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h4>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5 justify-center">
                                {project.tech.map(t => (
                                    <span key={t} className="px-3 py-1 text-xs rounded-md bg-white/5 text-slate-300 border border-white/5">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
