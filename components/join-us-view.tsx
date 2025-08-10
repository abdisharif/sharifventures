"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { X, Code, Lightbulb, Users, Award, Target, Briefcase } from "lucide-react"
import Link from "next/link"
import { trackEvent, trackFormSubmission, ANALYTICS_EVENTS } from "@/lib/analytics"

export default function JoinUsView() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  const closeModal = () => setOpenModal(null)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-background via-white to-brand-background/50 px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
            Join Our Team
          </div>
          <h1 className="mb-6 text-brand-primary leading-tight font-normal">
            The first platform turning interns into high-equity founders
          </h1>
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            While giving every participant a career-changing experience.
          </p>
        </div>
      </section>

      {/* Two Tracks Overview */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
              Two Tracks. One Mission.
            </div>
            <h2 className="text-brand-primary mb-6 font-normal text-xl">
              Choose Your Path
            </h2>
            <p className="text-lg text-brand-blue-gray max-w-3xl mx-auto leading-relaxed">
              SharifVentures internships are designed to give university students and early-career technologists real startup experience while building a clear path to becoming a founder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Track 1 - Core Projects */}
            <div className="bg-brand-background/30 rounded-lg p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-8 h-8 text-brand-primary" />
                <h3 className="text-lg font-medium text-brand-primary">Track 1 – Core Project Internship</h3>
              </div>
              <p className="text-brand-blue-gray mb-6 leading-relaxed">
                Work directly on active SharifVentures projects like Refines.ai — contributing code, design, content, growth strategies, and more.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-success rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Hands-on work on real, high-impact startups</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-success rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Portfolio-worthy deliverables tied to measurable results</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-success rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Credits and completion certificate for your resume</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-success rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">1:1 mentor sessions from founders and industry experts</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-success rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Recommendation letters for future opportunities</span>
                </div>
              </div>
              <Dialog open={openModal === 'core'} onOpenChange={(open) => setOpenModal(open ? 'core' : null)}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-medium">
                    Apply for Core Track
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Apply for Core Project Track</DialogTitle>
                  </DialogHeader>
                  <CoreTrackForm onClose={closeModal} />
                </DialogContent>
              </Dialog>
            </div>

            {/* Track 2 - Pipeline */}
            <div className="bg-brand-gold/10 rounded-lg p-8 border border-brand-gold/20">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-8 h-8 text-brand-gold" />
                <h3 className="text-lg font-medium text-brand-primary">Track 2 – Pipeline Project Internship</h3>
              </div>
              <p className="text-brand-blue-gray mb-6 leading-relaxed">
                Pitch your own idea or select from our venture backlog. Over 12 weeks, we'll help you go from concept to launch.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-white text-xs font-medium">1</div>
                  <div>
                    <div className="font-medium text-brand-primary text-sm">Weeks 1–2</div>
                    <div className="text-sm text-brand-blue-gray">Ideation & market validation</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-white text-xs font-medium">2</div>
                  <div>
                    <div className="font-medium text-brand-primary text-sm">Weeks 3–6</div>
                    <div className="text-sm text-brand-blue-gray">MVP build with product, tech, and marketing mentorship</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-white text-xs font-medium">3</div>
                  <div>
                    <div className="font-medium text-brand-primary text-sm">Weeks 7–10</div>
                    <div className="text-sm text-brand-blue-gray">User testing, traction building, and iteration</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-white text-xs font-medium">4</div>
                  <div>
                    <div className="font-medium text-brand-primary text-sm">Weeks 11–12</div>
                    <div className="text-sm text-brand-blue-gray">Final pitch for the Founder Track decision</div>
                  </div>
                </div>
              </div>
              <Dialog open={openModal === 'pipeline'} onOpenChange={(open) => setOpenModal(open ? 'pipeline' : null)}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white font-medium">
                    Apply for Pipeline Track
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Apply for Pipeline Track</DialogTitle>
                  </DialogHeader>
                  <PipelineTrackForm onClose={closeModal} />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Equity Model Section */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-success rounded-full"></div>
            Equity Model (Founder Track)
          </div>
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Fair and Transparent
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* If Selected */}
            <div className="bg-white rounded-lg p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-brand-success" />
                <h3 className="text-lg font-medium text-brand-primary">If Selected to Continue</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-brand-blue-gray">Your Ownership:</span>
                  <span className="text-2xl font-bold text-brand-success">90–95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-brand-blue-gray">SharifVentures:</span>
                  <span className="text-2xl font-bold text-brand-primary">5–10%</span>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-brand-blue-gray leading-relaxed">
                    As a long-term partner, providing funding, network access, and advisory.
                  </p>
                </div>
              </div>
            </div>

            {/* If Not Selected */}
            <div className="bg-white rounded-lg p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-brand-gold" />
                <h3 className="text-lg font-medium text-brand-primary">If Not Selected</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">You retain 100% ownership of your project</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Keep all IP, assets, and code you've built</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Get completion credits and mentorship notes</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Future founder access to SharifVentures programs</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full mt-2"></div>
                  <span className="text-sm text-brand-blue-gray">Work featured in our public portfolio as an alumnus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Apply Section */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
            Why Apply?
          </div>
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Career-Changing Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <Briefcase className="w-12 h-12 text-brand-primary mx-auto mb-4" />
              <h3 className="font-medium text-brand-primary mb-3">Real Impact</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                Work on live startups used by real customers, not just practice projects.
              </p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-brand-success mx-auto mb-4" />
              <h3 className="font-medium text-brand-primary mb-3">Build Your Network</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                Connect with investors, mentors, and future co-founders in the startup ecosystem.
              </p>
            </div>
            <div className="text-center">
              <Target className="w-12 h-12 text-brand-gold mx-auto mb-4" />
              <h3 className="font-medium text-brand-primary mb-3">Launch Fast</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                Turn your idea into a fully launched product in just 12 weeks.
              </p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-brand-in-progress mx-auto mb-4" />
              <h3 className="font-medium text-brand-primary mb-3">Stand Out</h3>
              <p className="text-brand-blue-gray leading-relaxed">
                Gain resume-ready experience that sets you apart in tech, design, and business roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We're Looking For */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-8">
            <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
            Who We're Looking For
          </div>
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Builders and Dreamers
          </h2>

          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-start gap-4 text-left">
              <div className="w-3 h-3 bg-brand-primary rounded-full mt-2"></div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2">University students or early-career professionals</h3>
                <p className="text-brand-blue-gray">With skills in tech, design, marketing, or operations.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 text-left">
              <div className="w-3 h-3 bg-brand-success rounded-full mt-2"></div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2">People with a bias for action and building</h3>
                <p className="text-brand-blue-gray">Who prefer shipping over planning, doing over discussing.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 text-left">
              <div className="w-3 h-3 bg-brand-gold rounded-full mt-2"></div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2">Anyone passionate about purpose-driven technology</h3>
                <p className="text-brand-blue-gray">Who believes technology should serve humanity's highest aspirations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-brand-primary mb-12 font-normal text-xl">
            Ready to join us?
          </h2>
          <p className="text-lg text-brand-blue-gray mb-12 max-w-2xl mx-auto leading-relaxed">
            Choose your track, complete the application, and start your journey from intern to founder.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={openModal === 'core-cta'} onOpenChange={(open) => setOpenModal(open ? 'core-cta' : null)}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3 font-medium"
                >
                  Apply for Core Track
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Apply for Core Project Track</DialogTitle>
                </DialogHeader>
                <CoreTrackForm onClose={closeModal} />
              </DialogContent>
            </Dialog>
            
            <Dialog open={openModal === 'pipeline-cta'} onOpenChange={(open) => setOpenModal(open ? 'pipeline-cta' : null)}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
                >
                  Apply for Pipeline Track
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Apply for Pipeline Track</DialogTitle>
                </DialogHeader>
                <PipelineTrackForm onClose={closeModal} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>
    </div>
  )
}

// Core Track Application Form
function CoreTrackForm({ onClose }: { onClose: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    trackFormSubmission('core_track')
    // Here you would normally send the form data to your backend
    alert('Application submitted! We\'ll be in touch soon.')
    onClose()
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="core-name">Full Name</Label>
          <Input id="core-name" placeholder="Your full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="core-email">Email</Label>
          <Input id="core-email" type="email" placeholder="your.email@domain.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="core-university">University/Institution</Label>
        <Input id="core-university" placeholder="Your current university or institution" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="core-program">Program/Major</Label>
          <Input id="core-program" placeholder="Computer Science, Design, etc." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="core-year">Graduation Year</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2026">2026</SelectItem>
              <SelectItem value="2027">2027</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="core-skills">Primary Skills</Label>
        <Textarea 
          id="core-skills" 
          placeholder="What are your main skills? (e.g., React, Python, UI/UX Design, Marketing, etc.)"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="core-portfolio">Portfolio/LinkedIn/GitHub</Label>
        <Input id="core-portfolio" placeholder="Link to your work or profile" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="core-availability">Availability</Label>
        <Textarea 
          id="core-availability" 
          placeholder="When are you available? How many hours per week?"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="core-interest">Why Core Track?</Label>
        <Textarea 
          id="core-interest" 
          placeholder="Why are you interested in working on existing SharifVentures projects?"
          rows={3}
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="core-terms" />
        <Label htmlFor="core-terms" className="text-sm">
          I agree to the program terms and values
        </Label>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
          Submit Application
        </Button>
      </div>
    </form>
  )
}

// Pipeline Track Application Form
function PipelineTrackForm({ onClose }: { onClose: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    trackFormSubmission('pipeline_track')
    // Here you would normally send the form data to your backend
    alert('Application submitted! We\'ll be in touch soon.')
    onClose()
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="pipeline-name">Full Name</Label>
          <Input id="pipeline-name" placeholder="Your full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pipeline-email">Email</Label>
          <Input id="pipeline-email" type="email" placeholder="your.email@domain.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-university">University/Institution</Label>
        <Input id="pipeline-university" placeholder="Your current university or institution" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="pipeline-program">Program/Major</Label>
          <Input id="pipeline-program" placeholder="Computer Science, Design, etc." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pipeline-year">Graduation Year</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2026">2026</SelectItem>
              <SelectItem value="2027">2027</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-idea-choice">Project Choice</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Choose your approach" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="own-idea">I have my own idea</SelectItem>
            <SelectItem value="venture-backlog">Select from SharifVentures backlog</SelectItem>
            <SelectItem value="undecided">I'm undecided</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-idea">Project Description</Label>
        <Textarea 
          id="pipeline-idea" 
          placeholder="If you have your own idea, describe it in 2-3 sentences. Include the problem statement and who the first user would be."
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-evidence">Evidence Question</Label>
        <Textarea 
          id="pipeline-evidence" 
          placeholder="What piece of evidence most changed your mind about something recently? (Max 200 words)"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-falsify">Falsification Question</Label>
        <Textarea 
          id="pipeline-falsify" 
          placeholder="What would falsify your idea in the next two weeks? (Max 200 words)"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-portfolio">Portfolio/GitHub/LinkedIn</Label>
        <Input id="pipeline-portfolio" placeholder="Link to your work or profile" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pipeline-availability">Availability</Label>
        <Textarea 
          id="pipeline-availability" 
          placeholder="When are you available for the next two cohorts? How many hours per week can you commit?"
          rows={2}
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="pipeline-terms" />
        <Label htmlFor="pipeline-terms" className="text-sm">
          I agree to the program terms and values
        </Label>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1 bg-brand-gold hover:bg-brand-gold/90">
          Submit Application
        </Button>
      </div>
    </form>
  )
}
