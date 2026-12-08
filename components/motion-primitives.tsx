"use client"

import { motion, useScroll, useSpring, type HTMLMotionProps } from "framer-motion"
import type { ReactNode } from "react"

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 280,
  damping: 24,
  mass: 0.85,
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#7cd91b] via-[#a6ff2e] to-[#4ade80]"
    />
  )
}

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  delay?: number
  yOffset?: number
  className?: string
}

export function FadeInUp({
  children,
  delay = 0,
  yOffset = 28,
  className,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: EASE_PREMIUM,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.09,
}: {
  children: ReactNode
  className?: string
  stagger?: number
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASE_PREMIUM,
    },
  },
}
