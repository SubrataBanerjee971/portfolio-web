"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"
import { ProjectPreview } from "./project-preview"

export function ShowcaseBento() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const leftCardY = useTransform(scrollYProgress, [0, 1], [24, -22])
  const rightCardY = useTransform(scrollYProgress, [0, 1], [-14, 24])

  return (
    <section className="relative px-4 py-10 md:px-12 md:py-14">
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: EASE_PREMIUM }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#b5ff33]/70 showcase-lime-aura p-5 shadow-[0_30px_90px_-20px_rgba(132,204,22,0.35)] md:rounded-[36px] md:p-8"
      >
        {/* Subtle grid texture overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff55_1px,transparent_1px)] [background-size:20px_20px] opacity-40"
        />

        <div className="relative z-10 grid gap-5 md:grid-cols-12">
          {/* Top-Left Preview */}
          <motion.a
            href="#projects"
            style={{ y: leftCardY }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_TACTILE}
            className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-3 shadow-editorial backdrop-blur-xl md:col-span-5"
          >
            <div className="h-[190px] sm:h-[220px]">
              <ProjectPreview variant={projects[0].previewVariant} />
            </div>
          </motion.a>

          {/* Top-Right Preview */}
          <motion.a
            href="#projects"
            style={{ y: rightCardY }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_TACTILE}
            className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-3 shadow-editorial backdrop-blur-xl md:col-span-7"
          >
            <div className="h-[190px] sm:h-[220px]">
              <ProjectPreview variant={projects[1].previewVariant} />
            </div>
          </motion.a>

          {/* Bottom-Left Preview */}
          <motion.a
            href="#projects"
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_TACTILE}
            className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-3 shadow-editorial backdrop-blur-xl md:col-span-7"
          >
            <div className="h-[190px] sm:h-[210px]">
              <ProjectPreview variant={projects[2].previewVariant} />
            </div>
          </motion.a>

          {/* Bottom-Right Preview */}
          <motion.a
            href="#projects"
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_TACTILE}
            className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-3 shadow-editorial backdrop-blur-xl md:col-span-5"
          >
            <div className="h-[190px] sm:h-[210px]">
              <ProjectPreview variant={projects[3].previewVariant} />
            </div>
          </motion.a>
        </div>

        {/* Floating Centered Pill matching "Seen Recent Works" in reference */}
        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_TACTILE}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/95 px-5 py-2.5 text-xs font-semibold tracking-tight text-ink shadow-[0_14px_40px_rgba(17,20,17,0.18)] backdrop-blur-md"
        >
          <span>Seen Recent Works</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#65a30d]" />
        </motion.a>
      </motion.div>
    </section>
  )
}
