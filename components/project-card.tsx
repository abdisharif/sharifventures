import Link from "next/link"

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

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={project.url || `/projects/${project.slug}`}
      target={project.url ? "_blank" : "_self"}
      className="group block rounded-3xl border border-zinc-800/5 bg-zinc-50/50 dark:border-zinc-700/40 dark:bg-zinc-800/50 px-10 py-12 transition-all duration-200 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5 dark:hover:bg-zinc-800 dark:hover:shadow-zinc-900/20"
    >
      <h2 className="mb-4 text-xl font-normal text-zinc-800 dark:text-zinc-100 transition-colors group-hover:text-black dark:group-hover:text-white">{project.title}</h2>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 transition-colors group-hover:text-zinc-800 dark:group-hover:text-zinc-300">{project.description}</p>
      {project.technologies && (
        <div className="flex flex-wrap gap-2 mt-2">
          {project.technologies.map((tech, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-600">
              {tech}
            </span>
          ))}
        </div>
      )}
      {project.url && (
        <div className="mt-4 text-sm text-slate-500">
          <span>{project.url.replace("https://", "")}</span>
        </div>
      )}
    </Link>
  )
}

