import type { Metadata } from "next"
import PipelineView from "@/components/pipeline-view"

export const metadata: Metadata = {
  title: "Intern-to-Founder Pipeline | sharifventures",
  description: "A paid, research-driven program that takes university talent from intern to founder. Up to 95% equity retained by the founder.",
}

export default function PipelinePage() {
  return <PipelineView />
}
