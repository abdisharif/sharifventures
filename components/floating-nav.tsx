"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Home, Beaker, BookOpen, User, Mail, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Labs", href: "/labs", icon: Beaker },
  { name: "Pipeline", href: "/pipeline", icon: Users, highlight: true },
  { name: "Journey", href: "/journey", icon: BookOpen },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Mail },
]

export default function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          // Scrolling down & past 100px
          setIsVisible(false)
        } else {
          // Scrolling up
          setIsVisible(true)
        }
        setLastScrollY(window.scrollY)
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar)
      return () => {
        window.removeEventListener('scroll', controlNavbar)
      }
    }
  }, [lastScrollY])

  const toggleNav = () => setIsOpen(!isOpen)

  return (
    <>
      {/* Floating Navigation Button */}
      <div 
        className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <Button
          onClick={toggleNav}
          size="lg"
          className={`rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 ${
            isOpen 
              ? 'bg-brand-primary hover:bg-brand-primary/90 rotate-90' 
              : 'bg-brand-gold hover:bg-brand-gold/90 hover:scale-110'
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </Button>
      </div>

      {/* Navigation Menu */}
      <div 
        className={`fixed inset-0 z-40 transition-all duration-300 ${
          isOpen 
            ? 'bg-black/20 backdrop-blur-sm opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleNav}
      >
        <div 
          className={`fixed bottom-24 right-8 transition-all duration-300 ${
            isOpen 
              ? 'translate-y-0 opacity-100 scale-100' 
              : 'translate-y-8 opacity-0 scale-95'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 min-w-48">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={toggleNav}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium relative ${
                      isActive
                        ? 'bg-brand-gold text-white shadow-sm'
                        : 'text-brand-blue-gray hover:bg-brand-background hover:text-brand-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                    {item.highlight && !isActive && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-brand-gold rounded-full"></div>
                    )}
                  </Link>
                )
              })}
            </div>
            
            {/* Quick Actions */}
            <div className="border-t border-gray-100 mt-2 pt-2">
              <div className="text-xs text-brand-blue-gray/60 px-4 py-2 font-medium">
                Quick Actions
              </div>
              <Link
                href="/labs?category=AI"
                onClick={toggleNav}
                className="flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200 text-xs text-brand-blue-gray hover:bg-brand-background hover:text-brand-primary"
              >
                <div className="w-2 h-2 bg-brand-in-progress rounded-full"></div>
                AI Labs
              </Link>
              <Link
                href="/journey?category=founding"
                onClick={toggleNav}
                className="flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200 text-xs text-brand-blue-gray hover:bg-brand-background hover:text-brand-primary"
              >
                <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                Origin Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
