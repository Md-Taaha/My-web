'use client';

import { Brain, Code, Cpu } from 'lucide-react';
import data from '@/data/resume.json';
import FeatureSection from './FeatureSection';

export default function SkillHub() {
    const { ece, cse, selfLearned } = data.skills;

    return (
        <FeatureSection
            kicker="Core Strengths"
            title="Technical range built for system-level problem solving."
            subtitle="A scannable view of the skills I use to design, prototype, and improve practical engineering work."
            items={[
                {
                    icon: Cpu,
                    title: 'Embedded Hardware',
                    tone: 'cyan',
                    bullets: ece,
                    presentation: 'pills',
                },
                {
                    icon: Code,
                    title: 'Software / Languages',
                    tone: 'emerald',
                    bullets: cse,
                    presentation: 'pills',
                },
                {
                    icon: Brain,
                    title: 'AI Tools',
                    tone: 'amber',
                    bullets: selfLearned,
                    presentation: 'pills',
                },
            ]}
        />
    );
}
