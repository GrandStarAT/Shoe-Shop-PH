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
        className="relative shrink-0 rounded-full overflow-hidden ring-1 ring-white/30 shadow-[0_0_24px_rgba(255,255,255,0.12)] bg-white"
      >
        <img
          src="/assets/logo.png"
          alt="Premium Export Shoes Logo"
          className="w-full h-full object-contain"
          draggable={false}
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none min-w-0">
          <span className="font-display text-[11px] sm:text-sm tracking-[0.09em] sm:tracking-[0.12em] font-bold uppercase text-white truncate max-w-[140px] sm:max-w-none">
            Premium Export Shoes
          </span>
          <span className="hidden sm:block text-[10px] tracking-[0.26em] uppercase text-zinc-400 mt-1">
            Curated Collection
          </span>
        </div>
      )}
    </div>
  )
}
