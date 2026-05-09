'use client';

import { motion } from 'framer-motion';
import data from '@/data/resume.json';

export default function Milestones() {
    return (
        <section className="relative z-10 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-5xl px-4">
                <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
                    <p className="mx-auto inline-flex items-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-[#cffafe] shadow-[0_0_28px_rgba(103,232,249,0.08)]">
                        Progress
                    </p>
                    <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black uppercase leading-tight tracking-[3px] text-white sm:text-4xl lg:text-5xl">
                        Milestones that show consistency and initiative.
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg sm:leading-8">
                        A compact view of the academic, leadership, and problem-solving habits behind my work.
                    </p>
                </div>

                <div className="relative grid gap-5 md:grid-cols-3">
                    <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />

                    {data.milestones.map((milestone, i) => (
                        <motion.div
                            key={milestone.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="premium-card relative z-10 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#6ee7f9]/45"
                        >
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#061018] font-[family-name:var(--font-data-tech)] text-lg font-black text-[#cffafe] shadow-[0_0_30px_rgba(103,232,249,0.14)]">
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <h3 className="mb-3 text-xl font-bold uppercase tracking-[0.04em] text-white">{milestone.title}</h3>
                            <p className="text-sm leading-7 text-slate-400">{milestone.description}</p>
                            {"linkLabel" in milestone && "linkUrl" in milestone ? (
                                <a
                                    href={milestone.linkUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-5 inline-flex rounded-[4px] bg-[#6ee7f9] px-3.5 py-2.5 font-[family-name:var(--font-data-tech)] text-sm font-black uppercase text-slate-950 shadow-[0_14px_45px_rgba(103,232,249,0.18)] transition-all hover:-translate-y-0.5 hover:bg-white"
                                >
                                    Verify {milestone.linkLabel}
                                </a>
                            ) : null}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
