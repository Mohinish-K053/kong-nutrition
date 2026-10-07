"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Dumbbell, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const products = [
  {
    name: "HYBRID WHEY",
    type: "ADVANCED PROTEIN",
    image:
      "/products/Kong-Hybrid-Whey-Belgian-Chocolate-1KG-Front-View.png",
    href: "/shop/kn-pm-006-kong-hybrid-whey",
    number: "01",
    size: "large",
    accent: "PROTEIN",
    statement: "A MORE COMPLETE PROTEIN ROUTINE.",
    description:
      "A versatile protein option for people building a consistent training and nutrition routine.",
    icon: Dumbbell,
  },
  {
    name: "MUSCLE GAINER",
    type: "MASS & WEIGHT",
    image:
      "/products/Kong muscle gainer rich chocolate 2.2KG-Front-View.png",
    href: "/shop/muscle-gainer",
    number: "02",
    size: "small",
    accent: "GAIN",
    statement: "MORE FUEL FOR BIGGER GOALS.",
    description:
      "Built around the needs of training routines focused on adding mass and calories.",
    icon: Dumbbell,
  },
  {
    name: "AMINO",
    type: "TRAINING",
    image:
      "/products/kingkong watermelon Amino 300G-Front-View.png",
    href: "/shop/amino",
    number: "03",
    size: "small",
    accent: "TRAIN",
    statement: "KEEP THE ROUTINE MOVING.",
    description:
      "A focused addition to your training-day nutrition setup.",
    icon: Zap,
  },
  {
    name: "RE-JET",
    type: "RECOVERY",
    image:
      "/products/kingkong RE-JET 300G-Front-view.png",
    href: "/shop/re-jet",
    number: "04",
    size: "small",
    accent: "RECOVER",
    statement: "RESET YOUR ROUTINE.",
    description:
      "An everyday option for the part of your routine that comes after training.",
    icon: Zap,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function FeaturedProducts() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#f5f5f3] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
      {/* =========================================================
          ATMOSPHERE
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, 30, 0],
                  y: [0, -20, 0],
                  scale: [1, 1.06, 1],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-20 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(239,35,60,0.09),transparent_68%)] blur-3xl"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -25, 0],
                  y: [0, 20, 0],
                  scale: [1, 1.05, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-48 bottom-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.045),transparent_68%)] blur-3xl"
        />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(0,0,0,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.7)_1px,transparent_1px)] [background-size:100px_100px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-black/10" />
      </div>

      <div className="relative mx-auto max-w-[1550px]">
        {/* =======================================================
            HEADER
        ======================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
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
          className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              

              <span className="h-px w-12 bg-[#ef233c]" />

              <span className="font-mono text-[10px] tracking-[0.25em] text-black/45">
                THE KONG SELECTION
              </span>
            </div>

            <h2 className="mt-6 max-w-6xl font-display text-5xl font-semibold leading-[0.84] tracking-[-0.07em] text-[#090a0c] sm:text-7xl lg:text-[7.2rem]">
              BUILT FOR
              <br />
              <span className="text-[#ef233c]">THE ROUTINE.</span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-base leading-7 text-black/50">
              Explore the core Kong lineup across protein, training, gain and
              recovery.
            </p>

            <Link
              href="/shop"
              className="group mt-6 inline-flex items-center gap-3 font-mono text-[9px] tracking-[0.25em] text-black/70 transition-colors hover:text-[#ef233c]"
            >
              <span>VIEW ALL PRODUCTS</span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-all duration-300 group-hover:border-[#ef233c] group-hover:bg-[#ef233c] group-hover:text-white">
                <ArrowUpRight size={13} />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* =======================================================
            PRODUCT GRID
        ======================================================= */}

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {/* =====================================================
              FEATURED PRODUCT
          ===================================================== */}

          {products.slice(0, 1).map((product) => {
            const Icon = product.icon;

            return (
              <motion.div
                key={product.number}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.16,
                }}
                transition={{
                  duration: 0.8,
                  ease: EASE,
                }}
              >
                <Link
                  href={product.href}
                  className="group relative block min-h-[620px] overflow-hidden rounded-[30px] border border-black/10 bg-[#0a0b0d] shadow-[0_35px_100px_rgba(0,0,0,0.16)] transition-all duration-700 hover:border-[#ef233c]/50 hover:shadow-[0_45px_120px_rgba(0,0,0,0.24)] sm:min-h-[760px]"
                >
                  {/* Background */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(239,35,60,0.18),transparent_32%)]" />

                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            scale: [1, 1.05, 1],
                            opacity: [0.45, 0.7, 0.45],
                          }
                    }
                    transition={{
                      duration: 9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute left-1/2 top-[42%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef233c]/10 blur-3xl sm:h-[520px] sm:w-[520px]"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),transparent_40%,rgba(0,0,0,0.94))]" />

                  {/* Red vertical accent */}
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
                    className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#ef233c] shadow-[0_0_30px_rgba(239,35,60,0.7)]"
                  />

                  {/* Orbit */}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            rotate: 360,
                          }
                    }
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-1/2 top-[42%] h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ef233c]/20 transition-transform duration-1000 group-hover:scale-110 sm:h-[540px] sm:w-[540px]"
                  >
                    <span className="absolute left-[15%] top-[-4px] h-2.5 w-2.5 rounded-full bg-[#ef233c] shadow-[0_0_20px_6px_rgba(239,35,60,0.4)]" />
                  </motion.div>

                  {/* Product */}
                  <div className="absolute inset-x-0 top-[7%] bottom-[28%] flex items-center justify-center">
                    <motion.div
                      className="relative h-[390px] w-[270px] sm:h-[510px] sm:w-[350px]"
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -18,
                              rotate: 1.5,
                              scale: 1.025,
                            }
                      }
                      transition={{
                        duration: 0.8,
                        ease: EASE,
                      }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 270px, 350px"
                        className="object-contain drop-shadow-[0_40px_45px_rgba(0,0,0,0.65)]"
                      />
                    </motion.div>
                  </div>

                  {/* Top controls */}
                  <div className="absolute left-6 right-6 top-6 z-20 flex items-center justify-between sm:left-9 sm:right-9 sm:top-9">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white backdrop-blur-xl">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ef233c] text-white shadow-[0_0_25px_rgba(239,35,60,0.25)]">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-9">
                    <div className="mb-5 h-px bg-white/15" />

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[9px] tracking-[0.28em] text-[#ef233c]">
                        {product.accent}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-white/25" />

                      <span className="font-mono text-[9px] tracking-[0.28em] text-white/35">
                        {product.type}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-4xl font-semibold leading-[0.9] tracking-[-0.055em] text-white sm:text-6xl">
                      {product.name}
                    </h3>

                    <p className="mt-4 max-w-lg font-display text-lg font-medium leading-tight text-white/80">
                      {product.statement}
                    </p>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/45">
                      {product.description}
                    </p>

                    <div className="mt-7 flex items-center gap-3 font-mono text-[9px] tracking-[0.25em] text-white/45 transition-all duration-500 group-hover:gap-5 group-hover:text-white">
                      <span>EXPLORE PRODUCT</span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-[#ef233c] group-hover:bg-[#ef233c]">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* =====================================================
              SECONDARY PRODUCTS
          ===================================================== */}

          <div className="grid gap-5 sm:grid-cols-2">
            {products.slice(1).map((product, index) => {
              const Icon = product.icon;

              return (
                <motion.div
                  key={product.number}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.12,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.08,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={product.href}
                    className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.07)] transition-all duration-700 hover:-translate-y-1 hover:border-[#ef233c]/35 hover:shadow-[0_35px_90px_rgba(0,0,0,0.13)] sm:min-h-[500px]"
                  >
                    {/* Product atmosphere */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(239,35,60,0.07),transparent_36%)]" />

                    <motion.div
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              scale: [1, 1.05, 1],
                              opacity: [0.45, 0.7, 0.45],
                            }
                      }
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute left-1/2 top-[43%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef233c]/[0.06] blur-3xl sm:h-[290px] sm:w-[290px]"
                    />

                    {/* Red edge */}
                    <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#ef233c]/70 transition-all duration-500 group-hover:w-[3px] group-hover:bg-[#ef233c]" />

                    {/* Top controls */}
                    <div className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white/70 text-black/70 backdrop-blur-xl">
                        <Icon size={17} strokeWidth={1.5} />
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black text-white transition-all duration-500 group-hover:bg-[#ef233c] group-hover:border-[#ef233c]">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>

                    {/* Product image */}
                    <div className="relative flex flex-1 items-center justify-center px-8 pt-8">
                      <motion.div
                        className="relative h-[250px] w-[190px] sm:h-[290px] sm:w-[220px]"
                        whileHover={
                          reduceMotion
                            ? undefined
                            : {
                                y: -12,
                                rotate: 1.5,
                                scale: 1.035,
                              }
                        }
                        transition={{
                          duration: 0.7,
                          ease: EASE,
                        }}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="220px"
                          className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.18)]"
                        />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 p-5 sm:p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="font-mono text-[8px] tracking-[0.25em] text-[#ef233c]">
                          {product.accent}
                        </span>

                        <span className="h-1 w-1 rounded-full bg-black/20" />

                        <span className="font-mono text-[8px] tracking-[0.25em] text-black/35">
                          {product.type}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#090a0c]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-black/45">
                        {product.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                        <span className="font-mono text-[8px] tracking-[0.22em] text-black/35">
                          {product.statement}
                        </span>

                        <ArrowRight
                          size={15}
                          className="text-black/35 transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#ef233c]"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* =======================================================
            LOWER STATEMENT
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
          className="mt-8 grid gap-6 border-t border-black/10 pt-7 sm:grid-cols-[auto_1fr] sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef233c] shadow-[0_0_12px_rgba(239,35,60,0.45)]" />

            <span className="font-mono text-[9px] tracking-[0.25em] text-black/35">
              CORE KONG LINEUP
            </span>
          </div>

          <p className="max-w-2xl text-xs leading-5 text-black/35 sm:justify-self-end sm:text-right">
            Start with what fits your routine. Build the system around the way
            you train, recover and live.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
