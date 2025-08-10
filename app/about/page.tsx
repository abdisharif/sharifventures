import type { Metadata } from "next"
import ImmersiveAboutView from "@/components/immersive-about-view"

export const metadata: Metadata = {
  title: "About | sharifventures",
  description: "Our story, mission, and the team behind sharifventures. Learn about our journey from accountability to impact and our commitment to ethical innovation.",
  openGraph: {
    title: "About | sharifventures",
    description: "Our story, mission, and the team behind sharifventures. Learn about our journey from accountability to impact and our commitment to ethical innovation.",
  },
}

export default function AboutPage() {
  return <ImmersiveAboutView />
}

