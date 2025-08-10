import type { Metadata } from "next"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Contact | sharifventures",
  description: "Get in touch with sharifventures. We'd love to hear from you.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="grid gap-12 md:grid-cols-2 max-w-4xl w-full">
        <div>
          <h1 className="mb-4 text-2xl font-normal text-brand-primary">Get in touch</h1>
          <p className="mb-8 text-[15px] leading-relaxed text-brand-blue-gray">
            Have a question or interested in working with us? We'd love to hear from you.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-brand-primary mb-1">Email</h3>
              <p className="text-[15px] text-brand-blue-gray">hello@sharifventures.co</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-brand-primary mb-1">Location</h3>
              <p className="text-[15px] text-brand-blue-gray">San Francisco, CA</p>
            </div>
          </div>
        </div>

        <div>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-brand-primary">
                  Name
                </Label>
                <Input 
                  id="name" 
                  placeholder="Your name" 
                  className="h-10 border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-brand-primary">
                  Email
                </Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Your email" 
                  className="h-10 border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm text-brand-primary">
                Message
              </Label>
              <Textarea 
                id="message" 
                placeholder="Your message" 
                rows={4} 
                className="border-gray-200 focus:border-brand-primary focus:ring-brand-primary resize-none"
              />
            </div>

            <Button 
              type="submit" 
              className="bg-brand-primary text-white hover:bg-brand-primary/90 h-10 px-6"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

