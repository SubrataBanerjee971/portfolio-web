"use client"

import { motion } from "framer-motion"
import { floatingSkills } from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

const pillPositions: Record<string, string> = {
  "top-left": "md:left-[6%] md:top-[16%]",
  "mid-left": "md:left-[2%] md:top-[48%]",
  "bottom-left": "md:left-[8%] md:bottom-[14%]",
  "top-right": "md:right-[6%] md:top-[16%]",
  "mid-right": "md:right-[2%] md:top-[48%]",
  "bottom-right": "md:right-[8%] md:bottom-[14%]",
}

export function StatementSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 soft-lime-spot"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_PREMIUM }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-roxaine italic text-xl text-neutral-500 md:text-2xl">
            Hello!
          </span>

          <h2 className="mt-4 text-balance text-2xl font-medium leading-[1.32] tracking-tight text-ink sm:text-3xl md:text-[38px]">
            focus is on blending clean architecture, thoughtful design, and
            problem-solving to{" "}
            <span className="text-neutral-400">
              craft applications that solve real problems
            </span>
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:mt-0">
          {floatingSkills.map((skill, index) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.08 + index * 0.06,
                ease: EASE_PREMIUM,
              }}
              className={`md:absolute ${pillPositions[skill.position]}`}
            >
              <motion.div
                animate={{
                  y: [0, index % 2 === 0 ? -5 : 5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3.6 + index * 0.45,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.08, y: -4, transition: SPRING_TACTILE }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border border-black/[0.08] bg-white/95 px-3.5 py-1.5 text-xs font-medium text-ink shadow-[0_8px_24px_rgba(17,20,17,0.06)] backdrop-blur-md transition-shadow hover:shadow-editorial"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: skill.dot }}
                />
                <span>{skill.label}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
