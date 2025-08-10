"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", name: "All Projects" },
  { id: "games", name: "Games" },
  { id: "ai", name: "AI Projects" },
  { id: "islamic", name: "Islamic Projects" },
  { id: "other", name: "Other Ventures" },
]

export default function ProjectFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const [activeCategory, setActiveCategory] = useState(categoryParam || "all")

  useEffect(() => {
    setActiveCategory(categoryParam || "all")
  }, [categoryParam])

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId)

    if (categoryId === "all") {
      router.push("/projects")
    } else {
      router.push(`/projects?category=${categoryId}`)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "outline"}
          className={activeCategory === category.id ? "bg-emerald-600 hover:bg-emerald-700" : ""}
          onClick={() => handleCategoryChange(category.id)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  )
}

