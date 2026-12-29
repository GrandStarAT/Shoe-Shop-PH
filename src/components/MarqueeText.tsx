import React from 'react'

interface MarqueeTextProps {
  items?: string[]
  className?: string
}

const DEFAULT_ITEMS = [
  'PREMIUM EXPORT SHOES',
  'REDTAPE AERO FLOW',
  'ADIDAS RUNFALCON 5',
  'CRIVIT PULSE SERIES',
  'REEBOK FLOAT MAGENTA',
  'ESPRESSO SUEDE',
  'MANILA EXPRESS SHIPPING',
]

export const MarqueeText: React.FC<MarqueeTextProps> = ({
  items = DEFAULT_ITEMS,
  className = '',
}) => {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div
      className={`relative w-full overflow-hidden border-y border-white/10 bg-[#0b0b0e] py-5 ${className}`}
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-sm md:text-base font-semibold uppercase tracking-[0.26em] text-zinc-200 whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  )
}
