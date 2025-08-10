import ImmersiveJourneyView from "@/components/immersive-journey-view"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Journey Log | sharifventures",
  description: "Follow our entrepreneurial journey, key milestones, and the story behind building sharifventures from inception to impact.",
  openGraph: {
    title: "Journey Log | sharifventures",
    description: "Follow our entrepreneurial journey, key milestones, and the story behind building sharifventures from inception to impact.",
  },
}

export default function JourneyPage() {
  return <ImmersiveJourneyView />
}
