"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Clock3,
    Dumbbell,
    HeartPulse,
    Play,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Utensils,
    X,
    Zap,
} from "lucide-react";

const KONG_VIDEO_URL = process.env.NEXT_PUBLIC_KONG_VIDEO_URL ?? "";

const goals = [
    {
        number: "01",
        title: "BUILD",
        text: "Mass, protein and nutrition built around consistent training.",
        href: "/shop?search=gainer",
        image:
            "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1400",
        icon: Dumbbell,
    },
    {
        number: "02",
        title: "PERFORM",
        text: "Focused sports nutrition for the work inside every session.",
        href: "/shop?category=sports-nutrition",
        image:
            "https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=1400",
        icon: Zap,
    },
    {
        number: "03",
        title: "RECOVER",
        text: "Make recovery and daily nutrition part of the system.",
        href: "/shop?search=protein",
        image:
            "https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg?auto=compress&cs=tinysrgb&w=1400",
        icon: RotateCcw,
    },
    {
        number: "04",
        title: "WELLNESS",
        text: "Everyday wellness products for the routine beyond training.",
        href: "/shop?category=lifestyle-wellness",
        image:
            "https://images.pexels.com/photos/4046538/pexels-photo-4046538.jpeg?auto=compress&cs=tinysrgb&w=1400",
        icon: HeartPulse,
    },
];

const systemItems = [
    {
        number: "01",
        title: "SPORTS NUTRITION",
        text: "Protein / Mass / Performance",
    },
    {
        number: "02",
        title: "LIFESTYLE",
        text: "Wellness / Everyday",
    },
    {
        number: "03",
        title: "REAL PRODUCTS",
        text: "Built around the Kong collection",
    },
    {
        number: "04",
        title: "YOUR ROUTINE",
        text: "Choose by goal and need",
    },
];

const trustItems = [
    {
        number: "01",
        title: "REAL PRODUCTS",
        text: "Clear Kong product presentation with actual product imagery.",
        icon: ShieldCheck,
    },
    {
        number: "02",
        title: "CLEAR INFORMATION",
        text: "Explore product details, ingredients, nutrition and usage information.",
        icon: Sparkles,
    },
    {
        number: "03",
        title: "SECURE CHECKOUT",
        text: "A streamlined online shopping and payment experience.",
        icon: ShieldCheck,
    },
    {
        number: "04",
        title: "BUILT FOR ROUTINES",
        text: "Shop by product, goal and the needs of your everyday routine.",
        icon: Dumbbell,
    },
];

const benefits = [
    {
        number: "01",
        title: "DAILY PROTEIN",
        text: "A convenient way to add protein to an everyday nutrition routine.",
    },
    {
        number: "02",
        title: "TRAINING SUPPORT",
        text: "Fits naturally alongside a consistent training and nutrition routine.",
    },
    {
        number: "03",
        title: "EASY TO USE",
        text: "A practical format that can be incorporated into the day.",
    },
    {
        number: "04",
        title: "CONSISTENCY",
        text: "Makes it easier to repeat a simple nutrition habit.",
    },
];

const routineCards = [
    {
        number: "01",
        title: "AFTER TRAINING",
        text: "A convenient time to include protein as part of your post-training nutrition.",
        icon: Dumbbell,
    },
    {
        number: "02",
        title: "BETWEEN MEALS",
        text: "Useful when you want a practical protein option between regular meals.",
        icon: Clock3,
    },
    {
        number: "03",
        title: "WITH YOUR MEAL PLAN",
        text: "Use it as one component of a balanced daily nutrition routine.",
        icon: Utensils,
    },
];

const reveal = {
    hidden: {
        opacity: 0,
        y: 45,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
        },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.06,
        },
    },
};

export function EditorialSections() {
    const reduceMotion = useReducedMotion();
    const [videoOpen, setVideoOpen] = useState(false);

    const motionEnabled = !reduceMotion;

    return (
        <>
            {/* =========================================================
          KONG FILM
      ========================================================= */}
            <section className="relative overflow-hidden bg-[#171216] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36 xl:px-16">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -right-40 top-[-20%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.14),transparent_68%)] blur-2xl" />

                    <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />
                </div>

                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                    >
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] tracking-[0.3em] text-[#c4977e]">
                                04
                            </span>

                            <span className="h-px w-12 bg-[#a9785d]" />

                            <span className="kong-eyebrow text-white/55">
                                KONG FILM / THE ROUTINE
                            </span>
                        </div>

                        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
                            <h2 className="font-display text-5xl font-semibold leading-[0.82] tracking-[-0.07em] sm:text-7xl lg:text-[7rem]">
                                SEE THE
                                <br />
                                <span className="text-[#c4977e]">WORK.</span>
                            </h2>

                            <p className="max-w-md leading-7 text-white/50 lg:pb-2">
                                A closer look at the products, routines and training culture
                                behind Kong.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: motionEnabled ? 30 : 0,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.18,
                        }}
                        transition={{
                            duration: 0.55,
                            ease: "easeOut",
                        }}
                        className="group relative mt-14 min-h-[500px] overflow-hidden rounded-[34px] border border-white/10 bg-[#24161d] sm:min-h-[620px] lg:min-h-[700px]"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.015]"
                            style={{
                                backgroundImage:
                                    'url("https://images.pexels.com/photos/32695888/pexels-photo-32695888.jpeg?auto=compress&cs=tinysrgb&w=1800")',
                            }}
                        />

                        <div className="absolute inset-0 bg-[#24161d]/65 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-[linear-gradient(90deg,#171216_0%,rgba(23,18,22,0.72)_45%,rgba(23,18,22,0.2)_100%)]" />
                        <div className="absolute inset-0 bg-[linear-gradient(0deg,#171216_0%,transparent_55%)]" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <button
                                type="button"
                                onClick={() => {
                                    if (KONG_VIDEO_URL) {
                                        setVideoOpen(true);
                                    }
                                }}
                                disabled={!KONG_VIDEO_URL}
                                aria-label={
                                    KONG_VIDEO_URL
                                        ? "Play Kong film"
                                        : "Kong film coming soon"
                                }
                                className={`flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-lg transition-transform duration-200 sm:h-28 sm:w-28 ${KONG_VIDEO_URL
                                    ? "hover:scale-105"
                                    : "cursor-default opacity-80"
                                    }`}
                            >
                                <Play size={26} fill="currentColor" className="ml-1" />
                            </button>
                        </div>

                        <div className="absolute left-6 right-6 top-6 flex items-center justify-between sm:left-8 sm:right-8 sm:top-8">
                            <div className="flex items-center gap-3">
                                <span className="h-2 w-2 rounded-full bg-[#c4977e]" />

                                <span className="font-mono text-[9px] tracking-[0.25em] text-white/50">
                                    KONG / ORIGINAL FILM
                                </span>
                            </div>

                            <span className="font-mono text-[9px] tracking-[0.2em] text-white/35">
                                {KONG_VIDEO_URL ? "READY / PLAY" : "COMING SOON"}
                            </span>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
                            <div className="max-w-2xl">
                                <p className="kong-eyebrow text-[#c4977e]">
                                    KONG HYBRID WHEY
                                </p>

                                <h3 className="mt-4 font-display text-4xl font-semibold leading-[0.88] tracking-[-0.06em] sm:text-6xl">
                                    PROTEIN FOR
                                    <br />
                                    <span className="text-[#c4977e]">THE ROUTINE.</span>
                                </h3>

                                <p className="mt-5 max-w-lg text-sm leading-6 text-white/55 sm:text-base">
                                    Training, nutrition and consistency — use this space for
                                    your Kong product film and brand story.
                                </p>
                            </div>
                        </div>

                        <div className="pointer-events-none absolute bottom-[-120px] right-[-120px] h-[380px] w-[380px] rounded-full border border-[#c4977e]/10" />
                    </motion.div>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-mono text-[9px] tracking-[0.22em] text-white/30">
                            VIDEO READY / KONG ORIGINAL CONTENT
                        </p>

                        <p className="text-sm text-white/35">
                            {KONG_VIDEO_URL
                                ? "Your Kong film is ready to play."
                                : "Add your Kong video URL when the final footage is ready."}
                        </p>
                    </div>
                </div>
            </section>

            {/* =========================================================
          WHY KONG HYBRID WHEY
      ========================================================= */}
            <section className="relative overflow-hidden bg-[var(--kong-porcelain)] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
                <div className="pointer-events-none absolute -right-40 top-20 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.09),transparent_68%)] blur-2xl" />

                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center"
                    >
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                05 / WHY PROTEIN
                            </p>

                            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[6.5rem]">
                                MAKE IT
                                <br />
                                <span className="text-[var(--kong-copper-dark)]">PART OF</span>
                                <br />
                                THE ROUTINE.
                            </h2>

                            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--kong-ink-soft)]">
                                Protein is an important part of nutrition, and whey can be a
                                convenient way to add protein to the day. Kong Hybrid Whey is
                                designed to fit alongside regular meals, training and everyday habits.
                            </p>
                        </div>

                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            {benefits.map((benefit) => (
                                <motion.div
                                    key={benefit.number}
                                    variants={reveal}
                                    className="rounded-[24px] border border-[var(--border-subtle)] bg-white/45 p-6 transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-[9px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                            {benefit.number}
                                        </span>

                                        <Check
                                            size={15}
                                            className="text-[var(--kong-copper-dark)]"
                                        />
                                    </div>

                                    <h3 className="mt-9 font-display text-xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[var(--kong-ink-soft)]">
                                        {benefit.text}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          WHEY EDUCATION
      ========================================================= */}
            <section className="relative overflow-hidden bg-[#f0ebe4] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                    >
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--kong-copper-dark)]">
                                06
                            </span>

                            <span className="h-px w-12 bg-[var(--kong-copper)]" />

                            <span className="kong-eyebrow text-[var(--kong-plum-soft)]">
                                UNDERSTAND HYBRID WHEY
                            </span>
                        </div>

                        <div className="mt-6 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
                            <h2 className="font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[6.5rem]">
                                WHAT IS
                                <br />
                                <span className="text-[var(--kong-copper-dark)]">WHEY?</span>
                            </h2>

                            <p className="max-w-2xl text-lg leading-8 text-[var(--kong-ink-soft)]">
                                Whey protein is a protein source derived from milk. For people
                                who use protein supplements, whey can be a convenient option
                                when they want to increase their protein intake without adding
                                another full meal.
                            </p>
                        </div>
                    </motion.div>

                    <div className="mt-14 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
                        <motion.div
                            initial={{
                                opacity: 0,
                                x: motionEnabled ? -20 : 0,
                            }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative min-h-[520px] overflow-hidden rounded-[32px] bg-[var(--kong-plum)]"
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(196,151,126,0.18),transparent_32%)]" />

                            <div className="absolute inset-x-0 bottom-0 h-[70%] bg-[linear-gradient(0deg,rgba(23,18,22,0.75),transparent)]" />

                            <img
                                src="/products/Kong-Hybrid-Whey-Belgian-Chocolate-1KG-Front-View.png"
                                alt="Kong Hybrid Whey Belgian Chocolate"
                                loading="lazy"
                                decoding="async"
                                className="absolute left-1/2 top-1/2 h-[78%] w-auto max-w-[78%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.28)]"
                            />

                            <div className="absolute left-7 top-7">
                                <p className="kong-eyebrow text-[#c4977e]">KONG HYBRID WHEY</p>

                                <p className="mt-2 font-display text-2xl font-semibold text-white">
                                    KNOW YOUR PROTEIN.
                                </p>
                            </div>

                            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
                                <span className="font-mono text-[9px] tracking-[0.2em] text-white/40">
                                    PRODUCT / REAL IMAGE
                                </span>

                                <Link
                                    href="/shop"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-transform hover:rotate-45"
                                >
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            {[
                                {
                                    title: "A PROTEIN SOURCE",
                                    text: "Whey provides protein that can contribute to your daily protein intake.",
                                },
                                {
                                    title: "A CONVENIENT FORMAT",
                                    text: "A shake can be easier to prepare when a full meal is not practical.",
                                },
                                {
                                    title: "PART OF A BALANCED DIET",
                                    text: "Protein supplements complement normal food choices rather than replacing a varied diet.",
                                },
                                {
                                    title: "USE IT YOUR WAY",
                                    text: "The best time to use protein depends on your own meals, schedule and training routine.",
                                },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    variants={reveal}
                                    className="rounded-[26px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] p-7"
                                >
                                    <span className="font-mono text-[9px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-12 font-display text-xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[var(--kong-ink-soft)]">
                                        {item.text}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* =========================================================
          WHEN TO USE IT
      ========================================================= */}
            <section className="relative overflow-hidden bg-[var(--kong-plum)] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32 xl:px-16">
                <div className="pointer-events-none absolute right-[-180px] top-[-180px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(196,151,126,0.14),transparent_65%)] blur-2xl" />

                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                    >
                        <p className="kong-eyebrow text-[#c4977e]">
                            07 / BUILD YOUR ROUTINE
                        </p>

                        <div className="mt-6 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
                            <h2 className="font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] sm:text-7xl lg:text-[6rem]">
                                FIT IT
                                <br />
                                INTO
                                <br />
                                <span className="text-[#c4977e]">YOUR DAY.</span>
                            </h2>

                            <p className="max-w-xl text-lg leading-8 text-white/55">
                                There is no single required time for protein. What matters is
                                how it fits into your overall meals, nutrition and training
                                routine.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-14 grid gap-4 md:grid-cols-3"
                    >
                        {routineCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <motion.div
                                    key={card.number}
                                    variants={reveal}
                                    className="group rounded-[28px] border border-white/10 bg-white/[0.045] p-7 transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-[9px] tracking-[0.25em] text-[#c4977e]">
                                            {card.number}
                                        </span>

                                        <Icon
                                            size={18}
                                            strokeWidth={1.5}
                                            className="text-[#c4977e]"
                                        />
                                    </div>

                                    <h3 className="mt-14 font-display text-2xl font-semibold tracking-[-0.04em]">
                                        {card.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-white/50">
                                        {card.text}
                                    </p>

                                    <div className="mt-8 h-px w-full bg-white/10 transition-colors group-hover:bg-[#c4977e]" />
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          PRODUCT KNOWLEDGE
      ========================================================= */}
            <section className="relative overflow-hidden bg-[#e8e1d8] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-16">
                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                    >
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--kong-copper-dark)]">
                                08
                            </span>

                            <span className="h-px w-12 bg-[var(--kong-copper)]" />

                            <span className="kong-eyebrow text-[var(--kong-plum-soft)]">
                                KNOW WHAT YOU BUY
                            </span>
                        </div>

                        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
                            <h2 className="font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[6.5rem]">
                                READ THE
                                <br />
                                <span className="text-[var(--kong-copper-dark)]">DETAILS.</span>
                            </h2>

                            <p className="max-w-md leading-7 text-[var(--kong-ink-soft)]">
                                Every product should make it easy to understand what you are
                                buying, how it fits your routine and where to find the full
                                product information.
                            </p>
                        </div>
                    </motion.div>

                    <div className="mt-14 grid gap-4 md:grid-cols-3">
                        {[
                            {
                                title: "INGREDIENTS",
                                text: "Explore the ingredient information available for the selected product.",
                            },
                            {
                                title: "NUTRITION",
                                text: "Review the available nutrition information before choosing a product.",
                            },
                            {
                                title: "USAGE",
                                text: "Follow the product-specific directions and information provided on the product page.",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{
                                    opacity: 0,
                                    y: motionEnabled ? 20 : 0,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.05,
                                    ease: "easeOut",
                                }}
                                className="group relative overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] p-7 transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div className="absolute right-[-40px] top-[-40px] h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.08),transparent_70%)]" />

                                <div className="relative">
                                    <span className="font-mono text-[9px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-12 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[var(--kong-ink-soft)]">
                                        {item.text}
                                    </p>

                                    <Link
                                        href="/shop"
                                        className="mt-7 inline-flex items-center gap-2 font-display text-xs font-semibold text-[var(--kong-plum)]"
                                    >
                                        EXPLORE PRODUCTS
                                        <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
          SHOP BY GOAL
      ========================================================= */}
            <section className="relative overflow-hidden bg-[#1d1519] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36 xl:px-16">
                <div className="pointer-events-none absolute -right-40 top-[-10%] h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.13),transparent_65%)] blur-2xl" />

                <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.25 }}
                        variants={reveal}
                        className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]"
                    >
                        <div>
                            <div className="flex items-center gap-3">
                                <Sparkles size={13} className="text-[#c4977e]" />

                                <p className="kong-eyebrow text-[#c4977e]">
                                    KONG EDIT / 09
                                </p>
                            </div>

                            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] sm:text-7xl lg:text-[6.5rem]">
                                FIND
                                <br />
                                YOUR
                                <br />
                                <span className="text-[#c4977e]">WHY.</span>
                            </h2>

                            <p className="mt-7 max-w-md leading-7 text-white/50">
                                Start with the goal. Then build the nutrition routine around
                                the work you are already willing to put in.
                            </p>
                        </div>

                        <motion.div
                            variants={stagger}
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            {goals.map((goal) => {
                                const Icon = goal.icon;

                                return (
                                    <motion.div key={goal.number} variants={reveal}>
                                        <Link
                                            href={goal.href}
                                            className="group relative block min-h-[360px] overflow-hidden rounded-[30px] border border-white/10 bg-[#281b20]"
                                        >
                                            <div
                                                className="absolute inset-[-5%] bg-cover bg-center grayscale transition-transform duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                                                style={{
                                                    backgroundImage: `url("${goal.image}")`,
                                                }}
                                            />

                                            <div className="absolute inset-0 bg-[#24161d]/35 mix-blend-multiply" />

                                            <div className="absolute inset-0 bg-gradient-to-t from-[#1d1519] via-[#1d1519]/55 to-transparent" />

                                            <span className="absolute right-5 top-3 select-none font-display text-8xl font-semibold leading-none tracking-[-0.1em] text-white/[0.08]">
                                                {goal.number}
                                            </span>

                                            <div className="absolute left-5 right-5 top-5 flex justify-between">
                                                <span className="font-mono text-[9px] tracking-[0.25em] text-white/40">
                                                    {goal.number}
                                                </span>

                                                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/20 backdrop-blur-md">
                                                    <Icon size={15} />
                                                </div>
                                            </div>

                                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                                <h3 className="font-display text-3xl font-semibold tracking-[-0.05em]">
                                                    {goal.title}
                                                </h3>

                                                <p className="mt-2 max-w-xs text-sm leading-6 text-white/55">
                                                    {goal.text}
                                                </p>

                                                <div className="mt-5 flex items-center gap-2 font-display text-xs font-semibold text-[#c4977e]">
                                                    EXPLORE
                                                    <ArrowRight
                                                        size={14}
                                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                                    />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          TRUST
      ========================================================= */}
            <section className="relative overflow-hidden bg-[var(--kong-porcelain)] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
                <div className="pointer-events-none absolute -left-48 top-1/2 h-[650px] w-[650px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(53,30,41,0.05),transparent_68%)] blur-2xl" />

                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center"
                    >
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                10 / THE KONG STANDARD
                            </p>

                            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[6.5rem]">
                                BUY WITH
                                <br />
                                <span className="text-[var(--kong-copper-dark)]">CLARITY.</span>
                            </h2>

                            <p className="mt-7 max-w-md leading-7 text-[var(--kong-ink-soft)]">
                                Clear products. Useful information. Straightforward shopping.
                                Everything should help you make a more informed purchase.
                            </p>
                        </div>

                        <motion.div
                            variants={stagger}
                            className="grid gap-3 sm:grid-cols-2"
                        >
                            {trustItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <motion.div
                                        key={item.number}
                                        variants={reveal}
                                        className="group rounded-[25px] border border-[var(--border-subtle)] bg-white/50 p-7 transition-transform duration-300 hover:-translate-y-1 hover:bg-white"
                                    >
                                        <div className="flex items-start justify-between">
                                            <span className="font-mono text-[9px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                                {item.number}
                                            </span>

                                            <Icon
                                                size={18}
                                                strokeWidth={1.5}
                                                className="text-[var(--kong-copper-dark)]"
                                            />
                                        </div>

                                        <h3 className="mt-12 font-display text-xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-[var(--kong-ink-soft)]">
                                            {item.text}
                                        </p>

                                        <div className="mt-7 h-px w-full bg-[var(--border-subtle)] transition-colors duration-300 group-hover:bg-[var(--kong-copper)]" />
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          KONG SYSTEM
      ========================================================= */}
            <section className="relative overflow-hidden bg-[#e8e1d8] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-16">
                <div className="relative mx-auto max-w-[1550px]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
                    >
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                11 / KONG SYSTEM
                            </p>

                            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl">
                                ONE
                                <br />
                                <span className="text-[var(--kong-copper-dark)]">SYSTEM.</span>
                            </h2>

                            <p className="mt-7 max-w-md leading-7 text-[var(--kong-ink-soft)]">
                                Explore the collection by what your routine needs next.
                            </p>
                        </div>

                        <motion.div
                            variants={stagger}
                            className="grid gap-3 sm:grid-cols-2"
                        >
                            {systemItems.map((item) => (
                                <motion.div
                                    key={item.number}
                                    variants={reveal}
                                    className="group relative overflow-hidden rounded-[25px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] p-7 transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div className="relative">
                                        <div className="flex items-start justify-between">
                                            <span className="font-mono text-[9px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                                {item.number}
                                            </span>

                                            <ArrowUpRight
                                                size={15}
                                                className="text-[var(--kong-muted)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                                            />
                                        </div>

                                        <h3 className="mt-12 font-display text-xl font-semibold text-[var(--kong-plum)]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-[var(--kong-muted)]">
                                            {item.text}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          FINAL CTA
      ========================================================= */}
            <section className="relative overflow-hidden bg-[var(--kong-plum)] px-5 py-28 text-center sm:px-8 lg:py-40">
                <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,151,126,0.12),transparent_65%)] blur-2xl" />

                <div className="relative mx-auto max-w-5xl">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.35 }}
                        variants={reveal}
                    >
                        <p className="kong-eyebrow text-[#c4977e]">
                            KONG NUTRITION / 12
                        </p>

                        <h2 className="mt-7 font-display text-5xl font-semibold leading-[0.82] tracking-[-0.075em] text-[#f5f1ea] sm:text-7xl lg:text-[8rem]">
                            YOUR ROUTINE.
                            <br />
                            <span className="text-[#c4977e]">YOUR KONG.</span>
                        </h2>

                        <p className="mx-auto mt-8 max-w-xl text-base leading-7 text-white/55">
                            Explore sports nutrition and everyday wellness built around the
                            routine you want to keep.
                        </p>

                        <Link
                            href="/shop"
                            className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#f5f1ea] px-8 py-4 font-display text-sm font-semibold text-[#351e29] shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-1"
                        >
                            SHOP KONG

                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#351e29] text-[#f5f1ea] transition-transform duration-200 group-hover:rotate-45">
                                <ArrowUpRight size={14} />
                            </span>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* =========================================================
          VIDEO MODAL
      ========================================================= */}
            {videoOpen && KONG_VIDEO_URL ? (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
                    <button
                        type="button"
                        aria-label="Close video"
                        onClick={() => setVideoOpen(false)}
                        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                        <X size={18} />
                    </button>

                    <div className="w-full max-w-6xl overflow-hidden rounded-[24px] border border-white/10 bg-black shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                        <video
                            src={KONG_VIDEO_URL}
                            controls
                            autoPlay
                            playsInline
                            className="aspect-video w-full bg-black object-contain"
                        />
                    </div>
                </div>
            ) : null}
        </>
    );
}