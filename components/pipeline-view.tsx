"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { X } from "lucide-react"
import Link from "next/link"

export default function PipelineView() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  const closeModal = () => setOpenModal(null)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-background via-white to-brand-background/50 px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
            Flagship Program
          </div>
          <h1 className="mb-6 text-brand-primary leading-tight font-normal">
            From classroom to company
          </h1>
          <p className="text-xl md:text-2xl text-brand-blue-gray mb-12 max-w-3xl mx-auto leading-relaxed">
            A paid, research-driven path that takes university talent from intern to founder. 
            If a project proves traction and aligns with our principles, founders retain 90–95% equity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={openModal === 'student'} onOpenChange={(open) => setOpenModal(open ? 'student' : null)}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
                >
                  Apply to the Pipeline
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Apply to the Pipeline</DialogTitle>
                </DialogHeader>
                <StudentForm onClose={closeModal} />
              </DialogContent>
            </Dialog>
            
            <Dialog open={openModal === 'university'} onOpenChange={(open) => setOpenModal(open ? 'university' : null)}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3 font-medium"
                >
                  Partner with Us
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>University Partnership</DialogTitle>
                </DialogHeader>
                <UniversityForm onClose={closeModal} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Core Value Props - Streamlined */}
      <section className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-primary mb-6 font-normal text-xl">What makes this different</h2>
            <p className="text-lg text-brand-blue-gray max-w-3xl mx-auto leading-relaxed">
              The first program that builds proof with you, not just waits for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* How it works - condensed */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-brand-gold">1</span>
              </div>
              <h3 className="text-lg font-medium text-brand-primary mb-3">Build with evidence</h3>
              <p className="text-brand-blue-gray text-sm leading-relaxed">
                2-week sprint: 5+ user interviews, prior-art review, hypotheses, and MVP
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-brand-success">2</span>
              </div>
              <h3 className="text-lg font-medium text-brand-primary mb-3">Prove demand</h3>
              <p className="text-brand-blue-gray text-sm leading-relaxed">
                Run price tests, capture usage/LOIs, document in research memo
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-in-progress/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-brand-in-progress">3</span>
              </div>
              <h3 className="text-lg font-medium text-brand-primary mb-3">Become a founder</h3>
              <p className="text-brand-blue-gray text-sm leading-relaxed">
                Clear our bar → incorporate with 90-95% equity, we take 5-10%
              </p>
            </div>
          </div>

          {/* Key stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-normal text-brand-gold mb-2">Paid</div>
              <div className="text-brand-blue-gray text-sm">Sprint stipends</div>
            </div>
            <div>
              <div className="text-3xl font-normal text-brand-success mb-2">90-95%</div>
              <div className="text-brand-blue-gray text-sm">Founder equity</div>
            </div>
            <div>
              <div className="text-3xl font-normal text-brand-in-progress mb-2">2 weeks</div>
              <div className="text-brand-blue-gray text-sm">Sprint cycles</div>
            </div>
            <div>
              <div className="text-3xl font-normal text-brand-primary mb-2">No fees</div>
              <div className="text-brand-blue-gray text-sm">Ever</div>
            </div>
          </div>
        </div>
      </section>

      {/* Who this is for + What you get - Combined */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-brand-primary mb-8 font-normal text-xl">Who this is for</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <div>
                    <h3 className="font-medium text-brand-primary mb-1 text-base">University students & early-career technologists</h3>
                    <p className="text-brand-blue-gray text-sm">Ready to prove their ideas</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-brand-success rounded-full flex-shrink-0"></div>
                  <div>
                    <h3 className="font-medium text-brand-primary mb-1 text-base">Builders with conviction</h3>
                    <p className="text-brand-blue-gray text-sm">Designers, engineers, product thinkers, researchers</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-brand-in-progress rounded-full flex-shrink-0"></div>
                  <div>
                    <h3 className="font-medium text-brand-primary mb-1 text-base">Values-aligned founders</h3>
                    <p className="text-brand-blue-gray text-sm">Committed to ethical, principled building</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-brand-primary mb-8 font-normal text-xl">What you get</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Paid internship during sprints</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Dedicated mentor & weekly sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Research templates & methodology</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Product, design & GTM support</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Credits, perks & network intros</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-gold rounded-full flex-shrink-0"></div>
                  <span className="text-brand-blue-gray text-sm">Clear path to incorporation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Universities & Investors + Final CTA - Combined */}
      <section className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Universities & Investors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
            <div className="text-center">
              <h2 className="text-brand-primary mb-6 font-normal text-xl">For universities</h2>
              <p className="text-brand-blue-gray mb-8">Career outcomes beyond jobs, real-world product experience, institutional prestige</p>
              <Dialog open={openModal === 'university'} onOpenChange={(open) => setOpenModal(open ? 'university' : null)}>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    Request Partner Packet
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>University Partnership</DialogTitle>
                  </DialogHeader>
                  <UniversityForm onClose={closeModal} />
                </DialogContent>
              </Dialog>
            </div>

            <div className="text-center">
              <h2 className="text-brand-primary mb-6 font-normal text-xl">For investors</h2>
              <p className="text-brand-blue-gray mb-8">Early access to principled founders, built-in due diligence, opt-in demo sessions</p>
              <Dialog open={openModal === 'investor'} onOpenChange={(open) => setOpenModal(open ? 'investor' : null)}>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    Join Investor List
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Investor Access</DialogTitle>
                  </DialogHeader>
                  <InvestorForm onClose={closeModal} />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center border-t border-gray-100 pt-20">
            <h2 className="mb-6 text-brand-primary font-normal text-xl">Ready to build the future?</h2>
            <p className="text-lg mb-8 text-brand-blue-gray max-w-2xl mx-auto leading-relaxed">
              Join the next generation of principled founders who are proving their work matters.
            </p>
            <Dialog open={openModal === 'student'} onOpenChange={(open) => setOpenModal(open ? 'student' : null)}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-3 font-medium"
                >
                  Apply to the Pipeline
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Apply to the Pipeline</DialogTitle>
                </DialogHeader>
                <StudentForm onClose={closeModal} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>



      {/* FAQs - Moved to bottom */}
      <section className="min-h-screen flex items-center justify-center bg-brand-background/30">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-center text-brand-primary mb-12 font-normal text-xl">Frequently asked questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">Is the internship paid?</h3>
                <p className="text-brand-blue-gray text-sm">Yes, sprints include stipends.</p>
              </div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">Do I need my own idea?</h3>
                <p className="text-brand-blue-gray text-sm">No. Choose a SharifVentures brief or bring your own.</p>
              </div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">Do you take fees?</h3>
                <p className="text-brand-blue-gray text-sm">No, never.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">Do I keep IP?</h3>
                <p className="text-brand-blue-gray text-sm">Yes, 90–95% equity with clean IP assignment at incorporation.</p>
              </div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">Can non-students apply?</h3>
                <p className="text-brand-blue-gray text-sm">Yes, early-career technologists are welcome.</p>
              </div>
              <div>
                <h3 className="font-medium text-brand-primary mb-2 text-base">How long is the program?</h3>
                <p className="text-brand-blue-gray text-sm">2-week sprints, quarterly cohorts, rolling applications.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Form Components
function StudentForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm text-brand-primary">Full name</Label>
          <Input id="fullName" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm text-brand-primary">Email</Label>
          <Input id="email" type="email" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="links" className="text-sm text-brand-primary">LinkedIn/GitHub/Portfolio</Label>
        <Input id="links" placeholder="https://" className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="university" className="text-sm text-brand-primary">University</Label>
          <Input id="university" className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="gradYear" className="text-sm text-brand-primary">Grad year</Label>
          <Input id="gradYear" placeholder="2025" className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="ideaType" className="text-sm text-brand-primary">Project preference</Label>
        <Select>
          <SelectTrigger className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary">
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sharif-brief">SharifVentures brief</SelectItem>
            <SelectItem value="own-idea">My own idea</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="problemStatement" className="text-sm text-brand-primary">If own idea: Problem statement (2-3 sentences)</Label>
        <Textarea 
          id="problemStatement" 
          placeholder="What problem are you solving and who is your first user?"
          rows={3}
          className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="evidence" className="text-sm text-brand-primary">What piece of evidence most changed your mind so far? (200 words max)</Label>
        <Textarea 
          id="evidence" 
          rows={4}
          className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="falsify" className="text-sm text-brand-primary">What would falsify your idea in the next two weeks? (200 words max)</Label>
        <Textarea 
          id="falsify" 
          rows={4}
          className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms" className="text-sm text-brand-blue-gray">
          I agree to the program terms and values
        </Label>
      </div>

      <div className="flex gap-3 pt-4">
        <Button 
          type="button"
          variant="outline"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="flex-1 bg-brand-primary text-white hover:bg-brand-primary/90"
        >
          Submit Application
        </Button>
      </div>
    </form>
  )
}

function UniversityForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="uniName" className="text-sm text-brand-primary">Name</Label>
          <Input id="uniName" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="uniTitle" className="text-sm text-brand-primary">Title</Label>
          <Input id="uniTitle" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="institution" className="text-sm text-brand-primary">Institution</Label>
          <Input id="institution" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="department" className="text-sm text-brand-primary">Department</Label>
          <Input id="department" className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="interests" className="text-sm text-brand-primary">Interests</Label>
        <Textarea 
          id="interests" 
          placeholder="Curriculum integration, capstone projects, internship placement..."
          rows={3}
          className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button 
          type="button"
          variant="outline"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="flex-1 bg-brand-primary text-white hover:bg-brand-primary/90"
        >
          Send Partner Packet
        </Button>
      </div>
    </form>
  )
}

function InvestorForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invName" className="text-sm text-brand-primary">Name</Label>
          <Input id="invName" required className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="firm" className="text-sm text-brand-primary">Firm (if any)</Label>
          <Input id="firm" className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="checkSize" className="text-sm text-brand-primary">Check size range</Label>
        <Select>
          <SelectTrigger className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary">
            <SelectValue placeholder="Select range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="under-50k">Under $50K</SelectItem>
            <SelectItem value="50k-250k">$50K - $250K</SelectItem>
            <SelectItem value="250k-1m">$250K - $1M</SelectItem>
            <SelectItem value="over-1m">Over $1M</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sectors" className="text-sm text-brand-primary">Sectors of interest</Label>
        <Input id="sectors" placeholder="AI, Healthcare, Fintech..." className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary" />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="accredited" />
        <Label htmlFor="accredited" className="text-sm text-brand-blue-gray">
          I confirm accreditation status
        </Label>
      </div>

      <div className="flex gap-3 pt-4">
        <Button 
          type="button"
          variant="outline"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="flex-1 bg-brand-primary text-white hover:bg-brand-primary/90"
        >
          Join Investor List
        </Button>
      </div>
    </form>
  )
}
