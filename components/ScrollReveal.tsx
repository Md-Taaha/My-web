'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollRevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    className?: string;
    delay?: number;
}

export default function ScrollReveal({ children, width = "fit-content", className = "", delay = 0 }: ScrollRevealProps) {
    return (
        <div className={className} style={{ width }}>
            <motion.div
                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: delay, ease: [0.25, 0.4, 0.25, 1] }}
            >
                {children}
            </motion.div>
        </div>
    );
}
