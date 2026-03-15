"use client";

import { motion } from "framer-motion";
import { Award, Users, Clock, Shield } from "lucide-react";

const trustPoints = [
    {
        icon: Award,
        stat: "250+",
        label: "Projects Completed",
        description: "Residential, commercial, and public spaces delivered to the highest standard.",
    },
    {
        icon: Users,
        stat: "120+",
        label: "Happy Clients",
        description: "Long-term relationships built on trust, transparency, and exceptional results.",
    },
    {
        icon: Clock,
        stat: "38",
        label: "Years of Experience",
        description: "Nearly four decades of expertise in architecture, interiors, and urban design.",
    },
    {
        icon: Shield,
        stat: "15+",
        label: "Industry Awards",
        description: "Recognised by RIBA, AIA, and leading international design institutions.",
    },
];

const WhyChooseUs = () => {
    return (
        <section
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #F5F0EB 0%, #FAF7F4 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-[11px] text-accent font-normal tracking-[0.15em] uppercase block mb-4"
                    >
                        Why SOMA
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.05 }}
                        className="soma-heading text-2xl lg:text-[32px] text-dark mb-5"
                    >
                        Built on Trust & Craft
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-text-muted text-[15px] font-light leading-[1.7]"
                    >
                        We don&apos;t just design buildings — we create spaces that tell stories.
                        Here&apos;s what sets us apart from the rest.
                    </motion.p>
                </div>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trustPoints.map(({ icon: Icon, stat, label, description }, index) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="group p-7 lg:p-8 rounded-xl bg-bg-warm hover:shadow-[0_4px_24px_rgba(28,28,28,0.08)] transition-all duration-300"
                            style={{
                                border: "1px solid rgba(196, 168, 130, 0.15)",
                            }}
                            id={`trust-point-${index}`}
                        >
                            {/* Icon */}
                            <div
                                className="w-11 h-11 rounded-lg flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-all duration-300"
                                style={{
                                    border: "1px solid rgba(196, 168, 130, 0.25)",
                                }}
                            >
                                <Icon
                                    size={18}
                                    strokeWidth={1.5}
                                    className="text-accent"
                                />
                            </div>

                            {/* Stat */}
                            <span className="soma-display text-3xl lg:text-4xl text-dark block mb-1">
                                {stat}
                            </span>

                            {/* Label */}
                            <span className="text-[11px] text-accent font-normal tracking-[0.1em] uppercase block mb-3">
                                {label}
                            </span>

                            {/* Divider */}
                            <div
                                className="w-8 mb-3"
                                style={{
                                    borderBottom: "1px solid rgba(196, 168, 130, 0.3)",
                                }}
                            />

                            {/* Description */}
                            <p className="text-[13px] text-text-muted leading-[1.6] font-light">
                                {description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
