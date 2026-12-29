import React from 'react'
import { motion } from 'framer-motion'

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  variant?: 'rise' | 'zoom' | 'wipe'
  delay?: number
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = '',
  variant = 'rise',
  delay = 0,
}) => {
  const variants = {
    rise: {
      hidden: { opacity: 0, y: 48, scale: 0.985 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    zoom: {
      hidden: { opacity: 0, scale: 0.95, filter: 'blur(6px)' },
      visible: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    },
    wipe: {
      hidden: { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)', y: 32 },
      visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 },
    },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.06 }}
      variants={variants[variant]}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
