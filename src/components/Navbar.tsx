"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site-data";
import SomaLogo from "./SomaLogo";

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-bg-warm/85 backdrop-blur-xl"
            style={{ borderBottom: "1px solid rgba(196, 168, 130, 0.15)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-2.5 flex-shrink-0" id="nav-logo">
                    <SomaLogo color="#1C1C1C" size={28} />
                    <span className="text-lg font-medium tracking-[0.2em] uppercase text-dark">
                        SOMA
                    </span>
                </a>

                {/* Nav Links — Centered */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map(({ label, href }) => (
                        <a
                            key={label}
                            href={href}
                            className="relative text-[13px] font-normal tracking-[0.08em] uppercase text-text-muted hover:text-dark transition-colors duration-300 group"
                            id={`nav-link-${label.toLowerCase()}`}
                        >
                            {label}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
                        </a>
                    ))}
                </div>

                {/* CTA + Mobile Menu */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    <a
                        href="#contact"
                        className="hidden sm:inline-flex items-center px-6 py-2.5 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-accent-light transition-all duration-200 active:scale-[0.98]"
                        id="nav-book-call"
                    >
                        Book a Call
                    </a>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2 hover:bg-bg-light rounded-lg transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                        id="nav-mobile-toggle"
                    >
                        {mobileOpen ? (
                            <X size={22} strokeWidth={1.5} />
                        ) : (
                            <Menu size={22} strokeWidth={1.5} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                        className="lg:hidden overflow-hidden bg-bg-warm"
                        style={{ borderTop: "1px solid rgba(196, 168, 130, 0.2)" }}
                    >
                        <div className="px-6 py-8 flex flex-col gap-5">
                            {navLinks.map(({ label, href }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.08 }}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-base font-light tracking-[0.08em] uppercase text-text-muted hover:text-dark py-2 transition-colors"
                                    style={{ borderBottom: "1px solid rgba(196, 168, 130, 0.15)" }}
                                >
                                    {label}
                                </motion.a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileOpen(false)}
                                className="sm:hidden inline-flex items-center justify-center px-6 py-3 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg mt-2"
                            >
                                Book a Call
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
