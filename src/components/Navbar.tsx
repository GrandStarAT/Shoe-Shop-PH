import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, ChevronDown, ArrowUpRight, MousePointer2, CircleDot } from 'lucide-react'
import { Logo } from './Logo'
import { MagneticButton } from './MagneticButton'
import { formatPHP } from '../data/products'
import type { Product, ProductCategory } from '../types'

interface NavbarProps {
  cartCount: number
  onOpenCart: () => void
  onOpenMenu: () => void
  products: Product[]
  onSelectProduct: (productId: string) => void
  onSelectCategory: (category: ProductCategory | 'All') => void
  customCursorEnabled: boolean
  onToggleCursor: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenMenu,
  products,
  onSelectProduct,
  onSelectCategory,
  customCursorEnabled,
  onToggleCursor,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMegaOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5 px-3 sm:py-3 sm:px-4 md:px-8' : 'py-4 px-4 sm:py-5 sm:px-6 md:px-10'
      }`}
    >
      <div
        className={`mx-auto max-w-[1440px] flex items-center justify-between gap-2 transition-all duration-500 rounded-full ${
          scrolled
            ? 'glass-dark px-3.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'px-0.5 sm:px-1 py-1 bg-transparent'
        }`}
      >
        {/* Left: Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left focus:outline-none"
          data-cursor="HOME"
        >
          <Logo size={scrolled ? 36 : 42} showText />
        </button>

        {/* Center: Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-300">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              onClick={() => setMegaOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-2"
            >
              <span>Collection</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  megaOpen ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[680px]"
                >
                  <div className="glass-dark rounded-3xl p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)] grid grid-cols-12 gap-6">
                    <div className="col-span-4 border-r border-white/10 pr-4 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] tracking-[0.28em] text-zinc-500 uppercase mb-4">
                          Silhouettes
                        </p>
                        <ul className="space-y-2.5 text-sm normal-case tracking-normal">
                          {(['All', 'Running', 'Lifestyle'] as const).map((cat) => (
                            <li key={cat}>
                              <button
                                onClick={() => {
                                  onSelectCategory(cat)
                                  scrollToSection('catalog')
                                }}
                                className="w-full text-left flex items-center justify-between text-zinc-300 hover:text-white transition-colors group"
                              >
                                <span className="font-medium">
                                  {cat === 'All' ? 'All Models' : `${cat} Series`}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="text-[10px] text-zinc-500 normal-case tracking-normal mt-6 leading-relaxed">
                        7 curated silhouettes in Manila stock.
                      </p>
                    </div>

                    <div className="col-span-8 grid grid-cols-2 gap-3">
                      {products.slice(0, 4).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            onSelectProduct(p.id)
                            scrollToSection('showcase')
                          }}
                          className="group flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.06] transition-all text-left"
                        >
                          <div className="w-16 h-12 rounded-xl bg-zinc-900/80 flex items-center justify-center p-1 overflow-hidden shrink-0">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-full h-full object-contain -rotate-12 group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate normal-case tracking-normal">
                              {p.shortName}
                            </p>
                            <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">
                              {formatPHP(p.price)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => scrollToSection('showcase')}
            className="hover:text-white transition-colors"
          >
            Showcase
          </button>
          <button
            onClick={() => scrollToSection('catalog')}
            className="hover:text-white transition-colors"
          >
            Archive
          </button>
          <button
            onClick={() => scrollToSection('craft')}
            className="hover:text-white transition-colors"
          >
            Craft
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <MagneticButton
            onClick={onToggleCursor}
            aria-label={
              customCursorEnabled
                ? 'Switch to original cursor'
                : 'Switch to circle cursor'
            }
            title={
              customCursorEnabled
                ? 'Switch to original cursor'
                : 'Switch to circle cursor'
            }
            data-cursor="CURSOR"
            className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black text-white transition-colors duration-300"
          >
            {customCursorEnabled ? (
              <MousePointer2 className="w-4 h-4" />
            ) : (
              <CircleDot className="w-4 h-4" />
            )}
          </MagneticButton>

          <MagneticButton
            onClick={onOpenCart}
            data-cursor="CART"
            className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white text-black text-[10px] font-bold tabular-nums">
              {cartCount}
            </span>
          </MagneticButton>

          <MagneticButton
            onClick={onOpenMenu}
            aria-label="Open fullscreen menu"
            data-cursor="MENU"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black text-white transition-colors duration-300"
          >
            <Menu className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </header>
  )
}
