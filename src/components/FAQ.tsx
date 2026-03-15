"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { faqItems } from "@/data/site-data";

const FAQ = () => {
    const [openId, setOpenId] = useState<number | null>(2);

    const toggle = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section
            id="faq"
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #1C1C1C 0%, #111111 100%)",
            }}
        >
            <div className="max-w-3xl mx-auto px-6 lg:px-10">
                {/* Header */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="soma-heading text-2xl lg:text-[32px] text-bg-light text-center mb-4"
                >
                    Frequently Asked
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center text-text-muted text-sm font-light mb-16"
                >
                    Everything you need to know about working with us
                </motion.p>

                {/* FAQ Items */}
                <div className="flex flex-col">
                    {faqItems.map(({ id, question, answer }, index) => {
                        const isOpen = openId === id;

                        return (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                                style={{
                                    borderBottom: "1px solid rgba(196, 168, 130, 0.12)",
                                }}
                            >
                                <button
                                    onClick={() => toggle(id)}
                                    className="w-full flex items-start justify-between gap-6 py-7 group text-left cursor-pointer"
                                    aria-expanded={isOpen}
                                    id={`faq-toggle-${id}`}
                                >
                                    <span
                                        className={`text-[15px] font-light transition-colors duration-300 leading-relaxed ${isOpen
                                                ? "text-bg-light"
                                                : "text-text-on-dark/60 group-hover:text-bg-light"
                                            }`}
                                    >
                                        {question}
                                    </span>
                                    <span
                                        className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${isOpen
                                                ? "bg-accent text-dark"
                                                : "text-accent group-hover:bg-accent/10"
                                            }`}
                                        style={
                                            !isOpen
                                                ? {
                                                    border: "1px solid rgba(196, 168, 130, 0.25)",
                                                }
                                                : undefined
                                        }
                                    >
                                        {isOpen ? (
                                            <X size={13} strokeWidth={1.5} />
                                        ) : (
                                            <Plus size={13} strokeWidth={1.5} />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-sm text-text-on-dark/50 leading-[1.7] font-light pb-7 pr-14">
                                                {answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
