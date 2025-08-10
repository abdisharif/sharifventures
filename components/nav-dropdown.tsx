"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp } from "lucide-react"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export default function NavDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Close dropdown when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <div className="relative mx-auto w-full max-w-5xl px-4 pt-4 pb-0" ref={dropdownRef}>
      <div className="flex justify-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center text-center text-2xl font-medium focus:outline-none"
        >
          sharifventures
          <ChevronDown className="ml-1 h-5 w-5" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute left-0 right-0 z-10 mt-2 flex justify-center">
          <div className="w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

