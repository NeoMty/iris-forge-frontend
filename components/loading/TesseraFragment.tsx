'use client'

import { motion } from 'framer-motion'

interface TesseraFragmentProps {
  color: string
  top: number
  left: number
  delay: number
}

export function TesseraFragment({ color, top, left, delay }: TesseraFragmentProps) {
  return (
    <motion.div
      className="absolute w-4 h-4 rounded-sm"
      style={{
        backgroundColor: color,
        top: `${top}px`,
        left: `${left}px`,
      }}
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay,
        duration: 0.5,
        ease: 'easeOut',
      }}
    />
  )
}
