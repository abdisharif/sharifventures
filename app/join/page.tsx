import type { Metadata } from "next"
import JoinUsView from "@/components/join-us-view"

export const metadata: Metadata = {
  title: "Join Us | sharifventures",
  description: "The first platform turning interns into high-equity founders. Choose between Core Project Track or Pipeline Track and start your journey from intern to founder.",
  openGraph: {
    title: "Join Us | sharifventures",
    description: "The first platform turning interns into high-equity founders. Choose between Core Project Track or Pipeline Track and start your journey from intern to founder.",
  },
}

export default function JoinPage() {
  return <JoinUsView />
}
