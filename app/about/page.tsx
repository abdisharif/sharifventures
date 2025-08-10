import type { Metadata } from "next"
import { teamMembers } from "@/lib/data"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About | sharifventures",
  description: "Our story, mission, and the team behind our diverse portfolio",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="flex flex-col items-center text-center gap-8 max-w-2xl">
        <div>
          <p className="text-sm text-brand-blue-gray mb-1">Entrepreneur and Technical Program Manager</p>
          <h1 className="text-2xl font-normal text-brand-primary">Abdirahim Sharif</h1>
        </div>

        <div className="flex gap-4">
          <Link 
            href="https://www.linkedin.com/in/abdisharif/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-brand-blue-gray hover:text-brand-primary transition-colors" 
          >
            LinkedIn
          </Link>
          <Link 
            href="https://abdirahim.co/" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-blue-gray hover:text-brand-primary transition-colors" 
          >
            Portfolio
          </Link>
        </div>

        <div className="space-y-4 text-[15px] leading-relaxed text-brand-blue-gray max-w-xl">
          <p>
            Building elegant, user-focused web applications with modern technologies. 
            Passionate about creating meaningful digital experiences.
          </p>
          <p>
            sharifventures was founded on a simple belief: technology should serve humanity's highest 
            aspirations while maintaining unwavering ethical standards. We back founders who prove their 
            work matters through measurable impact and principled execution.
          </p>
          <p>
            Our approach combines rigorous technical evaluation with a commitment to supporting ventures 
            that prioritize both innovation and ethics. Every partnership is built on the foundation of 
            people, proof, and principles.
          </p>
        </div>
      </div>
    </div>
  )
}

