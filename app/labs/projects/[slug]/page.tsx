import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { allProjects } from "@/lib/data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = allProjects.find((p) => p.slug === params.slug)

  if (!project) {
    return {
      title: "Project Not Found | sharifventures",
    }
  }

  return {
    title: `${project.title} | sharifventures`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = allProjects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-5xl py-4">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left column - Image */}
        <div className="overflow-hidden rounded-lg">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            width={600}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right column - Content */}
        <div className="flex flex-col">
          <div className="mb-2">
            <Button asChild variant="ghost" size="sm" className="group -ml-2 mb-1 h-7 px-2">
              <Link href="/projects">
                <ArrowLeft className="mr-1 h-3 w-3 transition-transform group-hover:-translate-x-1" />
                Back
              </Link>
            </Button>
          </div>

          <h1 className="mb-2 text-2xl font-normal">{project.title}</h1>

          <p className="mb-3 text-slate-600 leading-relaxed">{project.description}</p>

          <div className="mb-3">
            <h2 className="mb-1 text-sm font-medium">Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech) => (
                <span key={tech} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            {project.url && (
              <Button asChild variant="outline" size="sm">
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  Visit Project
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

