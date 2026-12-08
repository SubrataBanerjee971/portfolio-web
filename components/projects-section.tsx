"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { projects, type Project } from "@/lib/data"
import { ProjectModal } from "./project-modal"
import { ProjectPreview } from "./project-preview"
import { EASE_PREMIUM, SPRING_TACTILE } from "./motion-primitives"

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  return (
    <section id="projects" className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Soft lime ambient glow on right side matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#b8ff3b]/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mb-14 text-center"
        >
          <span className="font-roxaine italic text-sm text-neutral-500 md:text-base">
            / Best Projects
          </span>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Selected Works
          </h2>
        </motion.div>

        {/* 2x2 Showcase Grid */}
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => handleProjectClick(project)}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: EASE_PREMIUM,
              }}
              whileHover={{ y: -6, transition: SPRING_TACTILE }}
              className="group flex flex-col text-left cursor-pointer focus:outline-none"
            >
              {/* Tactile Rounded Screenshot Frame */}
              <div className="relative w-full overflow-hidden rounded-[22px] border border-black/[0.07] bg-neutral-50/90 p-3 shadow-editorial transition-all duration-300 group-hover:border-[#a3e635]/70 group-hover:shadow-editorial-hover">
                <div className="h-[220px] w-full overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                  <ProjectPreview variant={project.previewVariant} />
                </div>

                {/* Hover View Details Chip */}
                <div className="pointer-events-none absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/95 text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              {/* Clean Footer Meta Row below card matching reference */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-[#4d7c0f]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-neutral-500">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[10px] font-medium text-neutral-600 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  )
}
