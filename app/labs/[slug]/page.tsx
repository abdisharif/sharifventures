import ImmersiveLabDetail from "@/components/immersive-lab-detail"
import { labProjects } from "@/lib/data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = labProjects.find((p) => p.slug === params.slug)

  if (!project) {
    return {
      title: "Lab Not Found | sharifventures",
    }
  }

  return {
    title: `${project.title} | sharifventures Labs`,
    description: project.description,
    openGraph: {
      title: `${project.title} | sharifventures Labs`,
      description: project.description,
      images: [project.image],
    },
  }
}

export default function LabDetailPage({ params }: { params: { slug: string } }) {
  const project = labProjects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return <ImmersiveLabDetail project={project} />
}
