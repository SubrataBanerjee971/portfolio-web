"use client"

import { Fragment } from "react"
import { motion } from "framer-motion"
import { processSteps } from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

const cardOffsets = ["md:mt-4", "md:mt-0", "md:mt-4"]

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Ambient lime spotlight behind card 2 & 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[28%] h-[360px] w-[420px] rounded-full bg-[#b8ff3b]/30 blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mb-14 text-center md:mb-16"
        >
          <span className="font-roxaine italic text-sm text-neutral-500 md:text-base">
            / Our Process Explored
          </span>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Here&apos;s how it works
          </h2>
        </motion.div>

        {/* 5-track grid on desktop: [Card 01] [Arrow] [Card 02] [Arrow] [Card 03] */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_64px_1fr_64px_1fr] md:gap-0">
          {processSteps.map((step, index) => (
            <Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 36, rotate: index === 1 ? 2.5 : -2.5 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: index === 0 ? -1.8 : index === 1 ? 1.4 : -1.4,
                }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.025,
                  transition: SPRING_TACTILE,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: EASE_PREMIUM,
                }}
                className={`group relative z-10 flex min-h-[260px] flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white/95 p-7 shadow-editorial backdrop-blur-xl transition-shadow hover:border-[#a3e635]/70 hover:shadow-editorial-hover ${cardOffsets[index]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-light tracking-tight text-ink transition-colors group-hover:text-[#65a30d]">
                    {step.number}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-200 transition-colors group-hover:bg-[#a3e635]" />
                </div>

                <div className="mt-12">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                    {step.description}
                  </p>
                </div>
              </motion.div>

              {/* Dedicated Arrow Track 1 (between 01 and 02) */}
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="hidden h-full items-start justify-center pt-14 md:flex"
                >
                  <svg
                    viewBox="0 0 64 40"
                    fill="none"
                    className="h-10 w-14 overflow-visible"
                  >
                    <motion.path
                      d="M6 26 C 20 8, 42 8, 56 22"
                      stroke="#74c612"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: 0.25, ease: EASE_PREMIUM }}
                    />
                    <motion.path
                      d="M49 16 L57 23 L48 27"
                      stroke="#74c612"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.0 }}
                    />
                  </svg>
                </div>
              )}

              {/* Dedicated Arrow Track 2 (between 02 and 03) */}
              {index === 1 && (
                <div
                  aria-hidden="true"
                  className="hidden h-full items-center justify-center pt-10 md:flex"
                >
                  <svg
                    viewBox="0 0 64 48"
                    fill="none"
                    className="h-12 w-14 overflow-visible"
                  >
                    <motion.path
                      d="M6 20 C 18 38, 34 38, 32 22 C 30 10, 44 12, 56 24"
                      stroke="#74c612"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.0, delay: 0.4, ease: EASE_PREMIUM }}
                    />
                    <motion.path
                      d="M49 18 L57 25 L48 29"
                      stroke="#74c612"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.25 }}
                    />
                  </svg>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
