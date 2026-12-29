import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, ArrowUpRight, Star } from 'lucide-react'
import { AnimatedTypography } from './AnimatedTypography'
import { formatPHP } from '../data/products'
import type { Product, ProductCategory } from '../types'

interface ProductCatalogProps {
  products: Product[]
  selectedCategory: ProductCategory | 'All'
  onSelectCategory: (cat: ProductCategory | 'All') => void
  onOpenDetail: (product: Product) => void
  onQuickAdd: (product: Product) => void
}

const CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'Running',
  'Lifestyle',
]

const TiltCard: React.FC<{
  product: Product
  index: number
  onOpenDetail: (p: Product) => void
  onQuickAdd: (p: Product) => void
}> = ({ product, index, onOpenDetail, onQuickAdd }) => {
  const [rot, setRot] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setRot({ x: -py * 10, y: px * 10 })
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setRot({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        transition:
          rot.x === 0 && rot.y === 0
            ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.08s linear',
      }}
      className="group relative rounded-3xl border border-white/10 bg-[#101014] overflow-hidden flex flex-col justify-between hover:border-white/25 transition-colors"
    >
      {/* Image stage with subtle shoe-color aura on hover */}
      <div
        onClick={() => onOpenDetail(product)}
        data-cursor="VIEW"
        className="relative aspect-[4/3] w-full flex items-center justify-center p-8 cursor-pointer overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 55%, ${product.theme.bgTo}55 0%, transparent 72%)`,
          }}
        />
        <span className="absolute top-4 left-5 text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-500">
          {product.indexLabel} / {product.category}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onQuickAdd(product)
          }}
          aria-label={`Quick add ${product.name}`}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-white/15 bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 w-[86%] h-auto object-contain -rotate-12 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
        />
      </div>

      {/* Metadata footer */}
      <div className="p-6 pt-4 border-t border-white/[0.08] flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 truncate">
            {product.colorway}
          </p>
          <h3 className="font-display text-lg font-bold text-white mt-1 truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Star className="w-3 h-3 fill-zinc-200 text-zinc-200" />
            <span className="text-[11px] text-zinc-300 tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-zinc-600">&bull;</span>
            <span className="text-[11px] text-zinc-400">{product.stock} left</span>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="font-display text-lg font-bold text-white tabular-nums">
            {formatPHP(product.price)}
          </p>
          <button
            onClick={() => onOpenDetail(product)}
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white mt-1 transition-colors"
          >
            <span>Inspect</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onOpenDetail,
  onQuickAdd,
}) => {
  const filtered =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  return (
    <section
      id="catalog"
      className="relative bg-[#09090b] text-white py-24 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-3">
              Complete Archive &bull; {filtered.length} Pairs
            </p>
            <AnimatedTypography
              text="THE ROTATION."
              as="h2"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[-0.03em] text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 border ${
                    active
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-zinc-400 border-white/15 hover:text-white hover:border-white/35'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, idx) => (
            <TiltCard
              key={product.id}
              product={product}
              index={idx}
              onOpenDetail={onOpenDetail}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
