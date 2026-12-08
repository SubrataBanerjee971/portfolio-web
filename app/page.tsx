import { Navbar } from "@/components/navbar"
import { ScrollProgressBar } from "@/components/motion-primitives"
import { HeroSection } from "@/components/hero-section"
import { ShowcaseBento } from "@/components/showcase-bento"
import { StatementSection } from "@/components/statement-section"
import { ProcessSection } from "@/components/process-section"
import { ProjectsSection } from "@/components/projects-section"
import { CredentialsSection } from "@/components/credentials-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <ShowcaseBento />
        <StatementSection />
        <ProcessSection />
        <ProjectsSection />
        <CredentialsSection />
      </main>
      <Footer />
    </div>
  )
}
