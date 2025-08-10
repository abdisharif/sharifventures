import ProjectCard from "@/components/project-card"

interface Project {
  id: string
  title: string
  slug: string
  description: string
  category: string
  image: string
  date: string
  technologies?: string[]
  url?: string
  longDescription?: string
}

interface ProjectGridProps {
  projects: Project[]
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

