"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export default function MinimalFooter() {
  const { theme, setTheme } = useTheme()

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 py-4">
      <div className="flex items-center justify-center gap-10">
        <Link href="/about" className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-200">
          About Us
        </Link>
        
        <Link href="/journey" className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-200">
          Our Journey
        </Link>
        
        <Link href="/contact" className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-200">
          Contact Us
        </Link>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-200"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </footer>
  )
}

