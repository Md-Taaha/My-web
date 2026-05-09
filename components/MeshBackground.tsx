'use client';

import { motion } from 'framer-motion';

export default function MeshBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#070a0f]">
            <motion.div
                animate={{
                    opacity: [0.38, 0.58, 0.38],
                    backgroundPosition: ["0% 0%", "100% 40%", "0% 0%"],
                }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(110,231,249,0.18),transparent_30%),radial-gradient(circle_at_78%_12%,rgba(52,211,153,0.13),transparent_28%),radial-gradient(circle_at_70%_82%,rgba(251,191,36,0.10),transparent_30%),linear-gradient(135deg,rgba(7,10,15,0.72),rgba(4,8,13,0.94))] bg-[length:180%_180%]"
            />
            <div
                className="absolute inset-0 opacity-[0.18]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(110,231,249,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,249,0.12) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage: "linear-gradient(to bottom, transparent, black 18%, black 76%, transparent)",
                }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,10,15,0.08),rgba(7,10,15,0.92))]" />
        </div>
    );
}
