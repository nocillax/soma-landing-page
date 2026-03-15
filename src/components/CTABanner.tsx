"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTABanner = () => {
    return (
        <section
            className="py-16 lg:py-20"
            style={{
                background: "linear-gradient(180deg, #1C1C1C 0%, #111111 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
                    {/* Left — text */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center lg:text-left"
                    >
                        <h2 className="soma-display text-2xl lg:text-[36px] text-bg-light leading-[1.2] mb-3">
                            Ready to Build{" "}
                            <span className="text-accent">Something Extraordinary?</span>
                        </h2>
                        <p className="text-text-on-dark/50 text-[14px] font-light">
                            Let&apos;s start with a conversation about your vision.
                        </p>
                    </motion.div>

                    {/* Right — buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col sm:flex-row gap-3 flex-shrink-0"
                    >
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-accent-light transition-all duration-200 active:scale-[0.98]"
                            id="cta-start-project"
                        >
                            Start Your Project
                            <ArrowRight size={15} strokeWidth={1.5} />
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-bg-light/70 text-[13px] font-normal tracking-[0.05em] uppercase rounded-lg hover:bg-bg-light/5 hover:text-bg-light transition-all duration-200"
                            style={{ border: "1px solid rgba(196, 168, 130, 0.2)" }}
                            id="cta-view-portfolio"
                        >
                            View Portfolio
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CTABanner;
