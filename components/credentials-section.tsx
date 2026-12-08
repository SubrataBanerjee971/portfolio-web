"use client"

import { motion } from "framer-motion"
import { Award, Briefcase, Code2, GraduationCap } from "lucide-react"
import {
  certifications,
  education,
  experience,
  skillsCatalog,
} from "@/lib/data"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

export function CredentialsSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      {/* Subtle lime glow behind credentials matching reference testimonial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[20%] h-[340px] w-[340px] rounded-full bg-[#b8ff3b]/20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Experience & Education Asymmetric Editorial Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mb-14 text-center"
        >
          <span className="font-roxaine italic text-sm text-neutral-500 md:text-base">
            / Background &amp; Journey
          </span>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Experience &amp; Education
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Experience Column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-widest text-neutral-400">
              <Briefcase className="h-3.5 w-3.5 text-[#65a30d]" />
              <span>Experience</span>
            </div>

            {experience.map((exp, idx) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -5, transition: SPRING_TACTILE }}
                className="rounded-[24px] border border-black/[0.07] bg-white/95 p-6 shadow-editorial backdrop-blur-xl transition-all hover:border-[#a3e635]/70 hover:shadow-editorial-hover"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#ecfccb] px-3 py-1 font-mono text-[11px] font-semibold text-[#3f6212]">
                    {exp.period}
                  </span>
                  <span className="text-xs font-medium text-neutral-400">
                    {exp.type} • {exp.location}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {exp.title}
                </h3>
                <p className="text-sm font-medium text-[#4d7c0f]">
                  {exp.company}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {exp.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.06] bg-neutral-50 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Column (Staggered slightly down on desktop like reference quotes) */}
          <div className="flex flex-col gap-5 md:pt-8">
            <div className="flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-widest text-neutral-400">
              <GraduationCap className="h-3.5 w-3.5 text-[#65a30d]" />
              <span>Education</span>
            </div>

            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + idx * 0.1,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -5, transition: SPRING_TACTILE }}
                className="rounded-[24px] border border-black/[0.07] bg-white/95 p-6 shadow-editorial backdrop-blur-xl transition-all hover:border-[#a3e635]/70 hover:shadow-editorial-hover"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-neutral-500">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-black/[0.07] bg-neutral-50 px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                    {edu.grade}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-ink">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[#4d7c0f]">
                  {edu.institution}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Skills & Licenses / Certifications */}
        <div id="credentials" className="mt-20 grid gap-8 md:grid-cols-12">
          {/* Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="rounded-[28px] border border-black/[0.07] bg-neutral-50/70 p-7 md:col-span-6"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
                <Code2 className="h-4 w-4 text-[#65a30d]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Technical Arsenal
                </h3>
                <p className="text-xs text-neutral-500">
                  Core languages, frameworks &amp; CS fundamentals
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {Object.entries(skillsCatalog).map(([group, items]) => (
                <div key={group}>
                  <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    {group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ scale: 1.06, y: -2 }}
                        transition={SPRING_TACTILE}
                        className="cursor-default rounded-full border border-black/[0.07] bg-white px-3 py-1 text-xs font-medium text-ink shadow-2xs transition-colors hover:border-[#84cc16]"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_PREMIUM }}
            className="rounded-[28px] border border-black/[0.07] bg-white p-7 shadow-editorial md:col-span-6"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ecfccb]">
                <Award className="h-4 w-4 text-[#3f6212]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Licenses &amp; Certifications
                </h3>
                <p className="text-xs text-neutral-500">
                  Verified industry credentials
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3.5">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  whileHover={{ x: 4, transition: SPRING_TACTILE }}
                  className="rounded-2xl border border-black/[0.06] bg-neutral-50/70 p-4 transition-colors hover:border-[#a3e635]/60 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-ink">
                      {cert.title}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] text-neutral-400">
                      {cert.date}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#4d7c0f]">
                    {cert.issuer}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-1 font-mono text-[10px] text-neutral-400">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-600 border border-black/[0.05]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
