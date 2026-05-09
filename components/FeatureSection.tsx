'use client';

import type { LucideIcon } from 'lucide-react';

type FeatureItem = {
    icon: LucideIcon;
    title: string;
    description?: string;
    bullets?: string[];
    tone?: 'cyan' | 'emerald' | 'amber';
    presentation?: 'list' | 'pills';
};

type FeatureSectionProps = {
    id?: string;
    kicker?: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
};

const toneClasses = {
    cyan: 'border-[#6ee7f9]/25 bg-[#6ee7f9]/10 text-[#cffafe] group-hover:border-[#6ee7f9]/55',
    emerald: 'border-[#34d399]/25 bg-[#34d399]/10 text-[#d1fae5] group-hover:border-[#34d399]/55',
    amber: 'border-[#fbbf24]/25 bg-[#fbbf24]/10 text-[#fef3c7] group-hover:border-[#fbbf24]/55',
};

const dotClasses = {
    cyan: 'bg-[#6ee7f9]',
    emerald: 'bg-[#34d399]',
    amber: 'bg-[#fbbf24]',
};

const cardHoverClasses = {
    cyan: 'hover:border-[#6ee7f9]/45 hover:shadow-[0_0_42px_rgba(103,232,249,0.10)]',
    emerald: 'hover:border-[#34d399]/45 hover:shadow-[0_0_42px_rgba(52,211,153,0.10)]',
    amber: 'hover:border-[#fbbf24]/45 hover:shadow-[0_0_42px_rgba(251,191,36,0.10)]',
};

export default function FeatureSection({ id, kicker, title, subtitle, items }: FeatureSectionProps) {
    return (
        <section id={id} className="relative z-10 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-[1180px] px-4">
                <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
                    {kicker ? (
                        <p className="mx-auto inline-flex items-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-[#cffafe] shadow-[0_0_28px_rgba(103,232,249,0.08)]">
                            {kicker}
                        </p>
                    ) : null}
                    <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black uppercase leading-tight tracking-[3px] text-white sm:text-4xl lg:text-5xl">
                        {title}
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg sm:leading-8">
                        {subtitle}
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const tone = item.tone ?? 'cyan';

                        return (
                            <article
                                key={item.title}
                                className={`premium-card group min-h-[280px] p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#6ee7f9]/6 sm:p-7 ${cardHoverClasses[tone]}`}
                            >
                                <div className={`mb-7 flex h-14 w-14 items-center justify-center rounded-[4px] border transition-colors ${toneClasses[tone]}`}>
                                    <Icon size={28} />
                                </div>

                                <h3 className="text-2xl font-bold uppercase tracking-[0.04em] text-white">{item.title}</h3>

                                {item.description ? (
                                    <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
                                ) : null}

                                {item.bullets?.length && item.presentation === 'pills' ? (
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {item.bullets.map((bullet) => (
                                            <span
                                                key={bullet}
                                            className="rounded-[4px] border border-[#6ee7f9]/16 bg-black/20 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase text-slate-100 transition-colors group-hover:border-[#6ee7f9]/35 group-hover:bg-[#6ee7f9]/8"
                                            >
                                                {bullet}
                                            </span>
                                        ))}
                                    </div>
                                ) : null}

                                {item.bullets?.length && item.presentation !== 'pills' ? (
                                    <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                                        {item.bullets.map((bullet) => (
                                            <li key={bullet} className="flex gap-3">
                                                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotClasses[tone]}`} />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
