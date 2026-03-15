"use client";

import { motion } from "framer-motion";
import { Compass, PenTool, Ruler, HardHat } from "lucide-react";

const processSteps = [
    {
        number: "01",
        title: "Discovery & Brief",
        description:
            "We begin with deep listening — understanding your vision, constraints, and aspirations through collaborative consultation.",
        icon: Compass,
    },
    {
        number: "02",
        title: "Concept Design",
        description:
            "Our team translates ideas into compelling concepts — exploring spatial flow, materials, and aesthetic direction.",
        icon: PenTool,
    },
    {
        number: "03",
        title: "Design Development",
        description:
            "Every detail is refined — from structural engineering to material selection — ensuring nothing is left to chance.",
        icon: Ruler,
    },
    {
        number: "04",
        title: "Build & Deliver",
        description:
            "We oversee construction with relentless precision, managing every phase from groundwork to final handover.",
        icon: HardHat,
    },
];

const Process = () => {
    return (
        <section
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #1C1C1C 0%, #111111 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Header */}
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-[11px] text-accent font-normal tracking-[0.15em] uppercase block mb-4">
                            Our Approach
                        </span>
                        <h2 className="soma-heading text-2xl lg:text-[32px] text-bg-light">
                            How We Work
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-text-on-dark/60 text-[15px] font-light leading-[1.7] lg:pt-8"
                    >
                        Every project follows a proven, client-centred process.
                        From the first conversation to final delivery, we ensure
                        transparency, collaboration, and uncompromising quality at every step.
                    </motion.p>
                </div>

                {/* Process Steps */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0">
                    {processSteps.map(({ number, title, description, icon: Icon }, index) => (
                        <motion.div
                            key={number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="relative p-8 lg:p-9 group"
                            style={{
                                borderLeft:
                                    index > 0
                                        ? "1px solid rgba(196, 168, 130, 0.12)"
                                        : undefined,
                            }}
                            id={`process-step-${number}`}
                        >
                            {/* Icon */}
                            <div
                                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-all duration-300"
                                style={{
                                    border: "1px solid rgba(196, 168, 130, 0.2)",
                                }}
                            >
                                <Icon
                                    size={20}
                                    strokeWidth={1.5}
                                    className="text-accent"
                                />
                            </div>

                            {/* Number */}
                            <span className="text-[11px] text-accent/60 font-normal tracking-[0.15em] uppercase block mb-3">
                                Step {number}
                            </span>

                            {/* Title */}
                            <h3 className="soma-heading text-sm text-bg-light mb-3">
                                {title}
                            </h3>

                            {/* Description */}
                            <p className="text-[13px] text-text-on-dark/50 leading-[1.7] font-light">
                                {description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom accent line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="mt-10 h-[1px] bg-accent/20 origin-left"
                />
            </div>
        </section>
    );
};

export default Process;
