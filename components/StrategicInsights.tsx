'use client';

import { Bot, Compass, TrendingUp } from 'lucide-react';
import FeatureSection from './FeatureSection';

export default function StrategicBento() {
    return (
        <FeatureSection
            kicker="About Me"
            title="Engineering choices guided by practical outcomes."
            subtitle="I focus on building systems that are technically sound, easy to understand, and useful in real contexts."
            items={[
                {
                    icon: Compass,
                    title: 'System Builder',
                    tone: 'cyan',
                    bullets: [
                        'Break problems into clear modules',
                        'Prototype with practical constraints',
                        'Design for reliability and iteration',
                    ],
                },
                {
                    icon: Bot,
                    title: 'Automation Mindset',
                    tone: 'emerald',
                    bullets: [
                        'Use AI to speed up execution',
                        'Connect tools into repeatable workflows',
                        'Reduce manual work without losing quality',
                    ],
                },
                {
                    icon: TrendingUp,
                    title: 'Product Thinking',
                    tone: 'amber',
                    bullets: [
                        'Start from user needs',
                        'Prioritize clarity and usefulness',
                        'Connect technical effort to visible value',
                    ],
                },
            ]}
        />
    );
}
