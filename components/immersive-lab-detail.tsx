"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Calendar, Users, TrendingUp, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { type LabProject } from "@/lib/data"

interface ImmersiveLabDetailProps {
  project: LabProject
}

export default function ImmersiveLabDetail({ project }: ImmersiveLabDetailProps) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 1000

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Screen */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={95}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <Button 
            asChild 
            variant="ghost" 
            size="sm" 
            className="absolute top-0 left-0 text-white hover:bg-white/20 mb-8"
          >
            <Link href="/labs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Labs
            </Link>
          </Button>

          <div className="flex items-center justify-center gap-3 mb-8 mt-16">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-brand-gold/20 text-brand-gold border border-brand-gold/30">
              {project.category}
            </span>
            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border ${
              project.status === 'completed' 
                ? 'bg-brand-success/20 text-brand-success border-brand-success/30' 
                : 'bg-brand-in-progress/20 text-brand-in-progress border-brand-in-progress/30'
            }`}>
              {project.status === 'completed' ? 'Completed' : 'In Progress'}
            </span>
          </div>

          <h1 className="mb-6 text-white leading-tight font-normal">
            {project.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            {project.description}
          </p>

          {project.url && (
            <Button 
              asChild 
              size="lg" 
              className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-3 font-medium"
            >
              <Link href={project.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Project
              </Link>
            </Button>
          )}
        </div>
      </section>

      {/* Overview Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
            About the Project
          </div>
          
          <h2 className="text-brand-primary mb-8 font-normal text-xl">
            Deep Dive
          </h2>
          
          <p className="text-lg text-brand-blue-gray leading-relaxed max-w-3xl mx-auto">
            {project.longDescription || project.description}
          </p>
        </div>
      </section>

      {/* Progress & Metrics Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-4 py-2 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-brand-success rounded-full"></div>
              Progress & Impact
            </div>
            
            <h2 className="text-brand-primary mb-8 font-normal text-xl">
              Current Status
            </h2>
          </div>

          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium text-brand-primary">Overall Progress</span>
              <span className="text-3xl font-bold text-brand-primary">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-4" />
          </div>

          {/* Metrics Grid */}
          {project.metrics && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {project.metrics.users && (
                <div className="text-center p-8 bg-white rounded-lg border border-gray-100">
                  <Users className="w-12 h-12 text-brand-primary mx-auto mb-4" />
                  <div className="text-2xl font-bold text-brand-primary mb-2">
                    {typeof project.metrics.users === 'number' 
                      ? project.metrics.users.toLocaleString() 
                      : project.metrics.users}
                  </div>
                  <div className="text-brand-blue-gray">Active Users</div>
                </div>
              )}
              
              {project.metrics.revenue && (
                <div className="text-center p-8 bg-white rounded-lg border border-gray-100">
                  <TrendingUp className="w-12 h-12 text-brand-success mx-auto mb-4" />
                  <div className="text-2xl font-bold text-brand-primary mb-2">
                    {project.metrics.revenue}
                  </div>
                  <div className="text-brand-blue-gray">Revenue</div>
                </div>
              )}
              
              {project.metrics.growth && (
                <div className="text-center p-8 bg-white rounded-lg border border-gray-100">
                  <Target className="w-12 h-12 text-brand-gold mx-auto mb-4" />
                  <div className="text-2xl font-bold text-brand-primary mb-2">
                    {project.metrics.growth}
                  </div>
                  <div className="text-brand-blue-gray">Growth Rate</div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Timeline Section - Full Screen */}
      {project.timeline && (
        <section className="min-h-screen flex items-center justify-center bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-8">
                <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                Development Journey
              </div>
              
              <h2 className="text-brand-primary mb-8 font-normal text-xl">
                Key Milestones
              </h2>
              
              <div className="flex items-center justify-center gap-3 text-brand-blue-gray mb-12">
                <Calendar className="w-4 h-4" />
                <span>Started: {new Date(project.timeline.started).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="max-w-2xl mx-auto">
              {project.timeline.milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-brand-gold rounded-full"></div>
                    {index < project.timeline!.milestones.length - 1 && (
                      <div className="w-px h-16 bg-gray-200 mt-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-brand-primary">{milestone.title}</h3>
                      <span className="text-sm text-brand-blue-gray">
                        {new Date(milestone.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-brand-blue-gray leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical Details Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
            Technical Stack
          </div>
          
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Built With
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="font-medium text-brand-primary mb-6 text-lg">Technologies</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {project.technologies.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-4 py-2 bg-white text-brand-primary rounded-full text-sm font-medium border border-gray-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-brand-primary mb-6 text-lg">Focus Areas</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.team && (
            <div className="max-w-2xl mx-auto">
              <h3 className="font-medium text-brand-primary mb-8 text-lg">Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-primary mb-2">{project.team.size}</div>
                  <div className="text-brand-blue-gray">Team Members</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-primary mb-2">{project.team.leads.length}</div>
                  <div className="text-brand-blue-gray">Team Leads</div>
                </div>
              </div>
              {project.team.leads.length > 0 && (
                <div className="mt-8">
                  <div className="text-sm font-medium text-brand-blue-gray mb-4">Leadership</div>
                  <div className="space-y-2">
                    {project.team.leads.map((lead, index) => (
                      <div key={index} className="text-brand-primary">{lead}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-6 text-brand-primary font-normal text-xl">
            Interested in learning more?
          </h2>
          <p className="text-lg text-brand-blue-gray mb-12 max-w-2xl mx-auto leading-relaxed">
            Get in touch to discuss this project, explore collaboration opportunities, or learn about our approach to ethical innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {project.url && (
              <Button 
                asChild 
                size="lg" 
                className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-3 font-medium"
              >
                <Link href={project.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Visit Project
                </Link>
              </Button>
            )}
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3 font-medium"
            >
              <Link href="/contact">
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
