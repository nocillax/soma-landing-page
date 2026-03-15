"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/site-data";

const ProjectsCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const currentProject = projects[currentIndex];

    const goTo = (newDirection: number) => {
        setDirection(newDirection);
        setCurrentIndex((prev) => {
            const next = prev + newDirection;
            if (next < 0) return projects.length - 1;
            if (next >= projects.length) return 0;
            return next;
        });
    };

    return (
        <section
            id="projects"
            className="py-24 lg:py-36 relative overflow-hidden"
            style={{
                background: "linear-gradient(180deg, #1C1C1C 0%, #111111 100%)",
            }}
        >
            {/* Background accent element */}
            <div
                className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at top right, #C4A882, transparent 70%)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-[11px] text-accent font-normal tracking-[0.15em] uppercase block mb-3">
                            Portfolio
                        </span>
                        <h2 className="soma-heading text-2xl lg:text-[32px] text-bg-light">
                            Selected Works
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex items-center gap-3"
                    >
                        {/* Project dots */}
                        <div className="flex items-center gap-2 mr-4">
                            {projects.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setDirection(i > currentIndex ? 1 : -1);
                                        setCurrentIndex(i);
                                    }}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${i === currentIndex
                                            ? "bg-accent w-6"
                                            : "bg-bg-light/20 hover:bg-bg-light/40"
                                        }`}
                                    aria-label={`Go to project ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => goTo(-1)}
                            className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-all duration-200 group cursor-pointer"
                            style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                            aria-label="Previous project"
                            id="projects-prev"
                        >
                            <ArrowLeft
                                size={16}
                                strokeWidth={1.5}
                                className="text-accent group-hover:text-accent-light transition-colors"
                            />
                        </button>
                        <button
                            onClick={() => goTo(1)}
                            className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-all duration-200 group cursor-pointer"
                            style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                            aria-label="Next project"
                            id="projects-next"
                        >
                            <ArrowRight
                                size={16}
                                strokeWidth={1.5}
                                className="text-accent group-hover:text-accent-light transition-colors"
                            />
                        </button>
                        <span className="text-[12px] text-text-muted ml-2 font-normal tracking-[0.1em]">
                            {String(currentIndex + 1).padStart(2, "0")} /{" "}
                            {String(projects.length).padStart(2, "0")}
                        </span>
                    </motion.div>
                </div>

                {/* Project Content */}
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="grid lg:grid-cols-12 gap-6 lg:gap-8"
                    >
                        {/* Featured large image */}
                        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden aspect-[16/10] group cursor-pointer">
                            <Image
                                src={currentProject.images[0]}
                                alt={`${currentProject.title} — main view`}
                                fill
                                className="object-cover brand-photo group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />

                            {/* Category badge */}
                            {"category" in currentProject && (
                                <div
                                    className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-[10px] tracking-[0.12em] uppercase text-bg-light font-medium"
                                    style={{
                                        background: "rgba(28, 28, 28, 0.5)",
                                        backdropFilter: "blur(12px)",
                                        WebkitBackdropFilter: "blur(12px)",
                                        border: "1px solid rgba(196, 168, 130, 0.2)",
                                    }}
                                >
                                    {(currentProject as { category: string }).category}
                                </div>
                            )}

                            {/* Project title overlay on main image */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                                <h3 className="soma-display text-2xl lg:text-4xl text-bg-light mb-1">
                                    {currentProject.title}
                                </h3>
                                <p className="text-[12px] text-bg-light/60 font-normal tracking-[0.08em] uppercase">
                                    {currentProject.architect} — {currentProject.location} ·{" "}
                                    <span className="text-accent">
                                        {currentProject.year}
                                    </span>
                                </p>
                            </div>
                        </div>

                        {/* Right column — stacked images + description */}
                        <div className="lg:col-span-5 flex flex-col gap-6">
                            {/* Two smaller images stacked */}
                            <div className="grid grid-cols-2 gap-4">
                                {currentProject.images.slice(1).map((img, i) => (
                                    <motion.div
                                        key={`${currentIndex}-${i}`}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.45,
                                            delay: 0.1 + i * 0.1,
                                            ease: [0.25, 0.1, 0.25, 1],
                                        }}
                                        className="relative rounded-xl overflow-hidden bg-dark/50 group cursor-pointer aspect-[4/5]"
                                    >
                                        <Image
                                            src={img}
                                            alt={`${currentProject.title} view ${i + 2}`}
                                            fill
                                            className="object-cover brand-photo group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                                            sizes="(max-width: 768px) 50vw, 20vw"
                                        />
                                        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-300" />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Description */}
                            <div
                                className="p-6 rounded-xl flex-1 flex flex-col justify-between"
                                style={{
                                    background: "rgba(196, 168, 130, 0.06)",
                                    border: "1px solid rgba(196, 168, 130, 0.1)",
                                }}
                            >
                                <p className="text-text-on-dark/60 leading-[1.7] text-[14px] font-light mb-5">
                                    {currentProject.description}
                                </p>

                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-accent text-[13px] font-normal tracking-[0.05em] uppercase hover:text-accent-light transition-colors duration-200 self-start"
                                >
                                    View Full Project
                                    <ArrowRight size={14} strokeWidth={1.5} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ProjectsCarousel;
