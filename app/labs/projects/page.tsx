import { allProjects } from "@/lib/data"
import ProjectGrid from "@/components/project-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects | sharifventures",
  description: "Explore our diverse portfolio of innovative ventures across multiple domains",
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl py-8">
      <ProjectGrid projects={allProjects} />
    </div>
  )
}

