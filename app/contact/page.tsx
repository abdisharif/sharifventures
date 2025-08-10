import type { Metadata } from "next"
import ImmersiveContactView from "@/components/immersive-contact-view"

export const metadata: Metadata = {
  title: "Contact | sharifventures",
  description: "Get in touch with sharifventures. Whether you're a student, university, or looking to collaborate, we'd love to hear from you.",
  openGraph: {
    title: "Contact | sharifventures",
    description: "Get in touch with sharifventures. Whether you're a student, university, or looking to collaborate, we'd love to hear from you.",
  },
}

export default function ContactPage() {
  return <ImmersiveContactView />
}

