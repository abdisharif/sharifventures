"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink, MapPin, Mail, Calendar } from "lucide-react"

export default function ImmersiveAboutView() {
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
      <section className="min-h-screen relative flex items-center justify-center bg-gradient-to-b from-brand-background via-white to-brand-background/50 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
            About sharifventures
          </div>

          <h1 className="mb-8 text-brand-primary leading-tight font-normal">
            Building the future, one founder at a time
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            We believe technology should serve humanity's highest aspirations while maintaining unwavering ethical standards.
          </p>
        </div>

        {/* Subtle background animation */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        >
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Mission Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
            Our Mission
          </div>
          
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            From Idea to Impact
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-brand-primary">P</div>
              </div>
              <h3 className="font-medium text-brand-primary mb-4 text-lg">People</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                We back founders who execute with integrity and demonstrate unwavering commitment to their vision.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-brand-success">P</div>
              </div>
              <h3 className="font-medium text-brand-primary mb-4 text-lg">Proof</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                Every partnership is built on measurable validation and evidence-based decision making.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-brand-gold">P</div>
              </div>
              <h3 className="font-medium text-brand-primary mb-4 text-lg">Principles</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                We never compromise on ethics, ensuring every venture serves humanity's highest aspirations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-success rounded-full"></div>
            Our Story
          </div>
          
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            From Accountability to Impact
          </h2>

          <div className="max-w-3xl mx-auto space-y-8 text-lg text-brand-blue-gray leading-relaxed">
            <p>
              sharifventures was born from a personal struggle many builders know well: the gap between having great ideas and actually shipping them. After years of starting projects but never finishing them, we realized the need for external accountability and a framework that forces follow-through.
            </p>
            
            <p>
              But this wasn't just about personal accountability. We recognized that countless talented builders, especially in universities, face the same challenge. They have brilliant ideas but lack the structure, guidance, and support system to turn those ideas into reality.
            </p>
            
            <p>
              That's how sharifventures evolved from a personal accountability mechanism into a platform that helps others break the same cycle. Our approach combines rigorous technical evaluation with unwavering commitment to supporting ventures that prioritize both innovation and ethics.
            </p>
            
            <p>
              Today, we're building the first platform that turns interns into high-equity founders while ensuring every participant gets a career-changing experience, regardless of outcome.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
              Leadership
            </div>
            
            <h2 className="text-brand-primary mb-12 font-normal text-xl">
              Meet the Founder
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="mb-6">
                <h3 className="text-2xl font-normal text-brand-primary mb-2">Abdirahim Sharif</h3>
                <p className="text-brand-blue-gray mb-4">Entrepreneur and Technical Program Manager</p>
                
                <div className="flex gap-4 mb-8">
                  <Button asChild variant="outline" size="sm">
                    <Link 
                      href="https://www.linkedin.com/in/abdisharif/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      LinkedIn
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link 
                      href="https://abdirahim.co/" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Portfolio
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="space-y-4 text-brand-blue-gray leading-relaxed">
                <p>
                  Building elegant, user-focused web applications with modern technologies. 
                  Passionate about creating meaningful digital experiences that solve real problems.
                </p>
                <p>
                  After years of starting projects but never shipping them, Abdirahim created sharifventures 
                  as an accountability mechanism that evolved into a platform helping other builders overcome 
                  the same challenges.
                </p>
                <p>
                  Committed to proving that principled building and commercial success are not mutually exclusive, 
                  every partnership is built on the foundation of people, proof, and principles.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="bg-gradient-to-br from-brand-primary/10 to-brand-gold/10 rounded-lg p-8 text-center">
                <div className="w-32 h-32 bg-brand-primary/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="text-4xl font-bold text-brand-primary">AS</div>
                </div>
                
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-center gap-2 text-brand-blue-gray">
                    <MapPin className="w-4 h-4" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-brand-blue-gray">
                    <Calendar className="w-4 h-4" />
                    <span>Founded 2024</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-brand-blue-gray">
                    <Mail className="w-4 h-4" />
                    <span>hello@sharifventures.co</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6 text-brand-primary font-normal text-xl">
            Ready to build something meaningful?
          </h2>
          <p className="text-lg text-brand-blue-gray mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you're a university student with an idea or an experienced builder looking for your next venture, 
            we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
            >
              <Link href="/join">
                Join Our Team
              </Link>
            </Button>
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
