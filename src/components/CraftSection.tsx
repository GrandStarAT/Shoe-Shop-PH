import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Layers, Truck } from 'lucide-react'
import { AnimatedTypography } from './AnimatedTypography'

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Verified Authentic',
    text: 'Every silhouette is inspected stitch-by-stitch before entering our Manila vault.',
  },
  {
    icon: Zap,
    title: 'Court-First Curation',
    text: 'Only elite traction patterns, responsive Zoom setups, and lockdown low-top builds.',
  },
  {
    icon: Layers,
    title: 'Editorial Presentation',
    text: 'Color-reactive showcase calibrated to celebrate each sneaker’s signature palette.',
  },
  {
    icon: Truck,
    title: 'Nationwide Express',
    text: 'Same-day Metro Manila dispatch and insured provincial courier delivery across PH.',
  },
]

export const CraftSection: React.FC = () => {
  return (
    <section
      id="craft"
      className="relative bg-[#0d0d10] text-white py-24 md:py-32 px-6 md:px-12 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-4">
              Philosophy &bull; Monochrome Precision
            </p>
            <AnimatedTypography
              text="ENGINEERED FOR PURE PERFORMANCE."
              as="h2"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.03em]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
              Premium Export Shoes pairs stripped-back black, white, gray, and silver
              editorial minimalism with high-octane performance footwear — letting
              each colorway command the room the moment it arrives.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 34, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-white/10 bg-[#121216] p-7 hover:border-white/25 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-zinc-100" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
