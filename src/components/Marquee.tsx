"use client";

import { motion } from "framer-motion";
import { marqueeItems } from "@/data/site-data";

const Marquee = () => {
    return (
        <section
            className="py-6 lg:py-8 overflow-hidden"
            style={{
                background: "linear-gradient(180deg, #F5F0EB 0%, #FAF7F4 100%)",
                borderTop: "1px solid rgba(196, 168, 130, 0.15)",
                borderBottom: "1px solid rgba(196, 168, 130, 0.15)",
            }}
        >
            <div className="relative">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                    className="flex items-center whitespace-nowrap"
                    style={{ width: "fit-content" }}
                >
                    {/* Two identical sets for seamless loop */}
                    {[0, 1].map((setIndex) =>
                        marqueeItems.map(({ text, highlighted }, i) => (
                            <div
                                key={`${setIndex}-${i}`}
                                className="flex items-center gap-5 mx-5"
                            >
                                <span
                                    className={`text-sm lg:text-base tracking-[0.1em] uppercase font-light ${highlighted ? "text-accent font-normal" : "text-text-muted"
                                        }`}
                                >
                                    {text}
                                </span>
                                <span className="text-accent/40 text-xs">✦</span>
                            </div>
                        ))
                    )}
                </motion.div>

                {/* Fade edges */}
                <div
                    className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to right, #F5F0EB, transparent)",
                    }}
                />
                <div
                    className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to left, #FAF7F4, transparent)",
                    }}
                />
            </div>
        </section>
    );
};

export default Marquee;
