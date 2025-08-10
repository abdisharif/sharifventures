"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { labProjects } from "@/lib/data"
import { ChevronDown } from "lucide-react"

export default function ImmersiveHome() {
  const [scrollY, setScrollY] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 1000
  const scrollProgress = Math.min(scrollY / windowHeight, 1)
  
  // Filter to active labs (completed and in-progress)
  const activeLabs = labProjects.filter(lab => lab.status === "completed" || lab.status === "in-progress")

  return (
    <div ref={containerRef} className="relative">
      {/* Main Narrative Flow */}
      <div className="min-h-screen flex flex-col">
        
        {/* Opening Statement - Full Height */}
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-brand-background via-white to-brand-background/50">
          <div 
            className="text-center max-w-6xl mx-auto px-4"
            style={{
              transform: `translateY(${scrollY * 0.3}px)`,
              opacity: Math.max(0.3, 1 - scrollProgress * 0.8)
            }}
          >
            <h1 className="mb-8 text-brand-primary leading-tight">
              We empower exceptional teams and projects that prove their work matters
            </h1>
            
            <div className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-4xl mx-auto leading-relaxed">
              <p className="mb-4">
                <span className="font-semibold text-brand-primary">Backing people</span> who demonstrate unwavering commitment to their vision
              </p>
              <p className="mb-4">
                <span className="font-semibold text-brand-primary">Validating proof</span> through measurable results and market demand  
              </p>
              <p>
                <span className="font-semibold text-brand-primary">Upholding principles</span> that prioritize ethics and sustainable impact
              </p>
            </div>

            <div className="animate-bounce">
              <ChevronDown className="w-6 h-6 text-brand-gold mx-auto" />
            </div>
          </div>

          {/* Dynamic Stats Overlay */}
          <div 
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-12 text-center"
            style={{
              opacity: Math.max(0.2, 1 - (scrollProgress - 0.6) * 2)
            }}
          >
            <div>
              <div className="text-3xl font-bold text-brand-primary">{activeLabs.length}</div>
              <div className="text-sm text-brand-blue-gray">Active Labs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-primary">100%</div>
              <div className="text-sm text-brand-blue-gray">Ethical Focus</div>
            </div>
          </div>
        </section>

        {/* Continuous Narrative - Integrated Sections */}
        <div className="relative">
          
          {/* Philosophy Integration */}
          <section className="min-h-screen flex items-center justify-center bg-white relative">
            <div 
              className="max-w-4xl mx-auto px-4 text-center"
              style={{
                transform: `translateY(${Math.max(0, (scrollY - windowHeight) * 0.05)}px)`,
                opacity: 1
              }}
            >
              <h2 className="text-brand-primary mb-12">
                We invest across all sectors of technology
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="p-6">
                  <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-primary mb-2">People</h3>
                  <p className="text-brand-blue-gray text-sm">Exceptional founders with proven execution</p>
                </div>
                
                <div className="p-6">
                  <div className="w-16 h-16 bg-brand-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-brand-success" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                      <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-primary mb-2">Proof</h3>
                  <p className="text-brand-blue-gray text-sm">Measurable results and validated demand</p>
                </div>
                
                <div className="p-6">
                  <div className="w-16 h-16 bg-brand-in-progress/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-brand-in-progress" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-primary mb-2">Principles</h3>
                  <p className="text-brand-blue-gray text-sm">Ethical practices and sustainable growth</p>
                </div>
              </div>
            </div>
          </section>

          {/* Labs Showcase - Integrated */}
          <section className="min-h-screen flex items-center justify-center bg-brand-background/30 relative">
            <div 
              className="max-w-6xl mx-auto px-4"
              style={{
                transform: `translateY(${Math.max(0, (scrollY - windowHeight) * 0.05)}px)`,
                opacity: 1
              }}
            >
              <div className="text-center mb-16">
                <h2 className="text-brand-primary mb-4">Our Active Labs</h2>
                <p className="text-lg text-brand-blue-gray max-w-2xl mx-auto">
                  Current projects that exemplify our investment philosophy
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {activeLabs.map((project, index) => (
                  <div
                    key={project.id}
                    className="bg-white rounded-lg p-8 hover-lift border border-gray-100"
                    style={{
                      transform: `translateY(${Math.max(0, (scrollY - windowHeight * 2) * (0.01 * (index + 1)))}px)`,
                      opacity: 1
                    }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold text-brand-primary">{project.title}</h3>
                      <span className="text-xs px-3 py-1 bg-brand-gold/10 text-brand-gold rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-brand-blue-gray mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        {project.technologies?.slice(0, 2).map((tech) => (
                          <span key={tech} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link 
                        href={project.url || `/labs/${project.slug}`}
                        target={project.url ? "_blank" : "_self"}
                        className="text-brand-gold hover:text-brand-gold/80 text-sm font-medium"
                      >
                        Explore →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg"
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                >
                  <Link href="/labs">View All Labs</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Pipeline Preview - New Flagship */}
          <section className="min-h-screen flex items-center justify-center bg-white relative">
            <div 
              className="max-w-4xl mx-auto px-4 text-center"
              style={{
                transform: `translateY(${Math.max(0, (scrollY - windowHeight * 1.5) * 0.05)}px)`,
                opacity: 1
              }}
            >
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
                <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                Flagship Program
              </div>
              <h2 className="text-brand-primary mb-6">
                From classroom to company
              </h2>
              <p className="text-lg text-brand-blue-gray leading-relaxed mb-8 max-w-2xl mx-auto">
                Our Intern-to-Founder Pipeline takes university talent from intern to founder. 
                Founders retain 90–95% equity while we provide research-driven mentorship and resources.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-gold mb-2">Paid</div>
                  <div className="text-brand-blue-gray text-sm">Internship sprints</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-success mb-2">90-95%</div>
                  <div className="text-brand-blue-gray text-sm">Founder equity</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-in-progress mb-2">2 weeks</div>
                  <div className="text-brand-blue-gray text-sm">Sprint cycles</div>
                </div>
              </div>
              <Button 
                asChild 
                size="lg" 
                className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3"
              >
                <Link href="/pipeline">Learn About Pipeline</Link>
              </Button>
            </div>
          </section>

          {/* Call to Action - Integrated */}
          <section className="min-h-screen flex items-center justify-center bg-white relative">
            <div 
              className="max-w-4xl mx-auto px-4 text-center"
              style={{
                transform: `translateY(${Math.max(0, (scrollY - windowHeight * 3) * 0.05)}px)`,
                opacity: 1
              }}
            >
              <h2 className="mb-8 text-brand-primary">
                Ready to prove your work matters?
              </h2>
              
              <p className="text-xl mb-12 text-brand-blue-gray max-w-2xl mx-auto leading-relaxed">
                Join our community of exceptional founders, proven innovators, and principled builders 
                who are shaping the future of technology.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3"
                >
                  <Link href="/labs">Explore Our Work</Link>
                </Button>
                
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg" 
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3"
                >
                  <Link href="/contact">Start a Conversation</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
