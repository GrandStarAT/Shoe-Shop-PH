import React, { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

interface CustomCursorProps {
  enabled: boolean
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled }) => {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState('')
  const [isFinePointer, setIsFinePointer] = useState(false)

  const x = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 })
  const y = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches || !enabled) {
      document.body.classList.remove('has-custom-cursor')
      setIsFinePointer(false)
      return
    }
    setIsFinePointer(true)
    document.body.classList.add('has-custom-cursor')

    const onMove = (e: MouseEvent) => {
      setVisible(true)
      x.set(e.clientX)
      y.set(e.clientY)

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor]'
      ) as HTMLElement | null
      if (target) {
        setHovering(true)
        setLabel(target.getAttribute('data-cursor') ?? '')
      } else {
        setHovering(false)
        setLabel('')
      }
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled || !isFinePointer || !visible) return null

  return (
    <motion.div
      style={{ x, y }}
      className="fixed top-0 left-0 z-[120] pointer-events-none -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: label ? 76 : hovering ? 40 : 12,
          height: label ? 76 : hovering ? 40 : 12,
          backgroundColor: label
            ? 'rgba(255,255,255,0.92)'
            : hovering
            ? 'rgba(255,255,255,0.12)'
            : 'rgba(255,255,255,0.95)',
          borderColor: hovering ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="rounded-full border flex items-center justify-center backdrop-blur-sm mix-blend-difference"
      >
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black mix-blend-normal">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}
