"use client"

import { journeyMilestones } from "@/lib/data"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function ImmersiveJourneyView() {
  // Filter to completed milestones and sort by date
  const completedMilestones = journeyMilestones
    .filter(milestone => milestone.status === "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  
  // Featured milestones (first 4 for immersive display)
  const featuredMilestones = completedMilestones.slice(0, 4)
  
  // Additional milestones for timeline display
  const additionalMilestones = completedMilestones.slice(4)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-background via-white to-brand-background/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-in-progress/10 text-brand-in-progress px-4 py-2 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-in-progress rounded-full"></div>
            {completedMilestones.length} Milestones
          </div>
          <h1 className="mb-6 text-brand-primary leading-tight font-normal">
            Our Journey
          </h1>
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            Follow the story of sharifventures from inception to impact. Every milestone, pivot, and achievement that shaped our mission to build ethical technology.
          </p>
        </div>
      </section>

      {/* Featured Milestones - Full Screen Each */}
      {featuredMilestones.map((milestone, index) => (
        <section 
          key={milestone.id} 
          className={`min-h-screen flex items-center justify-center ${
            index % 2 === 0 ? 'bg-white' : 'bg-brand-background/30'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src={milestone.image}
                    alt={milestone.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-gold/10 text-brand-gold">
                    {milestone.category}
                  </span>
                  <span className="text-sm text-brand-blue-gray">
                    {formatDate(milestone.date)}
                  </span>
                </div>
                
                <h2 className="text-2xl font-normal text-brand-primary mb-4">
                  {milestone.title}
                </h2>
                
                <p className="text-lg text-brand-blue-gray leading-relaxed mb-6">
                  {milestone.description}
                </p>

                {/* Long Description */}
                {milestone.longDescription && (
                  <p className="text-brand-blue-gray leading-relaxed mb-8">
                    {milestone.longDescription}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {milestone.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 text-sm bg-gray-100 text-brand-blue-gray rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                {milestone.metrics && (
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(milestone.metrics).slice(0, 2).map(([key, value]) => (
                      <div key={key} className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-medium text-brand-primary">{value}</div>
                        <div className="text-sm text-brand-blue-gray capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Additional Milestones - Timeline Section */}
      {additionalMilestones.length > 0 && (
        <section className="py-20 bg-brand-background/30">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-brand-primary mb-6 font-normal text-xl">Earlier Milestones</h2>
              <p className="text-lg text-brand-blue-gray max-w-3xl mx-auto leading-relaxed">
                The foundational moments that led to where we are today.
              </p>
            </div>
            
            <div className="space-y-8">
              {additionalMilestones.map((milestone, index) => (
                <div key={milestone.id} className="flex gap-6 group">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-12 flex flex-col items-center">
                    <div className="w-3 h-3 bg-brand-gold rounded-full"></div>
                    {index < additionalMilestones.length - 1 && (
                      <div className="w-px h-16 bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-white rounded-lg p-6 border border-gray-100 group-hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-brand-gold/10 text-brand-gold">
                        {milestone.category}
                      </span>
                      <span className="text-sm text-brand-blue-gray">
                        {formatDate(milestone.date)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-medium text-brand-primary mb-2">
                      {milestone.title}
                    </h3>
                    
                    <p className="text-brand-blue-gray leading-relaxed mb-4">
                      {milestone.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {milestone.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="px-2 py-1 text-xs bg-gray-100 text-brand-blue-gray rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="min-h-screen flex items-center justify-center bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-6 text-brand-primary font-normal text-xl">
            Ready to be part of our story?
          </h2>
          <p className="text-lg mb-8 text-brand-blue-gray max-w-2xl mx-auto leading-relaxed">
            Join the next chapter of sharifventures. Whether through our Labs or Pipeline program, help us build technology that serves humanity's highest aspirations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
            >
              <Link href="/pipeline">
                Join the Pipeline
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3 font-medium"
            >
              <Link href="/labs">
                Explore Labs
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
