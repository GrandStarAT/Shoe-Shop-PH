import React from 'react'
import { motion } from 'framer-motion'

interface AnimatedTypographyProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  splitBy?: 'word' | 'char'
  delay?: number
  inView?: boolean
}

export const AnimatedTypography: React.FC<AnimatedTypographyProps> = ({
  text,
  className = '',
  as = 'h2',
  splitBy = 'word',
  delay = 0,
  inView = true,
}) => {
  const parts = splitBy === 'char' ? text.split('') : text.split(' ')
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(inView
        ? { whileInView: 'visible', viewport: { once: false, amount: 0.25 } }
        : { animate: 'visible' })}
    >
      {parts.map((part, idx) => (
        <span key={idx} className="inline-block overflow-hidden align-top">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.72,
                  delay: delay + idx * (splitBy === 'char' ? 0.025 : 0.07),
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {part === ' ' ? '\u00A0' : part}
            {splitBy === 'word' && idx < parts.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
