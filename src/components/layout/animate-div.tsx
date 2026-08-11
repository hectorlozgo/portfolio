'use client'

import { motion } from 'motion/react'
import type { TargetAndTransition, VariantLabels, Transition } from 'motion/react'

interface AnimateDivProps {
  initial?: boolean | TargetAndTransition | VariantLabels
  whileInView?: TargetAndTransition | VariantLabels
  transition?: Transition
  viewport?: {
    once?: boolean
    amount?: number | 'some' | 'all'
    margin?: string
  }
  className?: string
  children: React.ReactNode
}

export const AnimateDiv = ({ ...props }: AnimateDivProps) => {
  return (
    <motion.div
      className={props.className}
      initial={props.initial || { opacity: 0, y: 24 }}
      whileInView={props.whileInView || { opacity: 1, y: 0 }}
      transition={props.transition || { duration: 0.55, ease: 'easeOut' }}
      viewport={props.viewport || { once: true, amount: 0.25 }}
    >
      {props.children}
    </motion.div>
  )
}
