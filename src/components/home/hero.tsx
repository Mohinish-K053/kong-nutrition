"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Dumbbell,
  Flame,
  MoveUpRight,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { KongHeroScene } from "@/components/home/kong-hero-scene";

const heroSlides = [
  {
    eyebrow: "KONG PERFORMANCE / HYBRID PROTEIN",
    title: "BUILT FOR\nTHE WORK.",
    description:
      "Advanced protein nutrition designed to become part of the routine you put in every day.",
    product: "HYBRID WHEY",
    image:
      "/products/Kong-Hybrid-Whey-Belgian-Chocolate-1KG-Front-View.png",
    alt: "Kong Hybrid Whey Belgian Chocolate",
    href: "/shop/kn-pm-006-kong-hybrid-whey",
    tag: "PROTEIN",
    photo:
      "https://images.pexels.com/photos/32695888/pexels-photo-32695888.jpeg?auto=compress&cs=tinysrgb&w=1800",
    graphic: "particles",
    icon: Dumbbell,
  },
  {
    eyebrow: "KONG PERFORMANCE / GAIN",
    title: "MAKE\nEVERY REP COUNT.",
    description:
      "Focused nutrition for training days, bigger goals and consistent progress.",
    product: "MUSCLE GAINER",
    image:
      "/products/Kong muscle gainer rich chocolate 2.2KG-Front-View.png",
    alt: "Kong Muscle Gainer Rich Chocolate",
    href: "/shop",
    tag: "MASS & WEIGHT",
    photo:
      "https://images.pexels.com/photos/29825224/pexels-photo-29825224.jpeg?auto=compress&cs=tinysrgb&w=1800",
    graphic: "plates",
    icon: Flame,
  },
  {
    eyebrow: "KONG PERFORMANCE / TRAIN",
    title: "YOUR ROUTINE.\nYOUR EDGE.",
    description:
      "A focused range of nutrition essentials for the way you train.",
    product: "AMINO",
    image: "/products/kingkong watermelon Amino 300G-Front-View.png",
    alt: "Kong Watermelon Amino",
    href: "/shop",
    tag: "PERFORMANCE",
    photo:
      "https://images.pexels.com/photos/30272545/pexels-photo-30272545.jpeg?auto=compress&cs=tinysrgb&w=1800",
    graphic: "speed",
    icon: Zap,
  },
  {
    eyebrow: "KONG LIFESTYLE / RECOVERY",
    title: "RESET.\nRETURN STRONGER.",
    description:
      "Explore Kong beyond training with everyday wellness essentials for your routine.",
    product: "RE-JET",
    image: "/products/kingkong RE-JET 300G-Front-view.png",
    alt: "Kong Re-Jet",
    href: "/shop?category=lifestyle-wellness",
    tag: "LIFESTYLE",
    photo:
      "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=1800",
    graphic: "recovery",
    icon: Dumbbell,
  },
];

const SLIDE_DURATION = 5500;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slide = heroSlides[currentSlide];
  const Icon = slide.icon;

  const nextSlide = useCallback(() => {
    setCurrentSlide((current) => (current + 1) % heroSlides.length);
  }, []);

  const previousSlide = useCallback(() => {
    setCurrentSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  }, []);

  useEffect(() => {
    if (isPaused || reduceMotion) {
      return;
    }

    const timer = window.setInterval(nextSlide, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [isPaused, reduceMotion, nextSlide]);

  return (
    <section
      className="relative min-h-[calc(100svh-76px)] overflow-hidden bg-[#08090b]"
      aria-label="Kong Nutrition featured collection"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* =========================================================
          BACKGROUND PHOTOGRAPHY
          ========================================================= */}

      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.photo}
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.045,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.015,
          }}
          transition={{
            opacity: {
              duration: 0.8,
              ease: "easeOut",
            },
            scale: {
              duration: reduceMotion ? 0.4 : 1.35,
              ease: EASE,
            },
          }}
          className="absolute inset-0"
        >
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${slide.photo}")`,
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                  scale: [1, 1.018, 1],
                }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
            }
          />

          {/* Deep black treatment */}
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />

          {/* Red atmospheric wash */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(220,25,38,0.34),transparent_25%)]" />

          {/* Left-side readability */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#08090b_0%,rgba(8,9,11,0.98)_23%,rgba(8,9,11,0.84)_46%,rgba(8,9,11,0.42)_72%,rgba(8,9,11,0.72)_100%)]" />

          {/* Bottom fade */}
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#08090b_0%,rgba(8,9,11,0.85)_14%,transparent_43%,rgba(8,9,11,0.18)_100%)]" />

          {/* Premium red gradient */}
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(100,0,10,0.3),transparent_38%,rgba(225,22,38,0.08)_70%,rgba(0,0,0,0.3))]" />
        </motion.div>
      </AnimatePresence>

      {/* =========================================================
          TECHNICAL GRID
          ========================================================= */}

      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.075]">
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      {/* =========================================================
    KONG STAGE MARK
    Large atmospheric KONG behind the product scene.
    ========================================================= */}

      <div
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
        aria-hidden="true"
      >
        {/* =======================================================
      MAIN RED STAGE LIGHT
      ======================================================= */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                opacity: [0.7, 1, 0.7],
                scale: [0.96, 1.04, 0.96],
              }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[5%] top-[17%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(239,35,60,0.34)_0%,rgba(239,35,60,0.2)_30%,rgba(239,35,60,0.09)_52%,transparent_74%)] blur-[20px] sm:right-[8%] sm:top-[12%] sm:h-[680px] sm:w-[680px] lg:right-[9%] lg:top-[8%] lg:h-[820px] lg:w-[820px]"
        />

        {/* =======================================================
      SECONDARY RED HOTSPOT
      ======================================================= */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                opacity: [0.45, 0.7, 0.45],
                scale: [1, 1.08, 1],
              }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[19%] top-[27%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,45,65,0.28)_0%,rgba(239,35,60,0.12)_42%,transparent_72%)] blur-[12px] sm:right-[21%] sm:top-[22%] sm:h-[420px] sm:w-[420px] lg:right-[22%] lg:top-[18%] lg:h-[520px] lg:w-[520px]"
        />

        {/* =======================================================
    KONG GORILLA HERO ELEMENT
    Integrated into the existing red/black stage.
    ======================================================= */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 0.3 : 0,
            x: reduceMotion ? 0 : 35,
            scale: reduceMotion ? 1 : 0.97,
          }}
          animate={{
            opacity: 0.34,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0.4 : 1.15,
            ease: EASE,
          }}
          className="
    pointer-events-none
    absolute
    right-[-14%]
    top-[-4%]
    z-[3]
    h-[760px]
    w-[760px]

    sm:right-[-10%]
    sm:top-[-5%]
    sm:h-[820px]
    sm:w-[820px]

    lg:right-[-7%]
    lg:top-[-8%]
    lg:h-[920px]
    lg:w-[920px]

    xl:right-[-4%]
    xl:top-[-10%]
    xl:h-[1000px]
    xl:w-[1000px]
  "
        >
          {/* -------------------------------------------------------
      LOCAL GORILLA
      The screen blend removes the dark rectangular
      background from the PNG and lets the hero show through.
      ------------------------------------------------------- */}

          <div
            className="
      absolute
      inset-0
      overflow-hidden
      [mask-image:radial-gradient(ellipse_72%_72%_at_58%_48%,black_48%,rgba(0,0,0,0.92)_62%,transparent_88%)]
      [-webkit-mask-image:radial-gradient(ellipse_72%_72%_at_58%_48%,black_48%,rgba(0,0,0,0.92)_62%,transparent_88%)]
    "
          >
            <img
              src="/kong-gorilla-front.png"
              alt=""
              className="
        absolute
        inset-0
        h-full
        w-full
        object-contain
        object-center

        opacity-[0.72]

        mix-blend-screen

        contrast-[1.08]
        brightness-[0.82]
        saturate-[0.75]

        drop-shadow-[0_0_45px_rgba(239,35,60,0.12)]
      "
            />
          </div>

          {/* -------------------------------------------------------
      RED ATMOSPHERIC LIGHT
      Makes the gorilla feel physically inside the hero
      instead of looking pasted over the background.
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-[8%]
      rounded-full
      bg-[radial-gradient(circle_at_55%_48%,rgba(239,35,60,0.18)_0%,rgba(239,35,60,0.08)_34%,transparent_70%)]
      blur-[55px]
      mix-blend-screen
    "
          />

          {/* -------------------------------------------------------
      LEFT EDGE FADE
      Prevents any hard PNG boundary from appearing near
      the headline/content area.
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-y-0
      left-0
      w-[34%]
      bg-gradient-to-r
      from-[#08090b]
      via-[#08090b]/65
      to-transparent
    "
          />

          {/* -------------------------------------------------------
      TOP FADE
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-x-0
      top-0
      h-[24%]
      bg-gradient-to-b
      from-[#08090b]
      via-[#08090b]/55
      to-transparent
    "
          />

          {/* -------------------------------------------------------
      BOTTOM FADE
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-x-0
      bottom-0
      h-[32%]
      bg-gradient-to-t
      from-[#08090b]
      via-[#08090b]/65
      to-transparent
    "
          />

          {/* -------------------------------------------------------
      RIGHT EDGE FADE
      Lets the gorilla disappear naturally into the hero.
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-y-0
      right-0
      w-[24%]
      bg-gradient-to-l
      from-[#08090b]/55
      via-[#08090b]/15
      to-transparent
    "
          />

          {/* -------------------------------------------------------
      SUBTLE RED WASH
      ------------------------------------------------------- */}

          <div
            className="
      pointer-events-none
      absolute
      inset-0
      bg-[radial-gradient(ellipse_at_58%_48%,rgba(239,35,60,0.12),transparent_58%)]
      mix-blend-screen
    "
          />
        </motion.div>

        {/* =======================================================
      HOT LIGHT POINTS
      ======================================================= */}

        <motion.span
          animate={
            reduceMotion
              ? undefined
              : {
                opacity: [0.35, 1, 0.35],
                scale: [0.8, 1.15, 0.8],
              }
          }
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[25%] top-[27%] h-2.5 w-2.5 rounded-full bg-[#ef233c] shadow-[0_0_32px_10px_rgba(239,35,60,0.38)]"
        />

        <motion.span
          animate={
            reduceMotion
              ? undefined
              : {
                opacity: [0.3, 0.8, 0.3],
                scale: [0.9, 1.1, 0.9],
              }
          }
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          className="absolute right-[10%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#ef233c] shadow-[0_0_24px_8px_rgba(239,35,60,0.32)]"
        />
      </div>
      {/* =========================================================
          RED LIGHT FIELD
          ========================================================= */}

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
              opacity: [0.45, 0.7, 0.45],
              scale: [1, 1.08, 1],
            }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-[-10%] top-[10%] z-[1] h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(220,25,38,0.2),transparent_68%)] blur-3xl"
      />

      {/* =========================================================
          THREE.JS ATMOSPHERE
          ========================================================= */}

      <div className="pointer-events-none absolute inset-0 z-[2]">
        <KongHeroScene />
      </div>

      {/* =========================================================
          SLIDE-SPECIFIC GRAPHICS
          ========================================================= */}

      <div className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
        {slide.graphic === "particles" && (
          <>
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    x: [0, 28, -8, 0],
                    y: [0, -20, 8, 0],
                  }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[8%] top-[18%] h-2 w-2 rounded-full bg-[#ef233c] shadow-[0_0_25px_8px_rgba(239,35,60,0.3)]"
            />

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    y: [0, -12, 0],
                    opacity: [0.35, 0.8, 0.35],
                  }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[20%] top-[25%] h-1 w-1 rounded-full bg-white shadow-[0_0_18px_5px_rgba(255,255,255,0.25)]"
            />

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    y: [0, 10, 0],
                    x: [0, -8, 0],
                  }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[13%] top-[55%] h-1.5 w-1.5 rounded-full bg-[#ef233c] shadow-[0_0_20px_5px_rgba(239,35,60,0.3)]"
            />
          </>
        )}

        {slide.graphic === "plates" && (
          <>
            <motion.div
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute right-[7%] top-[18%] h-[500px] w-[500px] rounded-full border-[18px] border-white/[0.035]"
            >
              <div className="absolute left-1/2 top-[-25px] h-[50px] w-[50px] -translate-x-1/2 rounded-full border border-[#ef233c]/50 bg-[#08090b]" />
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={{
                duration: 36,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute right-[15%] top-[28%] h-[340px] w-[340px] rounded-full border border-[#ef233c]/20"
            />

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    scale: [1, 1.04, 1],
                    opacity: [0.15, 0.3, 0.15],
                  }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[13%] top-[22%] h-[420px] w-[420px] rounded-full border border-white/[0.025]"
            />
          </>
        )}

        {slide.graphic === "speed" && (
          <>
            {[0, 1, 2, 3, 4].map((line) => (
              <motion.div
                key={line}
                initial={{
                  x: "110%",
                  opacity: 0,
                }}
                animate={
                  reduceMotion
                    ? {
                      x: "0%",
                      opacity: 0.12,
                    }
                    : {
                      x: "-30%",
                      opacity: [0, 0.5, 0],
                    }
                }
                transition={{
                  duration: 2 + line * 0.15,
                  repeat: reduceMotion ? 0 : Infinity,
                  delay: line * 0.28,
                  ease: "linear",
                }}
                className="absolute right-0 h-px bg-gradient-to-r from-transparent via-[#ef233c] to-transparent"
                style={{
                  top: `${32 + line * 9}%`,
                  width: `${30 + line * 5}%`,
                }}
              />
            ))}
          </>
        )}

        {slide.graphic === "recovery" && (
          <>
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    scale: [1, 1.16, 1],
                    opacity: [0.15, 0.3, 0.15],
                  }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[10%] top-[20%] h-[450px] w-[450px] rounded-full border border-[#ef233c]/20"
            />

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    scale: [1.12, 1, 1.12],
                    opacity: [0.18, 0.08, 0.18],
                  }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[17%] top-[27%] h-[320px] w-[320px] rounded-full border border-white/10"
            />
          </>
        )}
      </div>

      {/* =========================================================
          MAIN CONTENT
          ========================================================= */}

      <div className="relative z-20 mx-auto flex min-h-[calc(100svh-76px)] max-w-[1700px] items-center px-5 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid w-full items-center lg:grid-cols-[0.8fr_1.2fr]">
          {/* =====================================================
              COPY
              ===================================================== */}

          <div className="relative z-40 max-w-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide}
                initial={{
                  opacity: 0,
                  x: reduceMotion ? 0 : -28,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: reduceMotion ? 0 : 24,
                }}
                transition={{
                  duration: 0.65,
                  ease: EASE,
                }}
              >
                {/* Eyebrow */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.05,
                    ease: EASE,
                  }}
                  className="flex items-center gap-3"
                >
                  {/* <span className="h-px w-12 bg-[#ef233c]" /> */}

                  <span className="h-px w-12 bg-[#ef233c]" />

                  <span className="kong-eyebrow text-white/65">
                    {slide.eyebrow}
                  </span>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                    ease: EASE,
                  }}
                  className="mt-7 whitespace-pre-line font-display text-[clamp(4rem,7.2vw,8.4rem)] font-semibold leading-[0.78] tracking-[-0.065em] text-white"
                >
                  {slide.title}
                </motion.h1>

                {/* Red accent line */}
                <motion.div
                  initial={{
                    width: 0,
                    opacity: 0,
                  }}
                  animate={{
                    width: reduceMotion ? 80 : 115,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.65,
                    delay: 0.16,
                    ease: EASE,
                  }}
                  className="mt-7 h-1 rounded-full bg-[#ef233c]"
                />

                {/* Description */}
                <motion.p
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 14,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: 0.18,
                    ease: EASE,
                  }}
                  className="mt-7 max-w-lg text-base leading-7 text-white/65 sm:text-lg"
                >
                  {slide.description}
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 12,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: 0.24,
                    ease: EASE,
                  }}
                  className="mt-9 flex flex-wrap items-center gap-3"
                >
                  <Link
                    href={slide.href}
                    className="group inline-flex min-h-13 items-center gap-4 rounded-full bg-[#ef233c] px-7 py-3 font-display text-sm font-semibold text-white shadow-[0_20px_60px_rgba(239,35,60,0.24)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff3049] hover:shadow-[0_24px_70px_rgba(239,35,60,0.32)]"
                  >
                    SHOP {slide.product}

                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={14} />
                    </span>
                  </Link>

                  <Link
                    href="/shop"
                    className="inline-flex min-h-13 items-center rounded-full border border-white/20 bg-white/[0.055] px-6 py-3 font-display text-sm font-semibold !text-white shadow-[0_12px_35px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10"
                  >
                    EXPLORE KONG
                  </Link>
                </motion.div>

                {/* Technical metadata */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3,
                    ease: EASE,
                  }}
                  className="mt-12 flex items-center gap-6"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={15} className="text-[#ef233c]" />

                    <span className="font-mono text-[9px] tracking-[0.18em] text-white/45">
                      {slide.tag}
                    </span>
                  </div>

                  <div className="h-4 w-px bg-white/15" />

                  <span className="font-mono text-[9px] tracking-[0.18em] text-white/45">
                    TRAIN / BUILD / PERFORM
                  </span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* =====================================================
              PRODUCT STAGE
              ===================================================== */}

          <div className="relative mt-[-10px] flex min-h-[560px] items-center justify-center lg:min-h-[720px]">
            {/* Giant slide number */}

            {/* Red glow */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                    scale: [1, 1.035, 1],
                    opacity: [0.52, 0.72, 0.52],
                  }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(239,35,60,0.32),rgba(160,0,20,0.1)_45%,transparent_72%)] blur-2xl sm:h-[480px] sm:w-[480px] lg:h-[590px] lg:w-[590px]"
            />

            {/* Outer orbit */}
            <motion.div
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: 32,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[370px] w-[370px] rounded-full border-[10px] border-white/[0.035] sm:h-[510px] sm:w-[510px] lg:h-[640px] lg:w-[640px]"
            >
              <span className="absolute left-[14%] top-[-7px] h-4 w-4 rounded-full bg-[#ef233c] shadow-[0_0_30px_8px_rgba(239,35,60,0.32)]" />
            </motion.div>

            {/* Secondary orbit */}
            <motion.div
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={{
                duration: 44,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[300px] w-[480px] rotate-[58deg] rounded-[50%] border border-[#ef233c]/30 sm:h-[390px] sm:w-[620px] lg:h-[480px] lg:w-[770px]"
            />

            {/* Product */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.image}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 42,
                  scale: reduceMotion ? 1 : 0.82,
                  rotate: reduceMotion ? 0 : 5,
                }}
                animate={{
                  opacity: 1,
                  y: reduceMotion ? 0 : [0, -9, 0],
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  x: reduceMotion ? 0 : -35,
                  scale: reduceMotion ? 1 : 0.9,
                  rotate: reduceMotion ? 0 : -3,
                }}
                transition={{
                  opacity: {
                    duration: 0.45,
                    ease: "easeOut",
                  },
                  y: reduceMotion
                    ? { duration: 0 }
                    : {
                      duration: 4.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  scale: {
                    duration: 0.8,
                    ease: EASE,
                  },
                  rotate: {
                    duration: 0.8,
                    ease: EASE,
                  },
                }}
                className={`relative z-30 ${slide.product === "MUSCLE GAINER" ||
                    slide.product === "AMINO" ||
                    slide.product === "RE-JET"
                    ? "h-[500px] w-[330px] sm:h-[650px] sm:w-[430px] lg:h-[780px] lg:w-[520px]"
                    : "h-[430px] w-[285px] sm:h-[540px] sm:w-[360px] lg:h-[650px] lg:w-[430px]"
                  }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={currentSlide === 0}
                  sizes="(max-width: 640px) 285px, (max-width: 1024px) 360px, 430px"
                  className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.62)]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Product information card */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.product}
                initial={{
                  opacity: 0,
                  y: 16,
                  x: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -12,
                  x: -10,
                }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                }}
                className="absolute bottom-[8%] right-[1%] z-40 hidden w-[205px] rounded-2xl border border-white/10 bg-black/35 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:block"
              >
                <div className="flex items-center justify-between">
                  <span className="kong-eyebrow text-[#ef233c]">
                    KONG / ACTIVE
                  </span>

                  <motion.span
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                          scale: [1, 1.15, 1],
                          opacity: [0.7, 1, 0.7],
                        }
                    }
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-2 w-2 rounded-full bg-[#ef233c] shadow-[0_0_15px_5px_rgba(239,35,60,0.4)]"
                  />
                </div>

                <p className="mt-3 font-display text-lg font-semibold text-white">
                  {slide.product}
                </p>

                <div className="mt-4 h-px bg-white/10" />

                <p className="mt-3 font-mono text-[9px] tracking-[0.18em] text-white/35">
                  PERFORMANCE
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* =========================================================
            CONTROLS
            ========================================================= */}

        <div className="absolute bottom-6 left-5 right-5 z-50 flex items-center justify-between sm:left-8 sm:right-8 lg:left-12 lg:right-12 xl:left-16 xl:right-16">
          <div className="flex items-center gap-2">
            {heroSlides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide}
                className="group flex h-8 items-center"
              >
                <span
                  className={`h-[2px] rounded-full transition-all duration-500 ${index === currentSlide
                    ? "w-14 bg-[#ef233c]"
                    : "w-5 bg-white/25 group-hover:bg-white/60"
                    }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 hidden font-mono text-[9px] tracking-[0.18em] text-white/35 sm:block">
              {isPaused ? "PAUSED" : "AUTO / PLAY"}
            </span>

            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:border-[#ef233c]/60 hover:bg-black/40"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ef233c] text-white shadow-[0_10px_30px_rgba(239,35,60,0.22)] transition-all duration-300 hover:bg-[#ff3049]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* =========================================================
            VERTICAL LABEL
            ========================================================= */}

        <div className="absolute bottom-32 left-4 z-40 hidden [writing-mode:vertical-rl] md:block">
          <span className="font-mono text-[8px] tracking-[0.3em] text-white/30">
            KONG NUTRITION / TRAINING SYSTEM / 2026
          </span>
        </div>

        {/* =========================================================
            SCROLL CUE
            ========================================================= */}

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                y: [0, 5, 0],
                opacity: [0.45, 0.8, 0.45],
              }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-white/35 lg:flex"
        >
          <MoveUpRight size={13} />

          <span className="font-mono text-[9px] tracking-[0.25em]">
            DISCOVER KONG
          </span>
        </motion.div>
      </div>
    </section>
  );
}