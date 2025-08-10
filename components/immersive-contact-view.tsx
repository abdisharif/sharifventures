"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Clock, MessageCircle, Users, Lightbulb } from "lucide-react"
import { trackFormSubmission } from "@/lib/analytics"

export default function ImmersiveContactView() {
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
            Get in Touch
          </div>

          <h1 className="mb-8 text-brand-primary leading-tight font-normal">
            Let's build something meaningful together
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            Whether you're a student with an idea, a university looking to partner, or an investor interested in our approach, we'd love to hear from you.
          </p>
        </div>

        {/* Subtle background animation */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        >
          <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-brand-success rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Contact Reasons Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
              How Can We Help?
            </div>
            
            <h2 className="text-brand-primary mb-12 font-normal text-xl">
              Choose Your Path
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Students */}
            <div className="text-center p-8 bg-brand-background/30 rounded-lg border border-gray-100 hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-brand-primary mx-auto mb-6" />
              <h3 className="font-medium text-brand-primary mb-4 text-lg">Students & Builders</h3>
              <p className="text-brand-blue-gray leading-relaxed mb-6">
                Ready to turn your idea into reality? Interested in our Core Project or Pipeline Track programs?
              </p>
              <div className="space-y-2 text-sm text-brand-blue-gray">
                <p>• Application questions</p>
                <p>• Program details</p>
                <p>• Timeline and requirements</p>
              </div>
            </div>

            {/* Universities */}
            <div className="text-center p-8 bg-brand-success/10 rounded-lg border border-brand-success/20 hover:shadow-lg transition-shadow">
              <Lightbulb className="w-12 h-12 text-brand-success mx-auto mb-6" />
              <h3 className="font-medium text-brand-primary mb-4 text-lg">Universities & Institutions</h3>
              <p className="text-brand-blue-gray leading-relaxed mb-6">
                Interested in partnering to provide your students with real startup experience?
              </p>
              <div className="space-y-2 text-sm text-brand-blue-gray">
                <p>• Partnership opportunities</p>
                <p>• Curriculum integration</p>
                <p>• Student placement programs</p>
              </div>
            </div>

            {/* General */}
            <div className="text-center p-8 bg-brand-gold/10 rounded-lg border border-brand-gold/20 hover:shadow-lg transition-shadow">
              <MessageCircle className="w-12 h-12 text-brand-gold mx-auto mb-6" />
              <h3 className="font-medium text-brand-primary mb-4 text-lg">General Inquiries</h3>
              <p className="text-brand-blue-gray leading-relaxed mb-6">
                Have questions about our approach, want to learn more, or explore collaboration?
              </p>
              <div className="space-y-2 text-sm text-brand-blue-gray">
                <p>• Media inquiries</p>
                <p>• Speaking engagements</p>
                <p>• General questions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-4 py-2 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-brand-success rounded-full"></div>
              Send Us a Message
            </div>
            
            <h2 className="text-brand-primary mb-8 font-normal text-xl">
              We'd Love to Hear From You
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-medium text-brand-primary mb-6 text-lg">Get in Touch</h3>
                <p className="text-brand-blue-gray leading-relaxed mb-8">
                  We typically respond within 24 hours. For urgent inquiries, please mention it in your message.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-primary mb-1">Email</h4>
                    <p className="text-brand-blue-gray">hello@sharifventures.co</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-success/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-brand-success" />
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-primary mb-1">Location</h4>
                    <p className="text-brand-blue-gray">San Francisco, CA</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-primary mb-1">Response Time</h4>
                    <p className="text-brand-blue-gray">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 border border-gray-100 shadow-sm">
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault()
                trackFormSubmission('contact')
                alert('Message sent! We\'ll get back to you within 24 hours.')
              }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-brand-primary">
                      Name *
                    </Label>
                    <Input 
                      id="name" 
                      placeholder="Your full name" 
                      className="h-11 border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-brand-primary">
                      Email *
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your.email@domain.com" 
                      className="h-11 border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-medium text-brand-primary">
                    Subject *
                  </Label>
                  <Input 
                    id="subject" 
                    placeholder="What's this about?" 
                    className="h-11 border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-sm font-medium text-brand-primary">
                    Category
                  </Label>
                  <select 
                    id="category"
                    className="w-full h-11 px-3 border border-gray-200 rounded-md focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm"
                  >
                    <option value="">Select a category</option>
                    <option value="student">Student Application</option>
                    <option value="university">University Partnership</option>
                    <option value="investor">Investor Inquiry</option>
                    <option value="media">Media/Press</option>
                    <option value="general">General Question</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium text-brand-primary">
                    Message *
                  </Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us more about what you're looking for..." 
                    rows={5} 
                    className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg"
                  className="w-full bg-brand-primary text-white hover:bg-brand-primary/90 h-12 font-medium"
                >
                  Send Message
                </Button>

                <p className="text-xs text-brand-blue-gray text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section - Full Screen */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
            Quick Access
          </div>
          
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Looking for Something Specific?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Button 
              asChild 
              size="lg" 
              className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-4 h-auto font-medium"
            >
              <a href="/join">
                <Users className="mr-3 h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">Join Our Team</div>
                  <div className="text-xs opacity-90">Apply for internship programs</div>
                </div>
              </a>
            </Button>
            
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-4 h-auto font-medium"
            >
              <a href="/labs">
                <Lightbulb className="mr-3 h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">View Our Labs</div>
                  <div className="text-xs opacity-70">See our current projects</div>
                </div>
              </a>
            </Button>
          </div>

          <div className="mt-12 p-6 bg-brand-background/30 rounded-lg max-w-2xl mx-auto">
            <h3 className="font-medium text-brand-primary mb-3">Prefer Direct Contact?</h3>
            <p className="text-brand-blue-gray text-sm leading-relaxed">
              For immediate questions or time-sensitive inquiries, feel free to reach out directly at 
              <span className="font-medium text-brand-primary"> hello@sharifventures.co</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
