'use client';

import { BrainCircuit, Cpu, Layers3 } from 'lucide-react';

const reasons = [
    {
        icon: Cpu,
        title: 'Electronics-first thinking',
        copy: (
            <>
                I understand systems from the <strong className="text-white">hardware layer</strong>, which helps me design solutions that respect signals, constraints, and reliability.
            </>
        ),
    },
    {
        icon: BrainCircuit,
        title: 'Software and AI execution',
        copy: (
            <>
                I use code, automation, and generative AI to move from <strong className="text-white">idea to working prototype</strong> with speed and structure.
            </>
        ),
    },
    {
        icon: Layers3,
        title: 'Product-focused judgment',
        copy: (
            <>
                I care about the user, the use case, and the outcome, so the work is not just technical; it is <strong className="text-white">clear and useful</strong>.
            </>
        ),
    },
];

export default function WhyMe() {
    return (
        <section id="why-me" className="relative z-10 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-[1180px] px-4">
                <div className="mb-12 grid gap-6 rounded-lg border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.16)] backdrop-blur-md sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                    <div>
                        <p className="inline-flex items-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-[#cffafe]">
                            Why Me
                        </p>
                        <h2 className="mt-5 max-w-2xl text-3xl font-black uppercase leading-tight tracking-[3px] text-white sm:text-4xl lg:text-5xl">
                            A builder who connects systems, speed, and outcomes.
                        </h2>
                    </div>
                    <p className="max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:ml-auto">
                        My edge is the combination of <strong className="text-white">electronics depth</strong>, <strong className="text-white">software fluency</strong>, and <strong className="text-white">AI-enabled execution</strong>. I build with practical constraints in mind and keep the final value visible.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    {reasons.map((reason) => {
                        const Icon = reason.icon;

                        return (
                            <article
                                key={reason.title}
                                className="premium-card group min-h-[280px] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#6ee7f9]/45 hover:bg-[#6ee7f9]/6 sm:p-7"
                            >
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 text-[#cffafe] transition-transform group-hover:scale-105">
                                    <Icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold uppercase tracking-[0.04em] text-white">{reason.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-slate-400">{reason.copy}</p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
