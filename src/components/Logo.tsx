import React from 'react'

interface LogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export const Logo: React.FC<LogoProps> = ({
  size = 42,
  className = '',
  showText = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        style={{ width: size, height: size }}
        className="relative shrink-0 rounded-full overflow-hidden ring-1 ring-white/25 shadow-[0_0_24px_rgba(255,255,255,0.08)] bg-black"
      >
        <img
          src="/assets/logo.png"
          alt="SHOE SHOP PH Logo"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm tracking-[0.18em] font-bold uppercase text-white">
            Shoe Shop PH
          </span>
          <span className="text-[10px] tracking-[0.26em] uppercase text-zinc-400 mt-1">
            Curated Court
          </span>
        </div>
      )}
    </div>
  )
}
