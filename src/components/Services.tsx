"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { services } from "@/data/site-data";

const ServiceModal = ({
    service,
    onClose,
}: {
    service: (typeof services)[0];
    onClose: () => void;
}) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6"
        onClick={onClose}
    >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" />

        {/* Modal */}
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative bg-bg-warm rounded-2xl overflow-hidden max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            style={{ border: "1px solid rgba(196, 168, 130, 0.2)" }}
            onClick={(e) => e.stopPropagation()}
        >
            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-bg-warm/90 backdrop-blur rounded-lg flex items-center justify-center hover:bg-bg-light transition-colors cursor-pointer"
                aria-label="Close"
            >
                <X size={16} strokeWidth={1.5} className="text-dark" />
            </button>

            {/* Image */}
            <div className="relative w-full aspect-[16/9]">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover brand-photo"
                    sizes="(max-width: 768px) 100vw, 640px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10">
                <h3 className="soma-heading text-xl lg:text-2xl text-dark mb-4">
                    {service.title}
                </h3>
                <p className="text-text-muted text-[15px] leading-[1.7] font-light mb-6">
                    {service.description}
                </p>
                <p className="text-text-muted text-[15px] leading-[1.7] font-light mb-8">
                    Our team of specialists brings decades of combined experience to every
                    project. We pride ourselves on a collaborative approach that ensures
                    your vision is realised with precision, from initial concept through to
                    final execution. Every detail is considered, every material carefully
                    selected.
                </p>
                <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark text-[13px] font-medium tracking-[0.05em] uppercase rounded-lg hover:bg-accent-light transition-all duration-200"
                >
                    Start a Project
                    <ArrowRight size={14} strokeWidth={1.5} />
                </a>
            </div>
        </motion.div>
    </motion.div>
);

const ServiceCard = ({
    service,
    index,
    onReadMore,
}: {
    service: (typeof services)[0];
    index: number;
    onReadMore: () => void;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            whileHover={{ y: -6, transition: { duration: 0.35, ease: "easeOut" } }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ border: "1px solid rgba(196, 168, 130, 0.15)" }}
            id={`service-card-${service.id}`}
            onClick={onReadMore}
        >
            {/* Background Image — fills the full card */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover brand-photo group-hover:scale-[1.05] transition-transform duration-[700ms] ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
            </div>

            {/* Title bar — frosted glass at bottom */}
            <div className="absolute bottom-0 left-0 right-0 z-10">
                <div
                    className="flex items-center justify-between px-5 py-4 lg:px-6 lg:py-5"
                    style={{
                        background: "rgba(28, 28, 28, 0.65)",
                        backdropFilter: "blur(16px)",
                        WebkitBackdropFilter: "blur(16px)",
                    }}
                >
                    {/* Service number + title */}
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] font-normal tracking-[0.1em] text-accent/70">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div
                            className="w-[1px] h-4"
                            style={{ background: "rgba(196, 168, 130, 0.3)" }}
                        />
                        <h3 className="soma-heading text-[13px] lg:text-sm text-bg-light">
                            {service.title}
                        </h3>
                    </div>

                    {/* Small arrow button */}
                    <div
                        className="w-8 h-8 rounded-md flex items-center justify-center bg-accent/0 group-hover:bg-accent transition-all duration-300 flex-shrink-0"
                        style={{
                            border: "1px solid rgba(196, 168, 130, 0.4)",
                        }}
                    >
                        <ArrowUpRight
                            size={14}
                            strokeWidth={1.5}
                            className="text-accent group-hover:text-dark transition-colors duration-300"
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Services = () => {
    const [selectedService, setSelectedService] = useState<
        (typeof services)[0] | null
    >(null);

    return (
        <>
            <section
                id="services"
                className="py-24 lg:py-36"
                style={{
                    background: "linear-gradient(180deg, #FAF7F4 0%, #F5F0EB 100%)",
                }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="soma-heading text-2xl lg:text-[32px] text-dark">
                                Our Services
                            </h2>
                        </motion.div>
                        <motion.a
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            href="#contact"
                            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-normal tracking-[0.08em] uppercase rounded-lg hover:bg-dark/5 transition-all duration-200 text-text-muted hover:text-dark"
                            style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                            id="services-view-all"
                        >
                            Get a Quote
                            <ArrowRight size={13} strokeWidth={1.5} />
                        </motion.a>
                    </div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-text-muted text-[15px] font-light leading-[1.7] max-w-xl mb-14"
                    >
                        From initial concept to final walkthrough, we offer a comprehensive
                        suite of architectural services tailored to bring your vision to life
                        with precision and warmth.
                    </motion.p>

                    {/* Service Cards Grid — 3 columns */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                        {services.map((service, i) => (
                            <ServiceCard
                                key={service.id}
                                service={service}
                                index={i}
                                onReadMore={() => setSelectedService(service)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Detail Modal */}
            <AnimatePresence>
                {selectedService && (
                    <ServiceModal
                        service={selectedService}
                        onClose={() => setSelectedService(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Services;
