"use client"

import { labProjects } from "@/lib/data"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function ImmersiveLabsView() {
  // Filter to active projects (completed and in-progress)
  const activeLabs = labProjects.filter(lab => lab.status === "completed" || lab.status === "in-progress")
  
  // Featured labs (first 3 for immersive display)
  const featuredLabs = activeLabs.slice(0, 3)
  
  // Additional labs for grid display
  const additionalLabs = activeLabs.slice(3)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-background via-white to-brand-background/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
                           <div className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-4 py-2 rounded-full text-sm font-medium mb-6">
                   <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                   {activeLabs.length} Active Labs
                 </div>
          <h1 className="mb-6 text-brand-primary leading-tight font-normal">
            Our Labs
          </h1>
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            Advanced research and development projects that push the boundaries of technology while maintaining our commitment to ethical innovation and measurable impact.
          </p>
        </div>
      </section>

      {/* Featured Labs - Full Screen Each */}
      {featuredLabs.map((lab, index) => (
        <section 
          key={lab.id} 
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
                    src={lab.image}
                    alt={lab.title}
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
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-success/10 text-brand-success">
                    {lab.category}
                  </span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    lab.status === 'completed' 
                      ? 'bg-brand-success/10 text-brand-success' 
                      : 'bg-brand-in-progress/10 text-brand-in-progress'
                  }`}>
                    {lab.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>
                
                <h2 className="text-2xl font-normal text-brand-primary mb-4">
                  {lab.title}
                </h2>
                
                <p className="text-lg text-brand-blue-gray leading-relaxed mb-8">
                  {lab.description}
                </p>

                {/* Key Technologies */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {lab.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 text-sm bg-gray-100 text-brand-blue-gray rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button 
                  asChild
                  className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-3 font-medium"
                >
                  <Link href={`/labs/${lab.slug}`}>
                    View Project
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Additional Labs - Grid Section */}
      {additionalLabs.length > 0 && (
        <section className="py-20 bg-brand-background/30">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-brand-primary mb-6 font-normal text-xl">More Labs</h2>
              <p className="text-lg text-brand-blue-gray max-w-3xl mx-auto leading-relaxed">
                Additional projects from our research and development portfolio.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {additionalLabs.map((lab) => (
                <div key={lab.id} className="bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={lab.image}
                      alt={lab.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-brand-success/10 text-brand-success">
                        {lab.category}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        lab.status === 'completed' 
                          ? 'bg-brand-success/10 text-brand-success' 
                          : 'bg-brand-in-progress/10 text-brand-in-progress'
                      }`}>
                        {lab.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-medium text-brand-primary mb-2">
                      {lab.title}
                    </h3>
                    
                    <p className="text-brand-blue-gray text-sm leading-relaxed mb-4 line-clamp-3">
                      {lab.description}
                    </p>

                    <Button 
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                    >
                      <Link href={`/labs/${lab.slug}`}>
                        View Project
                      </Link>
                    </Button>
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
            Want to build something exceptional?
          </h2>
          <p className="text-lg mb-8 text-brand-blue-gray max-w-2xl mx-auto leading-relaxed">
            Our Pipeline program turns university talent into high-equity founders through research-driven sprints and principled company formation.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
          >
            <Link href="/pipeline">
              Join the Pipeline
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
