"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroVisual from "./HeroVisual";
import { heroStats } from "@/data/site-data";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative pt-28 pb-12 lg:pt-36 lg:pb-20 overflow-hidden"
            style={{
                background: "linear-gradient(180deg, #FAF7F4 0%, #F5F0EB 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[70vh]">
                    {/* Left Content */}
                    <div className="flex flex-col gap-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                            <h1 className="soma-display text-5xl sm:text-6xl lg:text-[80px] xl:text-[96px] leading-[1.1] text-dark">
                                Architecting
                                <br />
                                Beyond
                                <br />
                                <span className="text-accent-text">Boundaries</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.15,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="text-text-muted text-[15px] lg:text-base max-w-md leading-[1.7] font-light"
                        >
                            We turn your imagination into top-quality building innovations in
                            architectural design — where warmth meets precision.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.3,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="flex gap-4"
                        >
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-accent-light transition-all duration-200 active:scale-[0.97]"
                                id="hero-cta-explore"
                            >
                                Explore Projects
                                <ArrowRight size={15} strokeWidth={1.5} />
                            </a>
                            <a
                                href="#services"
                                className="inline-flex items-center gap-2 px-7 py-3.5 text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-dark/5 transition-all duration-200 active:scale-[0.97]"
                                style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                                id="hero-cta-services"
                            >
                                Our Services
                            </a>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.45,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="flex items-center gap-0 mt-2"
                        >
                            <div
                                className="bg-bg-warm/80 backdrop-blur-sm rounded-xl px-8 py-6"
                                style={{ border: "1px solid rgba(196, 168, 130, 0.2)" }}
                            >
                                <div className="flex items-center gap-10">
                                    {heroStats.map(({ value, label }, i) => (
                                        <div
                                            key={label}
                                            className={`flex flex-col ${i > 0
                                                ? "pl-10"
                                                : ""
                                                }`}
                                            style={
                                                i > 0
                                                    ? {
                                                        borderLeft: "1px solid rgba(196, 168, 130, 0.3)",
                                                    }
                                                    : undefined
                                            }
                                        >
                                            <span className="text-3xl lg:text-4xl font-normal text-dark soma-display">
                                                {value}
                                            </span>
                                            <span className="text-[11px] text-text-muted mt-1 font-normal tracking-[0.05em] uppercase">
                                                {label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Visual — 3D-ready wrapper */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        className="relative"
                    >
                        <HeroVisual />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
