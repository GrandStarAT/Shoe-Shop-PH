import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface AnimatedIntroProps {
  onComplete: () => void
}

export const AnimatedIntro: React.FC<AnimatedIntroProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'reveal' | 'exit'>('loading')

  useEffect(() => {
    const start = performance.now()
    const duration = 1850
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('reveal')
        window.setTimeout(() => setPhase('exit'), 520)
        window.setTimeout(() => onComplete(), 1250)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete])

  const word = 'PREMIUM EXPORT SHOES'

  return (
    <AnimatePresence>
      {phase !== 'exit' ? (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709] text-white overflow-hidden"
        >
          {/* Ambient radial silver glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.25, opacity: 0.16 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-zinc-700 via-white to-zinc-500 blur-[120px]"
          />

          {/* Top subtle coordinates */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute top-8 left-8 right-8 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-zinc-400"
          >
            <span>Est. 2026</span>
            <span>Manila, PH</span>
          </motion.div>

          {/* Center Emblem + Progress Ring */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1.2"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="url(#silverRing)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={351.86}
                  strokeDashoffset={351.86 * (1 - progress / 100)}
                />
                <defs>
                  <linearGradient id="silverRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#f4f4f5" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.div
                initial={{ scale: 0.72, opacity: 0, filter: 'blur(10px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-1 ring-white/30 bg-white shadow-[0_0_50px_rgba(255,255,255,0.16)]"
              >
                <img
                  src="/assets/logo.png"
                  alt="Premium Export Shoes"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* Split text reveal */}
            <div className="mt-8 overflow-hidden flex flex-wrap justify-center items-center gap-[0.03em] px-4">
              {word.split('').map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.25 + idx * 0.028,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`font-display text-lg sm:text-2xl md:text-3xl font-bold tracking-[0.1em] ${
                    char === ' ' ? 'w-2.5 sm:w-3' : 'text-white'
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-3 text-[11px] uppercase tracking-[0.38em] text-zinc-400"
            >
              Archive &bull; Court Performance
            </motion.p>
          </div>

          {/* Bottom progress bar & counter */}
          <div className="absolute bottom-10 left-8 right-8 flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                {phase === 'reveal' ? 'Ready' : 'Loading Collection'}
              </span>
              <span className="font-display text-3xl md:text-4xl font-semibold tabular-nums text-zinc-100 leading-none">
                {String(progress).padStart(2, '0')}
                <span className="text-sm text-zinc-500 ml-1">%</span>
              </span>
            </div>
            <div className="h-px w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-zinc-500 via-white to-zinc-300 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      ) : (
        /* Split curtain exit */
        <div className="fixed inset-0 z-[100] pointer-events-none">
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#070709] border-b border-white/10"
          />
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: '100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#070709] border-t border-white/10"
          />
        </div>
      )}
    </AnimatePresence>
  )
}
