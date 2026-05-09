'use client';

import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import data from '@/data/resume.json';

export default function Contact() {
    return (
        <section id="contact" className="relative z-10 pb-20 pt-10 sm:pb-28">
            <div className="mx-auto w-full max-w-[1180px] px-4">
                <div className="premium-card overflow-hidden p-6 sm:p-8 lg:p-10">
                    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                        <div>
                            <p className="inline-flex items-center rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9]/10 px-3 py-1.5 font-[family-name:var(--font-data-tech)] text-xs font-bold uppercase tracking-[0.12em] text-[#cffafe]">
                                Contact
                            </p>
                            <h2 className="mt-5 max-w-2xl text-3xl font-black uppercase leading-tight tracking-[3px] text-white sm:text-4xl lg:text-5xl">
                                Let&apos;s build something impactful together.
                            </h2>
                            <p className="mt-5 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg sm:leading-8">
                                I am open to internships, project collaborations, and roles where electronics, software, automation, and product thinking come together.
                            </p>
                        </div>

                        <div className="space-y-3 lg:pl-4">
                            <a
                                href={`mailto:${data.profile.email}`}
                                className="group flex items-center justify-between gap-4 rounded-[4px] border border-[#6ee7f9]/25 bg-[#6ee7f9] px-4 py-3.5 font-[family-name:var(--font-data-tech)] text-sm font-black uppercase text-slate-950 transition-all hover:-translate-y-1 hover:bg-white sm:text-base"
                            >
                                <span className="flex min-w-0 items-center gap-3 break-all">
                                    <Mail size={20} className="shrink-0" />
                                    {data.profile.email}
                                </span>
                                <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                            </a>
                            <a
                                href="tel:+919940485919"
                                className="flex items-center gap-3 rounded-[4px] border border-white/10 bg-white/5 px-4 py-3.5 font-[family-name:var(--font-data-tech)] text-sm font-bold text-slate-200 transition-all hover:-translate-y-1 hover:border-[#6ee7f9]/35 hover:bg-[#6ee7f9]/10 hover:text-white sm:text-base"
                            >
                                <Phone size={20} className="text-[#34d399]" />
                                {data.profile.phone}
                            </a>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <a
                                    href={data.profile.links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-4 py-3 font-[family-name:var(--font-data-tech)] text-sm font-bold uppercase text-white transition-all hover:-translate-y-1 hover:border-[#6ee7f9]/35 hover:bg-[#6ee7f9]/10"
                                >
                                    <Github size={18} />
                                    GitHub
                                </a>
                                <a
                                    href={data.profile.links.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-[4px] border border-white/10 bg-white/5 px-4 py-3 font-[family-name:var(--font-data-tech)] text-sm font-bold uppercase text-white transition-all hover:-translate-y-1 hover:border-[#6ee7f9]/35 hover:bg-[#6ee7f9]/10"
                                >
                                    <Linkedin size={18} />
                                    LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
