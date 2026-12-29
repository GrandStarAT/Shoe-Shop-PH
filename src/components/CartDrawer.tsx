import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react'
import { formatPHP } from '../data/products'
import type { CartItem } from '../types'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQty: (productId: string, size: number, delta: number) => void
  onRemoveItem: (productId: string, size: number) => void
  onClearCart: () => void
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkedOut, setCheckedOut] = useState(false)

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const freeShippingThreshold = 8000
  const remaining = Math.max(0, freeShippingThreshold - subtotal)

  const handleCheckout = () => {
    setCheckedOut(true)
    window.setTimeout(() => {
      onClearCart()
      setCheckedOut(false)
      onClose()
    }, 2400)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[96] w-full max-w-md bg-[#0c0c0f] border-l border-white/12 text-white flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.14em]">
                  Your Bag
                </h2>
                <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 mt-0.5">
                  {items.reduce((s, i) => s + i.quantity, 0)} Item(s)
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free shipping meter */}
            {items.length > 0 && !checkedOut && (
              <div className="px-6 py-3.5 bg-white/[0.03] border-b border-white/10">
                <p className="text-[11px] text-zinc-300 tracking-wide mb-2">
                  {remaining === 0
                    ? 'You unlocked free Metro Manila express shipping.'
                    : `Add ${formatPHP(remaining)} more for free express shipping.`}
                </p>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <CheckCircle2 className="w-14 h-14 text-white mb-4" />
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                    Order Reserved
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2 max-w-xs leading-relaxed">
                    Thank you for choosing Premium Export Shoes. This is a demo checkout
                    confirmation.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <p className="font-editorial italic text-3xl text-zinc-300">
                    Your bag is empty.
                  </p>
                  <p className="text-xs text-zinc-500 mt-3 max-w-xs leading-relaxed">
                    Explore the interactive showcase and pick your court pair to get
                    started.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="flex gap-4 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
                    >
                      <div
                        className="w-24 h-20 rounded-xl flex items-center justify-center p-2 shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${item.product.theme.bgFrom}, ${item.product.theme.bgTo})`,
                        }}
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-contain -rotate-12 drop-shadow-lg"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold text-white truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {item.product.colorway} &bull; US {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label="Remove item"
                            className="text-zinc-500 hover:text-white transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-2 py-1">
                            <button
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/15"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold tabular-nums w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/15"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-white">
                            {formatPHP(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="p-6 border-t border-white/10 bg-[#09090b] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400 uppercase tracking-[0.2em] text-[11px]">
                    Subtotal
                  </span>
                  <span className="font-display text-xl font-bold tabular-nums">
                    {formatPHP(subtotal)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-[0.22em] hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Checkout Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
