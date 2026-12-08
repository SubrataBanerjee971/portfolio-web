"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Download, Menu, X } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { EASE_PREMIUM } from "./motion-primitives"

const navLinks = [
  { label: "Home", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Works", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          {/* Editorial signature brand matching reference */}
          <a
            href="#about"
            className="group flex items-center gap-2 text-ink transition-opacity hover:opacity-80"
          >
            <span className="font-roxaine italic text-2xl md:text-[26px] tracking-tight text-ink">
              {personalInfo.name}
            </span>
          </a>

          {/* Subtle center quick pills on desktop when scrolled */}
          <nav className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-white/75 px-2 py-1.5 backdrop-blur-md shadow-sm md:flex">
            {navLinks.slice(1, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1 text-xs font-medium text-neutral-600 transition-all hover:bg-[#b8ff3b]/40 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions: Resume + Menu trigger like reference */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.resumeUrl}
              download
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/85 px-4 py-2 text-xs font-medium text-ink shadow-sm backdrop-blur-md transition-all hover:border-black/25 hover:bg-white hover:-translate-y-0.5"
            >
              <span>Resume</span>
              <Download className="h-3.5 w-3.5" />
            </a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-ink shadow-sm backdrop-blur-md transition-colors hover:border-black/25 hover:bg-[#b8ff3b]/30"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Slide-down luxury navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-20 max-w-md px-4 sm:mr-10 sm:ml-auto"
            >
              <div className="overflow-hidden rounded-3xl border border-black/10 bg-white/95 p-6 shadow-editorial backdrop-blur-2xl">
                <div className="mb-4 flex items-center justify-between border-b border-black/[0.06] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                    Navigation
                  </span>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-ink"
                    aria-label="Close menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, idx) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, ease: EASE_PREMIUM }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-neutral-700 transition-all hover:bg-[#c8ff5a]/35 hover:text-ink"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-2 border-t border-black/[0.06] pt-4">
                  <a
                    href={personalInfo.resumeUrl}
                    download
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.01]"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
