"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { ExternalLink, Github, CheckCircle2, Clock, User } from "lucide-react"
import type { Project } from "@/lib/data"
import { ProjectPreview } from "./project-preview"

interface ProjectModalProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  if (!project) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] border border-black/10 bg-white/95 p-6 sm:p-8 text-ink shadow-editorial backdrop-blur-2xl">
        <DialogHeader>
          <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-black/[0.08] bg-[#f7fee7] px-3 py-1 text-[11px] font-medium text-[#3f6212]">
            {project.category}
          </div>
          <DialogTitle className="text-2xl font-semibold tracking-tight text-ink">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-neutral-500">
            {project.shortDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-3 flex flex-col gap-6">
          {/* Preview Frame */}
          <div className="h-[200px] overflow-hidden rounded-2xl border border-black/[0.06] bg-neutral-50 p-2.5">
            <ProjectPreview variant={project.previewVariant} />
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-xs font-medium text-neutral-600">
            <div className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5">
              <User className="h-3.5 w-3.5 text-[#65a30d]" />
              <span>{project.role}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#65a30d]" />
              <span>{project.duration}</span>
            </div>
          </div>

          {/* Full description */}
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Overview
            </h4>
            <p className="text-sm leading-relaxed text-neutral-700">
              {project.fullDescription}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Key Highlights
            </h4>
            <ul className="flex flex-col gap-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-neutral-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65a30d]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-black/[0.07] bg-neutral-50 px-3 py-1 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.02]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
