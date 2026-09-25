"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Dumbbell,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const categoryIcons = {
  "sports-nutrition": Dumbbell,
  "lifestyle-wellness": HeartPulse,
} as const;

const categoryVisuals = {
  "sports-nutrition": {
    image: "/products/Kong-Hybrid-Whey-Belgian-Chocolate-1KG-Front-View.png",
    label: "PERFORMANCE",
    statement: "TRAIN HARD.\nRECOVER SMART.",
    number: "01",
    photo:
      "https://images.pexels.com/photos/4164848/pexels-photo-4164848.jpeg?auto=compress&cs=tinysrgb&w=1800",
  },
  "lifestyle-wellness": {
    image: "/products/Plat-Omega3-FishOil1000mg-FrontView-trans.png",
    label: "LIFESTYLE",
    statement: "EVERYDAY\nWELLNESS.",
    number: "02",
    photo:
      "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=1800",
  },
} as const;

const categoryDescriptions = {
  "sports-nutrition":
    "Performance-focused nutrition for training, recovery, strength and the work you put in.",
  "lifestyle-wellness":
    "Everyday wellness essentials designed to support the routine beyond the gym.",
} as const;

export function Categories() {
  const reduceMotion = useReducedMotion();

  const categories = [
    {
      id: "sports-nutrition",
      name: "Sports Nutrition",
      slug: "sports-nutrition",
      description: categoryDescriptions["sports-nutrition"],
      sort_order: 1,
    },
    {
      id: "lifestyle-wellness",
      name: "Lifestyle / Wellness",
      slug: "lifestyle-wellness",
      description: categoryDescriptions["lifestyle-wellness"],
      sort_order: 2,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#e8e1d8] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
      {/* =========================================================
          ATMOSPHERE
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, 35, 0],
                  y: [0, -25, 0],
                  scale: [1, 1.06, 1],
                }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(53,30,41,0.1),transparent_68%)] blur-3xl"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -30, 0],
                  y: [0, 20, 0],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 bottom-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.16),transparent_68%)] blur-3xl"
        />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(53,30,41,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(53,30,41,0.7)_1px,transparent_1px)] [background-size:100px_100px]" />
      </div>

      <div className="relative mx-auto max-w-[1550px]">
        {/* =======================================================
            SECTION INTRO
        ======================================================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 28,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.75,
            ease: "easeOut",
          }}
          className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--kong-copper-dark)]">
                02
              </span>

              <span className="h-px w-12 bg-[var(--kong-copper)]" />

              <span className="kong-eyebrow text-[var(--kong-plum-soft)]">
                ENTER THE KONG WORLD
              </span>
            </div>

            <h2 className="mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.82] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[7.5rem]">
              TWO WORLDS.
              <br />
              <span className="text-[var(--kong-copper-dark)]">
                ONE SYSTEM.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[var(--kong-ink-soft)] lg:pb-2">
            From hard training days to everyday wellness, explore the Kong
            system through two distinct nutrition worlds.
          </p>
        </motion.div>

        {/* =======================================================
            CATEGORY CARDS
        ======================================================= */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {categories.map((category, index) => {
            const visual =
              categoryVisuals[
                category.slug as keyof typeof categoryVisuals
              ];

            if (!visual) return null;

            const Icon =
              categoryIcons[
                category.slug as keyof typeof categoryIcons
              ] ?? Dumbbell;

            const performance = category.slug === "sports-nutrition";

            return (
              <motion.div
                key={category.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 45,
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
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={`/shop?category=${category.slug}`}
                  className="group relative block min-h-[650px] overflow-hidden rounded-[38px] border border-white/50 shadow-[0_35px_100px_rgba(41,37,38,0.13)] sm:min-h-[760px]"
                >
                  {/* =================================================
                      PHOTOGRAPHY
                  ================================================= */}
                  <motion.div
                    className="absolute inset-[-3%]"
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            scale: [1, 1.018, 1],
                          }
                    }
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-[1800ms] ease-out group-hover:scale-[1.045]"
                      style={{
                        backgroundImage: `url("${visual.photo}")`,
                      }}
                    />
                  </motion.div>

                  {/* =================================================
                      PHOTO TREATMENT
                  ================================================= */}
                  <div
                    className={`absolute inset-0 ${
                      performance
                        ? "bg-[linear-gradient(135deg,rgba(40,21,30,0.97),rgba(53,30,41,0.78)_45%,rgba(40,21,30,0.72))]"
                        : "bg-[linear-gradient(135deg,rgba(232,239,238,0.95),rgba(218,229,228,0.72)_45%,rgba(53,30,41,0.35))]"
                    }`}
                  />

                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            opacity: [0.55, 0.9, 0.55],
                            scale: [1, 1.08, 1],
                          }
                    }
                    transition={{
                      duration: 9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_65%_45%,rgba(196,151,126,0.2),transparent_30%)]"
                  />

                  {/* =================================================
                      EDITORIAL NUMBER
                  ================================================= */}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            y: [0, -8, 0],
                          }
                    }
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`absolute right-[-2%] top-[-5%] select-none font-display text-[18rem] font-semibold leading-none tracking-[-0.12em] transition-transform duration-1000 group-hover:translate-x-5 ${
                      performance
                        ? "text-white/[0.045]"
                        : "text-[var(--kong-plum)]/[0.055]"
                    }`}
                  >
                    {visual.number}
                  </motion.div>

                  {/* =================================================
                      PRODUCT ATMOSPHERE
                  ================================================= */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              scale: [1, 1.05, 1],
                              opacity: [0.65, 0.9, 0.65],
                            }
                      }
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`absolute h-[330px] w-[330px] rounded-full blur-3xl transition-transform duration-1000 group-hover:scale-125 sm:h-[450px] sm:w-[450px] ${
                        performance ? "bg-[#a9785d]/20" : "bg-white/45"
                      }`}
                    />

                    <motion.div
                      className="relative h-[430px] w-[300px] sm:h-[560px] sm:w-[390px]"
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -20,
                              rotate: 1.5,
                              scale: 1.025,
                            }
                      }
                      transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Image
                        src={visual.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 640px) 300px, 390px"
                        className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.35)]"
                      />
                    </motion.div>
                  </div>

                  {/* =================================================
                      ORBIT RINGS
                  ================================================= */}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            rotate: 360,
                          }
                    }
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className={`absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-1000 group-hover:scale-110 sm:h-[500px] sm:w-[500px] ${
                      performance
                        ? "border-[#c4977e]/20"
                        : "border-white/40"
                    }`}
                  >
                    <span
                      className={`absolute left-[15%] top-[-4px] h-2.5 w-2.5 rounded-full ${
                        performance
                          ? "bg-[#c4977e] shadow-[0_0_20px_6px_rgba(196,151,126,0.28)]"
                          : "bg-white shadow-[0_0_18px_5px_rgba(255,255,255,0.3)]"
                      }`}
                    />
                  </motion.div>

                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            rotate: -360,
                          }
                    }
                    transition={{
                      duration: 42,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className={`absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed transition-transform duration-[1500ms] group-hover:rotate-12 sm:h-[600px] sm:w-[600px] ${
                      performance
                        ? "border-white/10"
                        : "border-[var(--kong-plum)]/10"
                    }`}
                  />

                  {/* =================================================
                      TOP CONTROLS
                  ================================================= */}
                  <div className="absolute left-6 right-6 top-6 z-20 flex justify-between sm:left-9 sm:right-9 sm:top-9">
                    <motion.div
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -2,
                              scale: 1.04,
                            }
                      }
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-xl ${
                        performance
                          ? "border border-white/10 bg-white/10 text-[#c4977e]"
                          : "border border-white/50 bg-white/35 text-[var(--kong-plum)]"
                      }`}
                    >
                      <Icon size={21} strokeWidth={1.5} />
                    </motion.div>

                    <motion.div
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              rotate: 45,
                              scale: 1.05,
                            }
                      }
                      transition={{
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${
                        performance
                          ? "bg-[#a9785d] text-white"
                          : "bg-white text-[var(--kong-plum)]"
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </div>

                  {/* =================================================
                      BOTTOM CONTENT
                  ================================================= */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-9">
                    <motion.div
                      initial={{
                        scaleX: 0,
                        transformOrigin: "left",
                      }}
                      whileInView={{
                        scaleX: 1,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.2,
                      }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.12 + 0.2,
                        ease: "easeOut",
                      }}
                      className={`mb-5 h-px ${
                        performance
                          ? "bg-white/15"
                          : "bg-[var(--kong-plum)]/15"
                      }`}
                    />

                    <div className="flex items-center gap-3">
                      <Sparkles
                        size={13}
                        className={
                          performance
                            ? "text-[#c4977e]"
                            : "text-[var(--kong-copper-dark)]"
                        }
                      />

                      <span
                        className={`kong-eyebrow ${
                          performance
                            ? "text-[#c4977e]"
                            : "text-[var(--kong-copper-dark)]"
                        }`}
                      >
                        {visual.label} / 0{index + 1}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 whitespace-pre-line font-display text-4xl font-semibold leading-[0.88] tracking-[-0.055em] sm:text-6xl ${
                        performance
                          ? "text-white"
                          : "text-[var(--kong-plum)]"
                      }`}
                    >
                      {visual.statement}
                    </h3>

                    <p
                      className={`mt-5 max-w-lg text-sm leading-6 ${
                        performance
                          ? "text-white/55"
                          : "text-[var(--kong-ink-soft)]"
                      }`}
                    >
                      {category.description}
                    </p>

                    <div
                      className={`mt-7 font-mono text-[9px] tracking-[0.25em] transition-transform duration-500 group-hover:translate-x-2 ${
                        performance
                          ? "text-white/40"
                          : "text-[var(--kong-muted)]"
                      }`}
                    >
                      ENTER COLLECTION →
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}