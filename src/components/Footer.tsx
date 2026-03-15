"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SomaLogo from "./SomaLogo";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="py-20 lg:py-24"
            style={{
                background: "linear-gradient(180deg, #1C1C1C 0%, #111111 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-4 pr-4"
                    >
                        <div className="flex items-center gap-2.5 mb-6">
                            <SomaLogo color="#F5F0EB" size={28} />
                            <span className="text-xl font-medium tracking-[0.25em] uppercase text-bg-light">
                                SOMA
                            </span>
                        </div>
                        <p className="text-sm text-text-on-dark/50 leading-[1.7] font-light max-w-sm">
                            Where warmth meets precision. Crafting visionary spaces since 1986
                            — from concept to completion.
                        </p>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <h4 className="text-[11px] font-normal mb-6 text-accent tracking-[0.15em] uppercase">
                            Navigation
                        </h4>
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Home", href: "#home" },
                                { label: "About", href: "#about" },
                                { label: "Services", href: "#services" },
                                { label: "Projects", href: "#projects" },
                                { label: "Reviews", href: "#reviews" },
                                { label: "Contact", href: "#contact" },
                            ].map(({ label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="text-sm text-text-on-dark/40 hover:text-accent font-light transition-colors duration-300 w-fit tracking-[0.03em]"
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Services */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:col-span-3"
                    >
                        <h4 className="text-[11px] font-normal mb-6 text-accent tracking-[0.15em] uppercase">
                            Services
                        </h4>
                        <div className="flex flex-col gap-3">
                            {[
                                "Architecture Consulting",
                                "Interior Design",
                                "Urban Planning",
                                "Construction Management",
                                "Renovation & Restoration",
                                "Landscape Design",
                            ].map((s) => (
                                <a
                                    key={s}
                                    href="#services"
                                    className="text-sm text-text-on-dark/40 hover:text-accent font-light transition-colors duration-300 w-fit tracking-[0.03em]"
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Newsletter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="lg:col-span-3"
                    >
                        <h4 className="text-[11px] font-normal mb-6 text-accent tracking-[0.15em] uppercase">
                            Stay Updated
                        </h4>
                        <p className="text-sm text-text-on-dark/40 mb-5 font-light leading-relaxed">
                            Subscribe for the latest projects and design insights.
                        </p>
                        <div className="flex items-center gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-4 py-2.5 bg-bg-deep text-text-on-dark text-sm font-light placeholder:text-text-on-dark/30 outline-none rounded-lg transition-colors focus:ring-1 focus:ring-accent/30"
                                style={{ border: "1px solid rgba(196, 168, 130, 0.15)" }}
                                id="footer-email"
                            />
                            <button
                                className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center hover:bg-accent-light transition-colors duration-200 flex-shrink-0 cursor-pointer"
                                aria-label="Subscribe"
                                id="footer-subscribe"
                            >
                                <ArrowUpRight
                                    size={16}
                                    strokeWidth={1.5}
                                    className="text-dark"
                                />
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
                    style={{ borderTop: "1px solid rgba(196, 168, 130, 0.1)" }}
                >
                    <p className="text-[11px] text-text-on-dark/30 font-light tracking-[0.03em]">
                        © {currentYear} SOMA Studio — All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {["Privacy Policy", "Terms of Service"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-[11px] text-text-on-dark/30 hover:text-accent font-light transition-colors duration-200 tracking-[0.03em]"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
