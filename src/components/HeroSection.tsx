import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { formatPHP } from '../data/products'
import type { Product } from '../types'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  ready: boolean
  featured: Product
  onExploreShowcase: () => void
  onQuickView: (product: Product) => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  featured,
  onExploreShowcase,
  onQuickView,
}) => {
  const heroRef = useRef<HTMLElement | null>(null)
  const shoeRef = useRef<HTMLDivElement | null>(null)
  const watermarkRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (shoeRef.current) {
        gsap.to(shoeRef.current, {
          yPercent: -18,
          rotate: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        })
      }
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#09090b] text-white overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-10 px-4 sm:px-6 md:px-12"
    >
      {/* Monochrome ambient lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-gradient-to-tr from-zinc-800/40 via-zinc-300/12 to-transparent blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.06),transparent_62%)]" />
        {/* Fine architectural grid lines */}
        <div className="absolute inset-y-0 left-1/3 w-px bg-white/[0.035] hidden lg:block" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-white/[0.035] hidden lg:block" />
      </div>

      {/* Oversized background watermark — continuous right-to-left repeated loop */}
      <div
        ref={watermarkRef}
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 select-none overflow-hidden"
      >
        <div className="animate-marquee-rtl flex items-center whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, idx) => (
            <span
              key={idx}
              className="font-display text-[42vw] sm:text-[26vw] md:text-[16vw] font-extrabold uppercase tracking-[-0.03em] text-white/[0.048] leading-none pr-16 md:pr-24 shrink-0"
            >
              Premium Export Shoes &bull;
            </span>
          ))}
        </div>
      </div>

      {/* Main Split-Screen Editorial Grid */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left column */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-[10px] uppercase tracking-[0.26em] text-zinc-300 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Drop 01 &bull; Curated Court Archive</span>
          </motion.div>

          <h1 className="font-display text-[2.35rem] sm:text-6xl md:text-7xl xl:text-[5.5rem] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="block text-white"
              >
                Built For
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="block font-editorial italic font-normal text-zinc-300 tracking-normal text-[1.06em]"
              >
                Relentless
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="block bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent"
              >
                Movement.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-7 text-sm md:text-base text-zinc-400 max-w-md leading-relaxed"
          >
            Minimalist curation of performance runners and lifestyle silhouettes in the
            Philippines. RedTape Aero Flow, Adidas Runfalcon 5, and Crivit Pulse — delivered authenticated.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <MagneticButton
              onClick={onExploreShowcase}
              data-cursor="EXPLORE"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-white text-black px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] hover:bg-zinc-200 transition-colors"
            >
              <span>Enter Showcase</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <button
              onClick={() => onQuickView(featured)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 sm:px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-200 hover:bg-white/[0.08] transition-colors"
            >
              <span>Featured — {formatPHP(featured.price)}</span>
            </button>
          </motion.div>
        </div>

        {/* Right column: Floating Hero Shoe */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div ref={shoeRef} className="relative w-full max-w-[620px]">
            {/* Silver rim light halo */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-zinc-600/30 via-white/15 to-transparent blur-3xl" />

            <motion.img
              src={featured.image}
              alt={featured.name}
              initial={{ opacity: 0, scale: 0.84, y: 36, rotate: -22 }}
              animate={ready ? { opacity: 1, scale: 1, y: 0, rotate: -14 } : {}}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onQuickView(featured)}
              data-cursor="VIEW"
              className="relative z-10 w-full h-auto object-contain cursor-pointer animate-float-shoe drop-shadow-[0_42px_45px_rgba(0,0,0,0.85)]"
            />

            {/* Floating studio contact shadow */}
            <div className="mx-auto -mt-4 w-3/4 h-7 rounded-full bg-black/80 blur-2xl" />

            {/* Floating editorial tag */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="hidden sm:flex absolute bottom-2 right-2 glass-dark rounded-2xl px-4 py-3 items-center gap-4 shadow-2xl z-20"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">
                  Spotlight
                </p>
                <p className="text-xs font-semibold text-white mt-0.5">
                  {featured.name}
                </p>
              </div>
              <span className="text-xs font-semibold text-zinc-200 tabular-nums border-l border-white/15 pl-4">
                {formatPHP(featured.price)}
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between pt-8 border-t border-white/10">
        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.28em] text-zinc-500">
          <span>07 Silhouettes</span>
          <span className="hidden sm:inline">&bull;</span>
          <span className="hidden sm:inline">Black / White / Silver</span>
        </div>

        <button
          onClick={onExploreShowcase}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-zinc-300 hover:text-white transition-colors"
        >
          <span>Scroll to Explore</span>
          <ArrowDownRight className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  )
}
