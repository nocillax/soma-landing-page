"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const AboutUs = () => {
    return (
        <section
            id="about"
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #FAF7F4 0%, #F5F0EB 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[3/4]"
                    >
                        <Image
                            src="/images/about-team.jpg"
                            alt="SOMA Studio — Luxury residential architecture"
                            fill
                            className="object-cover brand-photo"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
                    </motion.div>

                    {/* Content */}
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-[11px] text-accent-text font-normal tracking-[0.15em] uppercase block mb-4"
                        >
                            Our Story
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.05 }}
                            className="soma-heading text-2xl lg:text-[32px] text-dark mb-6"
                        >
                            A Studio Built on
                            <br />
                            Decades of Craft
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            className="w-16 h-[1px] bg-accent/40 origin-left mb-6"
                        />

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="text-text-muted text-[15px] font-light leading-[1.8] mb-5"
                        >
                            SOMA was founded in 1986 by a small collective of architects
                            who believed design should serve people first. What started
                            as a three-person studio in a converted warehouse has grown
                            into a multidisciplinary practice spanning architecture,
                            interiors, and urban planning.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-text-muted text-[15px] font-light leading-[1.8] mb-8"
                        >
                            Today, our team of 45 designers, engineers, and project
                            managers work across three continents. We&apos;ve earned 15+
                            industry awards and completed 250+ projects — but our proudest
                            achievement is the long-term relationships we maintain with
                            every client.
                        </motion.p>

                        {/* Values */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="grid grid-cols-3 gap-4"
                        >
                            {[
                                { stat: "45+", label: "Team Members" },
                                { stat: "3", label: "Global Offices" },
                                { stat: "15+", label: "Design Awards" },
                            ].map(({ stat, label }) => (
                                <div
                                    key={label}
                                    className="p-4 rounded-lg bg-bg-warm"
                                    style={{
                                        border: "1px solid rgba(196, 168, 130, 0.15)",
                                    }}
                                >
                                    <span className="soma-display text-2xl text-dark block mb-1">
                                        {stat}
                                    </span>
                                    <span className="text-[11px] text-accent-text tracking-[0.08em] uppercase font-normal block">
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
