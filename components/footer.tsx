"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react"
import { personalInfo } from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

export function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  return (
    <footer id="contact" className="relative overflow-hidden bg-white pt-10 pb-14">
      <div className="mx-auto max-w-5xl px-6">
        {/* Premium Lime-Accented Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE_PREMIUM }}
          className="relative overflow-hidden rounded-[32px] border border-black/[0.08] bg-gradient-to-br from-[#f7fee7] via-white to-[#ecfccb]/70 p-8 shadow-editorial md:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#b8ff3b]/50 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="font-roxaine italic text-lg text-neutral-600">
                / Let&apos;s Collaborate
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
                Ready to build your{" "}
                <span className="font-roxaine italic font-normal">
                  next product?
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Open to full-time Software Developer roles, MERN Stack / Next.js
                projects, and impactful engineering collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-neutral-800"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3.5 text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#65a30d]" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-neutral-500" />
                    <span>Copy Email</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-roxaine italic text-xl text-ink">
              {personalInfo.name}
            </span>
            <span className="text-xs text-neutral-400">
              • {personalInfo.location}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-neutral-600 transition-colors hover:border-ink hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-neutral-600 transition-colors hover:border-ink hover:text-ink"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
