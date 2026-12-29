import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, ShieldCheck, Truck, RotateCw } from 'lucide-react'
import { formatPHP } from '../data/products'
import type { Product } from '../types'

interface ProductDetailModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, size: number) => void
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<number>(9)
  const [angle, setAngle] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes(9) ? 9 : product.sizes[0])
      setAngle({ x: 0, y: 0 })
    }
  }, [product])

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [onClose])

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[92] bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-3 sm:inset-6 md:inset-10 z-[93] mx-auto max-w-[1160px] max-h-[92svh] lg:max-h-[820px] my-auto rounded-[1.5rem] sm:rounded-[2rem] border border-white/15 bg-[#0c0c10] text-white overflow-y-auto lg:overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.9)] flex flex-col lg:grid lg:grid-cols-12"
          >
            <button
              onClick={onClose}
              aria-label="Close product view"
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full border border-white/20 bg-black/50 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left: Interactive 2.5D Product Viewer */}
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                setAngle({
                  x: ((e.clientX - r.left) / r.width - 0.5) * 28,
                  y: ((e.clientY - r.top) / r.height - 0.5) * -18,
                })
              }}
              onMouseLeave={() => setAngle({ x: 0, y: 0 })}
              style={{
                background: `radial-gradient(circle at 50% 45%, ${product.theme.bgTo} 0%, ${product.theme.bgFrom} 85%)`,
                color: product.theme.text,
              }}
              className="lg:col-span-7 relative flex flex-col items-center justify-center p-8 sm:p-10 overflow-hidden min-h-[220px] sm:min-h-[280px] shrink-0"
            >
              <span
                className="pointer-events-none absolute font-display font-extrabold uppercase text-[14vw] lg:text-[9rem] tracking-tighter select-none opacity-80"
                style={{ color: product.theme.watermarkColor }}
              >
                {product.watermark}
              </span>

              <div
                style={{
                  transform: `perspective(1000px) rotateY(${angle.x}deg) rotateX(${angle.y}deg) rotateZ(-12deg)`,
                  transition:
                    angle.x === 0 && angle.y === 0
                      ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
                      : 'transform 0.08s linear',
                }}
                className="relative z-10 w-[86%] max-w-[460px]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-contain drop-shadow-[0_38px_45px_rgba(0,0,0,0.5)]"
                />
              </div>

              <div
                className="absolute bottom-5 left-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] opacity-80"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Move pointer to inspect angle</span>
              </div>
            </div>

            {/* Right: Purchase & Spec Panel */}
            <div className="lg:col-span-5 p-6 md:p-9 overflow-y-auto flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400">
                  {product.category} &bull; {product.colorway}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight mt-2">
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-3 mt-3">
                  <span className="font-display text-2xl font-bold tabular-nums">
                    {formatPHP(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-zinc-500 line-through tabular-nums">
                      {formatPHP(product.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mt-4">
                  {product.description}
                </p>

                {/* Size selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-zinc-400 mb-3">
                    <span>Select Size (US)</span>
                    <span>{product.stock} pairs in stock</span>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-2.5 rounded-xl text-xs font-semibold tabular-nums border transition-all ${
                            active
                              ? 'bg-white text-black border-white'
                              : 'bg-white/[0.03] text-zinc-300 border-white/12 hover:border-white/40'
                          }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Spec grid */}
                <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-white/10">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-white/[0.03] p-3">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        {k}
                      </p>
                      <p className="text-xs font-semibold text-zinc-200 mt-1">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <button
                  onClick={() => {
                    onAddToCart(product, selectedSize)
                    onClose()
                  }}
                  className="w-full py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-[0.24em] hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-2.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag &mdash; {formatPHP(product.price)}</span>
                </button>

                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-300" />
                    100% Authentic
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-zinc-300" />
                    PH Express Delivery
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
