import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { formatPHP } from '../data/products'
import type { Product } from '../types'

interface FullscreenMenuProps {
  open: boolean
  onClose: () => void
  products: Product[]
  onSelectProduct: (productId: string) => void
}

const NAV_LINKS = [
  { label: 'Hero', target: 'hero', num: '01' },
  { label: 'Showcase', target: 'showcase', num: '02' },
  { label: 'Archive', target: 'catalog', num: '03' },
  { label: 'Craft & Spec', target: 'craft', num: '04' },
  { label: 'Contact', target: 'footer', num: '05' },
]

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  open,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [hoveredProduct, setHoveredProduct] = useState<Product>(products[0])

  const go = (target: string) => {
    onClose()
    window.setTimeout(() => {
      const el = document.getElementById(target)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 200)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] bg-[#08080a] text-white flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between max-w-[1440px] w-full mx-auto">
            <Logo size={42} showText />
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center split */}
          <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-10">
            <nav className="lg:col-span-7 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.target}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.16 + idx * 0.06, duration: 0.5 }}
                  onClick={() => go(link.target)}
                  onMouseEnter={() =>
                    setHoveredProduct(products[idx % products.length])
                  }
                  className="group flex items-baseline gap-5 text-left py-2 border-b border-white/10"
                >
                  <span className="text-xs font-mono text-zinc-500">{link.num}</span>
                  <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-zinc-200 group-hover:text-white group-hover:translate-x-3 transition-all duration-300">
                    {link.label}
                  </span>
                  <ArrowUpRight className="ml-auto w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
                </motion.button>
              ))}
            </nav>

            <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center">
              <div className="relative w-full aspect-[4/3] rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center p-8 overflow-hidden">
                <span className="absolute font-display text-7xl font-extrabold uppercase text-white/[0.04] select-none tracking-tighter">
                  {hoveredProduct.watermark}
                </span>
                <motion.img
                  key={hoveredProduct.id}
                  src={hoveredProduct.image}
                  alt={hoveredProduct.name}
                  initial={{ opacity: 0, scale: 0.85, rotate: -22 }}
                  animate={{ opacity: 1, scale: 1, rotate: -14 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-[85%] object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)]"
                />
              </div>
              <div className="mt-4 w-full flex items-center justify-between text-xs uppercase tracking-[0.2em]">
                <span className="text-zinc-300 font-medium">{hoveredProduct.name}</span>
                <button
                  onClick={() => {
                    onSelectProduct(hoveredProduct.id)
                    go('showcase')
                  }}
                  className="text-white underline underline-offset-4 hover:text-zinc-300"
                >
                  View — {formatPHP(hoveredProduct.price)}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom info */}
          <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            <span>Manila &bull; Philippines</span>
            <span>Monochrome Edition &copy; 2026 Premium Export Shoes</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
