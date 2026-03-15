"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, CheckCircle } from "lucide-react";

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    const inputClasses =
        "w-full px-5 py-3.5 bg-bg-warm text-dark text-sm font-light rounded-lg outline-none placeholder:text-text-muted/60 transition-colors duration-200 focus:ring-1 focus:ring-accent/40";

    return (
        <section
            id="contact"
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #F5F0EB 0%, #FAF7F4 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">
                    {/* Left — Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                        <h2 className="soma-heading text-2xl lg:text-[32px] text-dark mb-4">
                            Get in Touch
                        </h2>
                        <p className="text-text-muted text-[15px] font-light leading-[1.7] mb-10">
                            Ready to bring your vision to life? We&apos;d love to hear about
                            your project. Reach out and let&apos;s start a conversation.
                        </p>

                        <div
                            className="w-12 mb-10"
                            style={{
                                borderBottom: "1px solid rgba(196, 168, 130, 0.4)",
                            }}
                        />

                        {/* Contact Details */}
                        <div className="flex flex-col gap-6">
                            <div className="flex items-start gap-4">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{
                                        border: "1px solid rgba(196, 168, 130, 0.25)",
                                    }}
                                >
                                    <MapPin size={16} strokeWidth={1.5} className="text-accent" />
                                </div>
                                <div>
                                    <p className="text-[12px] text-text-muted font-normal tracking-[0.08em] uppercase mb-1">
                                        Studio Address
                                    </p>
                                    <p className="text-sm text-dark font-light leading-relaxed">
                                        42 Rue de la Paix
                                        <br />
                                        Paris, 75002, France
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{
                                        border: "1px solid rgba(196, 168, 130, 0.25)",
                                    }}
                                >
                                    <Phone size={16} strokeWidth={1.5} className="text-accent" />
                                </div>
                                <div>
                                    <p className="text-[12px] text-text-muted font-normal tracking-[0.08em] uppercase mb-1">
                                        Phone
                                    </p>
                                    <a
                                        href="tel:+33142606060"
                                        className="text-sm text-dark font-light hover:text-accent transition-colors duration-200"
                                    >
                                        +33 1 42 60 60 60
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{
                                        border: "1px solid rgba(196, 168, 130, 0.25)",
                                    }}
                                >
                                    <Mail size={16} strokeWidth={1.5} className="text-accent" />
                                </div>
                                <div>
                                    <p className="text-[12px] text-text-muted font-normal tracking-[0.08em] uppercase mb-1">
                                        Email
                                    </p>
                                    <a
                                        href="mailto:hello@soma.studio"
                                        className="text-sm text-dark font-light hover:text-accent transition-colors duration-200"
                                    >
                                        hello@soma.studio
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.15,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                    >
                        <div
                            className="bg-bg-light/50 rounded-2xl p-8 lg:p-10"
                            style={{
                                border: "1px solid rgba(196, 168, 130, 0.15)",
                            }}
                        >
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-16 text-center"
                                >
                                    <CheckCircle
                                        size={40}
                                        strokeWidth={1.5}
                                        className="text-accent mb-4"
                                    />
                                    <h3 className="soma-heading text-lg text-dark mb-2">
                                        Message Sent
                                    </h3>
                                    <p className="text-sm text-text-muted font-light">
                                        Thank you for reaching out. We&apos;ll respond within 24
                                        hours.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className="block text-[11px] text-text-muted font-normal tracking-[0.08em] uppercase mb-2"
                                            >
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                id="contact-name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Your name"
                                                required
                                                className={inputClasses}
                                                style={{
                                                    border: "1px solid rgba(196, 168, 130, 0.2)",
                                                }}
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="block text-[11px] text-text-muted font-normal tracking-[0.08em] uppercase mb-2"
                                            >
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                id="contact-email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="your@email.com"
                                                required
                                                className={inputClasses}
                                                style={{
                                                    border: "1px solid rgba(196, 168, 130, 0.2)",
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label
                                                htmlFor="contact-phone"
                                                className="block text-[11px] text-text-muted font-normal tracking-[0.08em] uppercase mb-2"
                                            >
                                                Phone
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                id="contact-phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+1 (555) 000-0000"
                                                className={inputClasses}
                                                style={{
                                                    border: "1px solid rgba(196, 168, 130, 0.2)",
                                                }}
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="contact-project-type"
                                                className="block text-[11px] text-text-muted font-normal tracking-[0.08em] uppercase mb-2"
                                            >
                                                Project Type
                                            </label>
                                            <select
                                                name="projectType"
                                                id="contact-project-type"
                                                value={formData.projectType}
                                                onChange={handleChange}
                                                className={`${inputClasses} appearance-none cursor-pointer`}
                                                style={{
                                                    border: "1px solid rgba(196, 168, 130, 0.2)",
                                                }}
                                            >
                                                <option value="">Select type</option>
                                                <option value="residential">Residential</option>
                                                <option value="commercial">Commercial</option>
                                                <option value="interior">Interior Design</option>
                                                <option value="urban">Urban Planning</option>
                                                <option value="renovation">Renovation</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="block text-[11px] text-text-muted font-normal tracking-[0.08em] uppercase mb-2"
                                        >
                                            Your Message
                                        </label>
                                        <textarea
                                            name="message"
                                            id="contact-message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us about your project vision..."
                                            required
                                            rows={5}
                                            className={`${inputClasses} resize-none`}
                                            style={{
                                                border: "1px solid rgba(196, 168, 130, 0.2)",
                                            }}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-accent-light transition-all duration-200 active:scale-[0.98] mt-2 cursor-pointer"
                                        id="contact-submit"
                                    >
                                        Send Message
                                        <Send size={14} strokeWidth={1.5} />
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
