"use client";

import Image from "next/image";
import Link from "next/link";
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
    <section className="relative overflow-hidden bg-[#08090b] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36 xl:px-16">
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
                  scale: [1, 1.08, 1],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-48 top-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(239,35,60,0.13),transparent_68%)] blur-3xl"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -30, 0],
                  y: [0, 25, 0],
                  scale: [1, 1.06, 1],
                }
          }
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-48 bottom-0 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(239,35,60,0.1),transparent_68%)] blur-3xl"
        />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:100px_100px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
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
              

              <span className="h-px w-12 bg-[#ef233c]" />

              <span className="font-mono text-[10px] font-medium tracking-[0.25em] text-white/50">
                ENTER THE KONG WORLD
              </span>
            </div>

            <h2 className="mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-white sm:text-7xl lg:text-[7.5rem]">
              TWO WORLDS.
              <br />
              <span className="text-[#ef233c]">ONE SYSTEM.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-white/50 lg:pb-2">
            From hard training days to everyday wellness, explore the Kong
            system through two distinct nutrition worlds.
          </p>
        </motion.div>

        {/* =======================================================
            CATEGORY CARDS
        ======================================================= */}

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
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
                  className="group relative block min-h-[650px] overflow-hidden rounded-[30px] border border-white/10 bg-[#111214] shadow-[0_35px_100px_rgba(0,0,0,0.35)] transition-all duration-700 hover:border-[#ef233c]/40 hover:shadow-[0_40px_120px_rgba(0,0,0,0.5)] sm:min-h-[760px]"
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
                      BLACK / RED PHOTO TREATMENT
                  ================================================= */}

                  <div className="absolute inset-0 bg-black/55" />

                  <div
                    className={`absolute inset-0 ${
                      performance
                        ? "bg-[linear-gradient(135deg,rgba(4,5,7,0.98),rgba(8,9,11,0.78)_42%,rgba(8,9,11,0.52)_72%,rgba(239,35,60,0.28))]"
                        : "bg-[linear-gradient(135deg,rgba(5,6,8,0.97),rgba(10,11,13,0.76)_42%,rgba(12,13,15,0.58)_72%,rgba(239,35,60,0.24))]"
                    }`}
                  />

                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            opacity: [0.35, 0.7, 0.35],
                            scale: [1, 1.08, 1],
                          }
                    }
                    transition={{
                      duration: 9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(239,35,60,0.28),transparent_31%)]"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),transparent_35%,rgba(0,0,0,0.88))]" />

                  {/* =================================================
                      RED ACCENT EDGE
                  ================================================= */}

                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            opacity: [0.45, 1, 0.45],
                          }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#ef233c] shadow-[0_0_28px_rgba(239,35,60,0.7)]"
                  />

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
                              opacity: [0.38, 0.62, 0.38],
                            }
                      }
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute h-[330px] w-[330px] rounded-full bg-[#ef233c]/15 blur-3xl transition-transform duration-1000 group-hover:scale-125 sm:h-[450px] sm:w-[450px]"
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
                        className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.6)]"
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
                    className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ef233c]/20 transition-all duration-1000 group-hover:scale-110 sm:h-[500px] sm:w-[500px]"
                  >
                    <span className="absolute left-[15%] top-[-4px] h-2.5 w-2.5 rounded-full bg-[#ef233c] shadow-[0_0_20px_6px_rgba(239,35,60,0.45)]" />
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
                    className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08] transition-transform duration-[1500ms] group-hover:rotate-12 sm:h-[600px] sm:w-[600px]"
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
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/35 text-white backdrop-blur-xl"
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
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ef233c] text-white shadow-[0_0_25px_rgba(239,35,60,0.25)]"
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
                      className="mb-5 h-px bg-white/15"
                    />

                    <div className="flex items-center gap-3">
                      <Sparkles size={13} className="text-[#ef233c]" />

                      <span className="font-mono text-[9px] font-medium tracking-[0.28em] text-[#ef233c]">
                        {visual.label}
                      </span>
                    </div>

                    <h3 className="mt-4 whitespace-pre-line font-display text-2xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-4xl">
                      {visual.statement}
                    </h3>

                    <p className="mt-5 max-w-lg text-sm leading-6 text-white/50">
                      {category.description}
                    </p>

                    <div className="mt-7 flex items-center gap-3 font-mono text-[9px] tracking-[0.25em] text-white/45 transition-all duration-500 group-hover:gap-5 group-hover:text-white">
                      <span>ENTER COLLECTION</span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-[#ef233c] group-hover:bg-[#ef233c]">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* =======================================================
            LOWER CTA
        ======================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef233c] shadow-[0_0_12px_rgba(239,35,60,0.8)]" />

            <span className="font-mono text-[9px] tracking-[0.25em] text-white/35">
              BUILT FOR THE FULL ROUTINE
            </span>
          </div>

          <p className="max-w-xl text-xs leading-5 text-white/35 sm:text-right">
            One system for performance, recovery and everyday wellness.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
