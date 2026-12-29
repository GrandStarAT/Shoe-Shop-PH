import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Star,
} from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { formatPHP } from '../data/products'
import type { Product } from '../types'

interface InteractiveShowcaseProps {
  products: Product[]
  activeId: string
  onChangeActive: (id: string) => void
  onOpenDetail: (product: Product) => void
  onQuickAdd: (product: Product) => void
}

export const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({
  products,
  activeId,
  onChangeActive,
  onOpenDetail,
  onQuickAdd,
}) => {
  const activeIndex = Math.max(
    0,
    products.findIndex((p) => p.id === activeId)
  )
  const active = products[activeIndex]
  const [direction, setDirection] = useState(1)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement | null>(null)
  const railRef = useRef<HTMLDivElement | null>(null)

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + products.length) % products.length
    setDirection(nextIdx > activeIndex ? 1 : -1)
    onChangeActive(products[wrapped].id)
  }

  // Keep active thumbnail visible inside the horizontal carousel
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const activeBtn = rail.querySelector(`[data-card-index="${activeIndex}"]`) as
      | HTMLElement
      | null
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      })
    }
  }, [activeIndex])

  // Keyboard arrows when user interacts near showcase
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > 180
      if (!inView) return
      if (e.key === 'ArrowRight') goTo(activeIndex + 1)
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx, y: ny })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  const theme = active.theme
  const progressPct = ((activeIndex + 1) / products.length) * 100

  return (
    <section
      id="showcase"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: `radial-gradient(circle at 52% 45%, ${theme.bgTo} 0%, ${theme.bgFrom} 72%)`,
        color: theme.text,
      }}
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden transition-[background,color] duration-700 ease-out pt-24 pb-6 sm:pb-8 px-4 sm:px-6 md:px-12"
    >
      {/* Subtle architectural dot matrix matching reference #3 */}
      <div
        className="pointer-events-none absolute top-28 left-6 w-20 h-32 opacity-20 hidden lg:block"
        style={{
          backgroundImage: `radial-gradient(${theme.text} 1.25px, transparent 1.25px)`,
          backgroundSize: '14px 14px',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-44 right-8 w-20 h-28 opacity-20 hidden lg:block"
        style={{
          backgroundImage: `radial-gradient(${theme.text} 1.25px, transparent 1.25px)`,
          backgroundSize: '14px 14px',
        }}
      />

      {/* Ambient shoe-matched glow behind product */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] md:w-[760px] md:h-[520px] rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: theme.glow }}
      />

      {/* Oversized giant watermark typography behind shoe */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={active.id + '-wm'}
            initial={{ opacity: 0, scale: 0.92, x: direction * 60 }}
            animate={{ opacity: 1, scale: 1, x: tilt.x * -32, y: tilt.y * -18 }}
            exit={{ opacity: 0, scale: 1.06, x: direction * -60 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ color: theme.watermarkColor }}
            className="font-display font-extrabold uppercase whitespace-nowrap leading-none tracking-[-0.04em] text-[22vw] md:text-[18vw]"
          >
            {active.watermark}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Top micro breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-[1440px] w-full mx-auto flex items-center justify-between text-[10px] uppercase tracking-[0.28em]"
      >
        <span style={{ color: theme.mutedText }}>
          Collection / {active.category} / {active.shortName}
        </span>
        <span style={{ color: theme.mutedText }} className="hidden sm:inline">
          Use &larr; &rarr; or select below
        </span>
      </motion.div>

      {/* Main Showcase Stage */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 md:py-10">
        {/* Left: Editorial Stacked Title & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col items-start order-2 lg:order-1"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id + '-left'}
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <span
                className="inline-block text-[10px] font-semibold uppercase tracking-[0.28em] px-3 py-1 rounded-full mb-4"
                style={{
                  backgroundColor: active.isLightTheme
                    ? 'rgba(0,0,0,0.08)'
                    : 'rgba(255,255,255,0.12)',
                  color: theme.text,
                }}
              >
                {active.category} Edition
              </span>

              <h2 className="font-display text-3xl sm:text-5xl xl:text-[3.75rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em]">
                {active.name}
              </h2>

              {/* Compact mobile/tablet price & rating strip */}
              <div className="lg:hidden mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="font-display text-2xl font-bold tabular-nums">
                  {formatPHP(active.price)}
                </span>
                {active.originalPrice && (
                  <span
                    className="text-xs line-through tabular-nums"
                    style={{ color: theme.mutedText }}
                  >
                    {formatPHP(active.originalPrice)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {active.rating.toFixed(1)}
                </span>
                <span
                  className="text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: theme.mutedText }}
                >
                  {active.colorway}
                </span>
              </div>

              <p
                className="mt-4 text-sm md:text-[15px] leading-relaxed max-w-sm"
                style={{ color: theme.mutedText }}
              >
                {active.subtitle} {active.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => onOpenDetail(active)}
                  data-cursor="SHOP"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.22em] shadow-xl hover:scale-[1.03] transition-transform"
                >
                  <span>Shop Now</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <button
                  onClick={() => onQuickAdd(active)}
                  style={{
                    borderColor: theme.cardBorder,
                    color: theme.text,
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-80 transition-opacity"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Quick Add</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Counter & Progress Line */}
          <div className="mt-8 w-full max-w-[240px]">
            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums mb-2">
              <span className="font-semibold">{active.indexLabel}</span>
              <span style={{ color: theme.mutedText }}>
                / {String(products.length).padStart(2, '0')}
              </span>
            </div>
            <div
              className="h-[2px] w-full rounded-full overflow-hidden"
              style={{
                backgroundColor: active.isLightTheme
                  ? 'rgba(0,0,0,0.14)'
                  : 'rgba(255,255,255,0.18)',
              }}
            >
              <motion.div
                className="h-full rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ backgroundColor: theme.text }}
              />
            </div>
          </div>
        </motion.div>

        {/* Center: Large Floating Product Cutout */}
        <motion.div
          initial={{ opacity: 0, y: 46, scale: 0.88 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.78, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center order-1 lg:order-2 min-h-[260px] sm:min-h-[340px] lg:min-h-[430px]"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id + '-shoe'}
              initial={{
                opacity: 0,
                x: direction * 90,
                scale: 0.84,
                rotate: direction > 0 ? -24 : -6,
                filter: 'blur(8px)',
              }}
              animate={{
                opacity: 1,
                x: tilt.x * 26,
                y: tilt.y * 18,
                scale: 1,
                rotate: -14 + tilt.x * 8,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                x: direction * -90,
                scale: 0.84,
                rotate: direction > 0 ? -6 : -24,
                filter: 'blur(8px)',
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onOpenDetail(active)}
              data-cursor="VIEW"
              className="relative w-full max-w-[540px] cursor-pointer select-none"
            >
              <img
                src={active.image}
                alt={active.name}
                draggable={false}
                className="w-full h-auto object-contain drop-shadow-[0_40px_48px_rgba(0,0,0,0.48)] transition-transform duration-500 hover:scale-[1.04]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Soft Ground Contact Shadow */}
          <div
            className="w-[62%] h-7 rounded-full blur-2xl -mt-3 opacity-55 transition-colors duration-500"
            style={{
              backgroundColor: active.isLightTheme
                ? 'rgba(0,0,0,0.38)'
                : 'rgba(0,0,0,0.72)',
            }}
          />
        </motion.div>

        {/* Right: Price, Colorway & Specs Readout */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-3 hidden lg:flex flex-col items-end text-right order-3"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id + '-right'}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.26em] mb-1"
                  style={{ color: theme.mutedText }}
                >
                  Colorway
                </p>
                <p className="text-sm font-semibold">{active.colorway}</p>
              </div>

              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.26em] mb-1"
                  style={{ color: theme.mutedText }}
                >
                  Price (BDT)
                </p>
                <div className="flex items-baseline justify-end gap-2.5">
                  <span className="font-display text-4xl font-bold tabular-nums leading-none">
                    {formatPHP(active.price)}
                  </span>
                </div>
                {active.originalPrice && (
                  <p
                    className="text-xs line-through tabular-nums mt-1"
                    style={{ color: theme.mutedText }}
                  >
                    {formatPHP(active.originalPrice)}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-current"
                    style={{ color: theme.text }}
                  />
                ))}
                <span className="text-xs font-semibold ml-1.5 tabular-nums">
                  {active.rating.toFixed(1)}
                </span>
              </div>

              <div className="pt-3 border-t space-y-2" style={{ borderColor: theme.cardBorder }}>
                <div className="flex items-center justify-end gap-4 text-xs">
                  <span style={{ color: theme.mutedText }}>Weight</span>
                  <span className="font-semibold tabular-nums">{active.specs.weight}</span>
                </div>
                <div className="flex items-center justify-end gap-4 text-xs">
                  <span style={{ color: theme.mutedText }}>Cushion</span>
                  <span className="font-semibold">{active.specs.cushion}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Floating Horizontal Product Selector Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-[1440px] w-full mx-auto pt-4 flex items-center gap-3 md:gap-4"
      >
        <button
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous shoe"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
            color: theme.text,
          }}
          className="w-10 h-10 md:w-11 md:h-11 rounded-full border backdrop-blur-xl flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={railRef}
          className="flex-1 flex items-stretch gap-3 overflow-x-auto no-scrollbar py-2 px-1 snap-x snap-mandatory"
        >
          {products.map((product, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={product.id}
                data-card-index={idx}
                onClick={() => {
                  setDirection(idx >= activeIndex ? 1 : -1)
                  onChangeActive(product.id)
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onChangeActive(product.id)
                  }
                }}
                style={{
                  backgroundColor: isActive ? theme.cardActiveBg : theme.cardBg,
                  borderColor: isActive ? theme.text : theme.cardBorder,
                }}
                className={`snap-center shrink-0 w-[186px] sm:w-[228px] rounded-2xl border backdrop-blur-xl p-2.5 sm:p-3 flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-all duration-300 ${
                  isActive
                    ? 'scale-[1.03] shadow-2xl'
                    : 'opacity-80 hover:opacity-100 hover:-translate-y-0.5'
                }`}
              >
                <div className="w-16 h-12 shrink-0 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.shortName}
                    className={`w-full h-full object-contain -rotate-12 transition-transform duration-300 ${
                      isActive ? 'scale-110' : ''
                    }`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wide truncate">
                    {product.shortName}
                  </p>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-2.5 h-2.5 fill-current opacity-85"
                      />
                    ))}
                  </div>
                  <p className="text-xs font-semibold tabular-nums mt-1">
                    {formatPHP(product.price)}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onQuickAdd(product)
                  }}
                  aria-label={`Add ${product.name} to bag`}
                  style={{
                    backgroundColor: isActive ? theme.buttonBg : 'transparent',
                    color: isActive ? theme.buttonText : theme.text,
                    borderColor: theme.cardBorder,
                  }}
                  className="w-7 h-7 rounded-full border flex items-center justify-center shrink-0 hover:scale-110 transition-transform"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          })}
        </div>

        <button
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next shoe"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
            color: theme.text,
          }}
          className="w-10 h-10 md:w-11 md:h-11 rounded-full border backdrop-blur-xl flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  )
}
