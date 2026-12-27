import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { PRODUCTS } from './data/products'
import type { CartItem, Product, ProductCategory } from './types'
import { AnimatedIntro } from './components/AnimatedIntro'
import { CustomCursor } from './components/CustomCursor'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { MarqueeText } from './components/MarqueeText'
import { InteractiveShowcase } from './components/InteractiveShowcase'
import { ProductCatalog } from './components/ProductCatalog'
import { CraftSection } from './components/CraftSection'
import { Footer } from './components/Footer'
import { SectionReveal } from './components/SectionReveal'
import { FullscreenMenu } from './components/FullscreenMenu'
import { CartDrawer } from './components/CartDrawer'
import { ProductDetailModal } from './components/ProductDetailModal'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [introDone, setIntroDone] = useState(false)
  const [activeShowcaseId, setActiveShowcaseId] = useState(PRODUCTS[0].id)
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [customCursorEnabled, setCustomCursorEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ssph-custom-cursor')
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ssph-cart')
      return saved ? (JSON.parse(saved) as CartItem[]) : []
    } catch {
      return []
    }
  })

  // Persist cart in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ssph-cart', JSON.stringify(cart))
    } catch {
      // ignore storage errors
    }
  }, [cart])

  // Always start at the Hero section when the page loads
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  // Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Keep page locked at the top (Hero) during intro, then unlock cleanly
  useEffect(() => {
    const lenis = lenisRef.current
    if (!introDone) {
      window.scrollTo(0, 0)
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      window.scrollTo(0, 0)
      document.body.style.overflow = ''
      lenis?.scrollTo(0, { immediate: true })
      lenis?.start()
      ScrollTrigger.refresh()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [introDone])

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev))
    }, 2400)
  }, [])

  const handleAddToCart = useCallback(
    (product: Product, size?: number) => {
      const chosenSize =
        size ?? (product.sizes.includes(9) ? 9 : product.sizes[0])
      setCart((prev) => {
        const existing = prev.find(
          (i) => i.product.id === product.id && i.size === chosenSize
        )
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id && i.size === chosenSize
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        }
        return [...prev, { product, size: chosenSize, quantity: 1 }]
      })
      showToast(`Added ${product.shortName} (US ${chosenSize})`)
    },
    [showToast]
  )

  const handleUpdateQty = useCallback(
    (productId: string, size: number, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      )
    },
    []
  )

  const handleRemoveItem = useCallback((productId: string, size: number) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    )
  }, [])

  // Persist cursor preference
  useEffect(() => {
    try {
      localStorage.setItem('ssph-custom-cursor', String(customCursorEnabled))
    } catch {
      // ignore storage errors
    }
  }, [customCursorEnabled])

  const handleToggleCursor = useCallback(() => {
    setCustomCursorEnabled((prev) => {
      const next = !prev
      showToast(next ? 'Circle cursor enabled' : 'Original cursor enabled')
      return next
    })
  }, [showToast])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f5f5f5]">
      <div className="grain-overlay" />
      <CustomCursor enabled={customCursorEnabled} />
      <ScrollProgressBar />

      {!introDone && <AnimatedIntro onComplete={() => setIntroDone(true)} />}

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        products={PRODUCTS}
        onSelectProduct={setActiveShowcaseId}
        onSelectCategory={setSelectedCategory}
        customCursorEnabled={customCursorEnabled}
        onToggleCursor={handleToggleCursor}
      />

      <main>
        <HeroSection
          ready={introDone}
          featured={PRODUCTS[2]} /* Kobe 4 Black & Gold fits the monochrome hero */
          onExploreShowcase={() =>
            document
              .getElementById('showcase')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          onQuickView={setDetailProduct}
        />

        <SectionReveal variant="rise">
          <MarqueeText />
        </SectionReveal>

        <SectionReveal variant="zoom">
          <InteractiveShowcase
            products={PRODUCTS}
            activeId={activeShowcaseId}
            onChangeActive={setActiveShowcaseId}
            onOpenDetail={setDetailProduct}
            onQuickAdd={(p) => handleAddToCart(p)}
          />
        </SectionReveal>

        <SectionReveal variant="wipe">
          <ProductCatalog
            products={PRODUCTS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenDetail={setDetailProduct}
            onQuickAdd={(p) => handleAddToCart(p)}
          />
        </SectionReveal>

        <SectionReveal variant="rise">
          <CraftSection />
        </SectionReveal>
      </main>

      <SectionReveal variant="rise">
        <Footer />
      </SectionReveal>

      <FullscreenMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        products={PRODUCTS}
        onSelectProduct={setActiveShowcaseId}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] glass-dark rounded-full px-5 py-3 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-white shadow-2xl"
          >
            <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
              <Check className="w-3 h-3" />
            </span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
