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
    <section className="relative overflow-hidden bg-[var(--kong-porcelain)] px-5 py-24 sm:px-8 lg:px-12 lg:py-36 xl:px-16">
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
          className="absolute -right-40 top-20 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(169,120,93,0.11),transparent_68%)] blur-3xl"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -25, 0],
                  y: [0, 25, 0],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 bottom-20 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(53,30,41,0.06),transparent_68%)] blur-3xl"
        />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(53,30,41,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(53,30,41,0.8)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      <div className="relative mx-auto max-w-[1550px]">
        {/* =======================================================
            INTRO
        ======================================================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 30,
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
            duration: 0.8,
            ease: "easeOut",
          }}
          className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--kong-copper-dark)]">
                03
              </span>

              <span className="h-px w-12 bg-[var(--kong-copper)]" />

              <span className="kong-eyebrow text-[var(--kong-plum-soft)]">
                KONG EDIT / THE ESSENTIALS
              </span>
            </div>

            <h2 className="mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.82] tracking-[-0.07em] text-[var(--kong-plum)] sm:text-7xl lg:text-[7.5rem]">
              THE
              <br />
              <span className="text-[var(--kong-copper-dark)]">
                ESSENTIALS.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="leading-7 text-[var(--kong-ink-soft)]">
              Start with the products that define the Kong system — protein,
              performance, mass and recovery.
            </p>

            <Link
              href="/shop"
              className="group mt-6 inline-flex items-center gap-3 font-display text-sm font-semibold text-[var(--kong-plum)]"
            >
              VIEW COMPLETE COLLECTION

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* =======================================================
            PRODUCT GRID
        ======================================================= */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12 lg:grid-rows-[360px_360px]">
          {products.map((product, index) => {
            const large = product.size === "large";
            const Icon = product.icon;

            return (
              <motion.div
                key={product.number}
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
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className={
                  large
                    ? "lg:col-span-6 lg:row-span-2"
                    : "lg:col-span-3"
                }
              >
                <Link
                  href={product.href}
                  className="group relative block h-full min-h-[500px] overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] shadow-[0_20px_70px_rgba(41,37,38,0.06)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(41,37,38,0.12)] lg:min-h-0"
                >
                  {/* ===============================================
                      BACKGROUND ATMOSPHERE
                  =============================================== */}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            scale: [1, 1.06, 1],
                            opacity: [0.55, 0.8, 0.55],
                          }
                    }
                    transition={{
                      duration: 9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(169,120,93,0.17),transparent_42%)]"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(227,221,212,0.94)_100%)]" />

                  {/* ===============================================
                      GIANT NUMBER
                  =============================================== */}
                  <motion.span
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
                    className="pointer-events-none absolute right-[-4%] top-[-12%] select-none font-display text-[13rem] font-semibold leading-none tracking-[-0.12em] text-[var(--kong-plum)]/[0.045] sm:text-[16rem]"
                  >
                    {product.number}
                  </motion.span>

                  {/* ===============================================
                      TOP LABEL
                  =============================================== */}
                  <div className="absolute left-6 right-6 top-6 z-30 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/60 text-[var(--kong-copper-dark)] backdrop-blur-xl">
                        <Icon size={15} strokeWidth={1.7} />
                      </span>

                      <span className="kong-eyebrow text-[var(--kong-muted)]">
                        {product.accent}
                      </span>
                    </div>

                    <span className="font-mono text-[8px] tracking-[0.2em] text-[var(--kong-muted)]">
                      00{index + 1}
                    </span>
                  </div>

                  {/* ===============================================
                      PRODUCT STAGE
                  =============================================== */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              scale: [1, 1.05, 1],
                            }
                      }
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`absolute rounded-full bg-[radial-gradient(circle,rgba(196,151,126,0.18),transparent_70%)] blur-2xl ${
                        large
                          ? "h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]"
                          : "h-[250px] w-[250px]"
                      }`}
                    />

                    <motion.div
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
                      className={`relative ${
                        large
                          ? "h-[520px] w-[370px] sm:h-[570px] sm:w-[400px]"
                          : "h-[290px] w-[210px]"
                      }`}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes={
                          large
                            ? "(max-width: 640px) 370px, 400px"
                            : "220px"
                        }
                        className="object-contain drop-shadow-[0_38px_38px_rgba(0,0,0,0.23)]"
                      />
                    </motion.div>
                  </div>

                  {/* ===============================================
                      ORBIT GRAPHIC
                  =============================================== */}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            rotate: 360,
                          }
                    }
                    transition={{
                      duration: 34 + index * 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--kong-copper)]/15 ${
                      large
                        ? "h-[430px] w-[430px] sm:h-[520px] sm:w-[520px]"
                        : "h-[260px] w-[260px]"
                    }`}
                  >
                    <span className="absolute left-[12%] top-[-3px] h-2 w-2 rounded-full bg-[var(--kong-copper)] shadow-[0_0_16px_4px_rgba(169,120,93,0.22)]" />
                  </motion.div>

                  {/* ===============================================
                      ARROW
                  =============================================== */}
                  <motion.div
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            rotate: 45,
                            scale: 1.08,
                          }
                    }
                    className="absolute right-6 top-16 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/65 text-[var(--kong-plum)] backdrop-blur-xl transition-colors duration-300 group-hover:bg-[var(--kong-plum)] group-hover:text-white sm:right-7"
                  >
                    <ArrowUpRight size={17} />
                  </motion.div>

                  {/* ===============================================
                      PRODUCT STORY
                  =============================================== */}
                  <div className="absolute bottom-0 left-0 right-0 z-30 p-6 pt-28 sm:p-7 sm:pt-32">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-px w-8 bg-[var(--kong-copper)]" />

                      <span className="kong-eyebrow text-[var(--kong-copper-dark)]">
                        {product.type}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-5">
                      <div>
                        <h3
                          className={`font-display font-semibold leading-[0.9] tracking-[-0.055em] text-[var(--kong-plum)] ${
                            large ? "text-4xl sm:text-5xl" : "text-2xl"
                          }`}
                        >
                          {product.name}
                        </h3>

                        <p
                          className={`mt-3 max-w-md text-[var(--kong-ink-soft)] ${
                            large
                              ? "text-sm leading-6"
                              : "hidden text-xs leading-5 sm:block"
                          }`}
                        >
                          {product.description}
                        </p>
                      </div>

                      <span className="hidden shrink-0 font-mono text-[8px] tracking-[0.2em] text-[var(--kong-muted)] sm:block">
                        VIEW
                        <br />
                        PRODUCT
                      </span>
                    </div>
                  </div>

                  {/* ===============================================
                      HOVER LIGHT
                  =============================================== */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.2),transparent_30%)]"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* =======================================================
            EDUCATION BRIDGE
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
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="mt-14 grid gap-5 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-3"
        >
          <div>
            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
              01 / CHOOSE
            </p>

            <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--kong-ink-soft)]">
              Start with the goal that matches your current training and
              nutrition routine.
            </p>
          </div>

          <div>
            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
              02 / UNDERSTAND
            </p>

            <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--kong-ink-soft)]">
              Explore the product, ingredients, nutrition information and
              suggested use before you buy.
            </p>
          </div>

          <div>
            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
              03 / BUILD
            </p>

            <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--kong-ink-soft)]">
              Build a consistent routine around the products that fit your
              needs.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}