"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";
import { reviews } from "@/data/site-data";

const Reviews = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const goTo = (dir: number) => {
        setActiveIndex((prev) => {
            const next = prev + dir;
            if (next < 0) return reviews.length - 1;
            if (next >= reviews.length) return 0;
            return next;
        });
    };

    const activeReview = reviews[activeIndex];

    return (
        <section
            id="reviews"
            className="py-24 lg:py-36"
            style={{
                background: "linear-gradient(180deg, #FAF7F4 0%, #F5F0EB 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Header */}
                <div className="flex items-end justify-between mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="soma-heading text-2xl lg:text-[32px] text-dark"
                    >
                        Client Testimonials
                    </motion.h2>
                </div>

                <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
                    {/* Featured Testimonial */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Quote
                            size={32}
                            strokeWidth={1}
                            className="text-accent mb-8"
                        />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                            >
                                <p className="soma-display text-xl lg:text-2xl text-dark leading-[1.5] mb-8">
                                    &ldquo;{activeReview.text}&rdquo;
                                </p>

                                <div
                                    className="w-12 mb-6"
                                    style={{
                                        borderBottom: "1px solid rgba(196, 168, 130, 0.4)",
                                    }}
                                />

                                <div className="flex items-center gap-4">
                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                                        <Image
                                            src={activeReview.avatar}
                                            alt={activeReview.name}
                                            fill
                                            className="object-cover brand-photo"
                                            sizes="48px"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-dark tracking-[0.03em]">
                                            {activeReview.name}
                                        </p>
                                        <p className="text-[12px] text-text-muted font-light tracking-[0.03em]">
                                            {activeReview.role}
                                        </p>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-1 mt-4">
                                    {[...Array(activeReview.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={14}
                                            strokeWidth={1.5}
                                            className="text-accent fill-accent"
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex items-center gap-3 mt-10">
                            <button
                                onClick={() => goTo(-1)}
                                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-dark/5 transition-all duration-200 group"
                                style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                                aria-label="Previous review"
                                id="reviews-prev"
                            >
                                <ArrowLeft
                                    size={16}
                                    strokeWidth={1.5}
                                    className="text-text-muted group-hover:text-dark transition-colors"
                                />
                            </button>
                            <button
                                onClick={() => goTo(1)}
                                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-dark/5 transition-all duration-200 group"
                                style={{ border: "1px solid rgba(196, 168, 130, 0.3)" }}
                                aria-label="Next review"
                                id="reviews-next"
                            >
                                <ArrowRight
                                    size={16}
                                    strokeWidth={1.5}
                                    className="text-text-muted group-hover:text-dark transition-colors"
                                />
                            </button>
                            <span className="text-[11px] text-text-muted ml-1 font-normal tracking-[0.1em] uppercase">
                                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                {String(reviews.length).padStart(2, "0")}
                            </span>
                        </div>
                    </motion.div>

                    {/* Grid of all reviews as small cards */}
                    <div className="grid grid-cols-2 gap-4">
                        {reviews.map((review, i) => (
                            <motion.button
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                onClick={() => setActiveIndex(i)}
                                className={`text-left p-5 lg:p-6 rounded-xl transition-all duration-300 cursor-pointer ${activeIndex === i
                                        ? "bg-bg-warm shadow-[0_4px_20px_rgba(28,28,28,0.1)]"
                                        : "bg-transparent hover:bg-bg-warm/60"
                                    }`}
                                style={{
                                    border:
                                        activeIndex === i
                                            ? "1px solid rgba(196, 168, 130, 0.3)"
                                            : "1px solid rgba(196, 168, 130, 0.1)",
                                }}
                                id={`review-card-${review.id}`}
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="relative w-8 h-8 rounded-md overflow-hidden flex-shrink-0">
                                        <Image
                                            src={review.avatar}
                                            alt={review.name}
                                            fill
                                            className="object-cover brand-photo"
                                            sizes="32px"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[13px] font-medium text-dark truncate">
                                            {review.name}
                                        </p>
                                        <p className="text-[11px] text-text-muted font-light truncate">
                                            {review.role}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-[13px] text-text-muted font-light leading-relaxed line-clamp-3">
                                    &ldquo;{review.text}&rdquo;
                                </p>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
