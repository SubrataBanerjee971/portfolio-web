"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import { personalInfo, techMarquee } from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  // Smooth parallax layers on scroll
  const auraY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 50])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28])
  const sideWidgetsY = useTransform(scrollYProgress, [0, 1], [0, -24])

  return (
    <section
      ref={heroRef}
      id="about"
      className="relative overflow-hidden bg-white pt-24 pb-8 md:pt-28"
    >
      {/* Signature vibrant lime mesh aura spanning full viewport width */}
      <motion.div
        style={{ y: auraY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[720px] w-full hero-lime-aura opacity-95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Top Laurel Accolade Pill matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="mb-5 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white/80 px-4 py-1.5 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#65a30d]" />
            <span>{personalInfo.accolade}</span>
          </div>
        </motion.div>

        {/* Big Two-Line Editorial Headline */}
        <motion.div
          style={{ y: headlineY }}
          className="relative z-10 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_PREMIUM }}
            className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-[68px] lg:leading-[1.02]"
          >
            Hi I&apos;m {personalInfo.firstName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE_PREMIUM }}
            className="-mt-1 sm:-mt-2"
          >
            <span className="font-roxaine italic text-5xl font-normal tracking-tight text-ink sm:text-7xl md:text-[88px] lg:text-[106px] lg:leading-[0.95]">
              {personalInfo.role}
            </span>
          </motion.div>
        </motion.div>

        {/* Hero 3-Column Visual Stage: Left status + Center Cutout Portrait + Right bio & CTA */}
        <div className="relative z-20 mt-2 grid items-end gap-6 md:-mt-20 lg:-mt-24 md:grid-cols-12 md:gap-4">
          {/* Left Column: Availability Pill & Trust / Stack Badge */}
          <motion.div
            style={{ y: sideWidgetsY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE_PREMIUM }}
            className="order-2 flex flex-col items-center gap-8 pb-6 md:order-1 md:col-span-4 md:items-start md:pb-14"
          >
            {/* Availability Pill with pulsing lime dot */}
            <motion.div
              whileHover={{ scale: 1.03, y: -2 }}
              transition={SPRING_TACTILE}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/90 px-4 py-2 text-xs font-medium text-ink shadow-glass backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#84cc16] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#84cc16]" />
              </span>
              <span>{personalInfo.availability}</span>
            </motion.div>

            {/* Social + Quick Stats Card */}
            <div className="flex flex-col items-center gap-3 md:items-start">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-ink text-[10px] font-bold text-[#b8ff3b]">
                    JS
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#ecfccb] text-[10px] font-bold text-[#3f6212]">
                    PY
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-neutral-100 text-[10px] font-bold text-ink">
                    DB
                  </span>
                </div>
                <p className="max-w-[205px] text-xs leading-snug text-neutral-700">
                  Engineering <strong className="font-semibold text-ink">full-stack</strong>{" "}
                  web &amp; mobile products with MERN, Next.js &amp; Python.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <motion.a
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/85 text-neutral-700 shadow-sm backdrop-blur-md transition-colors hover:border-ink hover:text-ink"
                >
                  <Github className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/85 text-neutral-700 shadow-sm backdrop-blur-md transition-colors hover:border-ink hover:text-ink"
                >
                  <Linkedin className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/85 text-neutral-700 shadow-sm backdrop-blur-md transition-colors hover:border-ink hover:text-ink"
                >
                  <Mail className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Transparent Cutout Portrait seamlessly blended over lime aura */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_PREMIUM }}
            className="order-1 flex justify-center md:order-2 md:col-span-4 md:-mt-12 lg:-mt-16"
          >
            <div className="group relative flex items-end justify-center">
              <div className="relative h-[420px] w-[315px] sm:h-[470px] sm:w-[352px] md:h-[510px] md:w-[382px]">
                <Image
                  src={personalInfo.portraitUrl}
                  alt="Subrata Banerjee portrait"
                  fill
                  priority
                  sizes="(max-width: 768px) 352px, 382px"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 0%, black 70%, transparent 98%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 0%, black 70%, transparent 98%)",
                  }}
                  className="object-contain object-bottom drop-shadow-[0_16px_32px_rgba(17,20,17,0.12)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Short editorial bio + Dark Pill CTA */}
          <motion.div
            style={{ y: sideWidgetsY }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE_PREMIUM }}
            className="order-3 flex flex-col items-center gap-5 pb-6 text-center md:col-span-4 md:items-start md:pb-14 md:text-left"
          >
            <p className="max-w-xs text-sm leading-relaxed text-neutral-700">
              {personalInfo.shortBio}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white shadow-[0_14px_30px_-8px_rgba(17,20,17,0.45)] transition-colors hover:bg-neutral-800"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span>Get in Touch</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/85 px-4 py-3 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:border-ink hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CV</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width bottom fade so lime aura melts seamlessly into marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-24 h-24 w-full bg-gradient-to-t from-white via-white/80 to-transparent"
      />

      {/* Smooth Infinite Tech Marquee Strip spanning edge-to-edge */}
      <div className="relative z-30 mt-0 w-full border-y border-black/[0.05] bg-white/90 py-5 backdrop-blur-sm">
        <div className="w-full overflow-hidden">
          <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 24,
              }}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {[...techMarquee, ...techMarquee].map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-neutral-400 transition-colors hover:text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a3e635]" />
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
