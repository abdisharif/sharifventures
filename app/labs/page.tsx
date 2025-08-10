import ImmersiveLabsView from "@/components/immersive-labs-view"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Labs | sharifventures",
  description: "Advanced research and development projects that push the boundaries of technology while maintaining our commitment to ethical innovation and measurable impact.",
}

export default function LabsPage() {
  return <ImmersiveLabsView />
}
