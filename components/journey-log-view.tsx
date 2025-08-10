"use client"

import { useState, useMemo } from "react"
import { journeyMilestones, type JourneyMilestone } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Users, TrendingUp, DollarSign, Lock, ArrowRight } from "lucide-react"
import Image from "next/image"

const categoryColors = {
  founding: "bg-brand-gold text-white",
  product: "bg-brand-in-progress text-white",
  funding: "bg-brand-success text-white", 
  growth: "bg-blue-500 text-white",
  pivot: "bg-purple-500 text-white",
  achievement: "bg-brand-success text-white",
  learning: "bg-brand-blue-gray text-white"
}

const categoryIcons = {
  founding: "🚀",
  product: "💡", 
  funding: "💰",
  growth: "📈",
  pivot: "🔄",
  achievement: "🏆",
  learning: "📚"
}

export default function JourneyLogView() {
  const [selectedYear, setSelectedYear] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  // Filter milestones
  const filteredMilestones = useMemo(() => {
    return journeyMilestones.filter(milestone => {
      const year = new Date(milestone.date).getFullYear().toString()
      const matchesYear = selectedYear === "all" || year === selectedYear
      const matchesCategory = selectedCategory === "all" || milestone.category === selectedCategory
      
      return matchesYear && matchesCategory
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [selectedYear, selectedCategory])

  // Get available years
  const availableYears = useMemo(() => {
    const years = [...new Set(journeyMilestones.map(m => new Date(m.date).getFullYear()))]
    return years.sort((a, b) => a - b)
  }, [])

  const scrollToFirstSteps = () => {
    const firstElement = document.getElementById("milestone-1")
    firstElement?.scrollIntoView({ behavior: 'smooth' })
  }

  const isLocked = (milestone: JourneyMilestone) => {
    if (milestone.status !== "locked" || !milestone.unlockDate) return false
    return new Date() < new Date(milestone.unlockDate)
  }

  return (
    <div className="min-h-screen bg-brand-background/30">
      {/* Header */}
      <div className="bg-brand-primary text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="mb-4 text-white">Our Journey</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Follow the story of sharifventures from inception to impact. Every milestone, 
            pivot, and achievement that shaped our mission to build ethical technology.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  {availableYears.map(year => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="founding">Founding</SelectItem>
                  <SelectItem value="product">Product</SelectItem>
                  <SelectItem value="funding">Funding</SelectItem>
                  <SelectItem value="growth">Growth</SelectItem>
                  <SelectItem value="pivot">Pivot</SelectItem>
                  <SelectItem value="achievement">Achievement</SelectItem>
                  <SelectItem value="learning">Learning</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={scrollToFirstSteps}
              variant="outline"
              className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
            >
              First Steps
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-300 transform md:-translate-x-px"></div>

          <div className="space-y-12">
            {filteredMilestones.map((milestone, index) => (
              <div
                key={milestone.id}
                id={`milestone-${milestone.id}`}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-brand-gold rounded-full transform -translate-x-4 md:-translate-x-4 flex items-center justify-center z-10">
                  <div className="text-xs">{categoryIcons[milestone.category]}</div>
                </div>

                {/* Content card */}
                <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className={`bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all overflow-hidden ${
                    isLocked(milestone) ? 'opacity-75' : ''
                  }`}>
                    
                    {/* Image */}
                    {milestone.image && (
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={milestone.image}
                          alt={milestone.title}
                          fill
                          className={`object-cover ${isLocked(milestone) ? 'blur-sm' : ''}`}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={90}
                        />
                        {isLocked(milestone) && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <div className="text-center text-white">
                              <Lock className="w-8 h-8 mx-auto mb-2" />
                              <div className="text-sm">
                                Unlocks on {new Date(milestone.unlockDate!).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-4 h-4 text-brand-blue-gray" />
                          <span className="text-sm text-brand-blue-gray">
                            {new Date(milestone.date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <Badge className={categoryColors[milestone.category]}>
                          {milestone.category}
                        </Badge>
                      </div>

                      {/* Title and description */}
                      <h3 className="text-xl font-semibold text-brand-primary mb-3">
                        {milestone.title}
                      </h3>
                      
                      <p className="text-brand-blue-gray leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      {milestone.longDescription && !isLocked(milestone) && (
                        <p className="text-sm text-brand-blue-gray/80 leading-relaxed mb-4">
                          {milestone.longDescription}
                        </p>
                      )}

                      {/* Metrics */}
                      {milestone.metrics && !isLocked(milestone) && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          {milestone.metrics.users && (
                            <div className="flex items-center gap-2 text-sm">
                              <Users className="w-4 h-4 text-brand-in-progress" />
                              <span>{milestone.metrics.users.toLocaleString()} users</span>
                            </div>
                          )}
                          {milestone.metrics.revenue && (
                            <div className="flex items-center gap-2 text-sm">
                              <DollarSign className="w-4 h-4 text-brand-success" />
                              <span>{milestone.metrics.revenue}</span>
                            </div>
                          )}
                          {milestone.metrics.team && (
                            <div className="flex items-center gap-2 text-sm">
                              <Users className="w-4 h-4 text-brand-gold" />
                              <span>Team of {milestone.metrics.team}</span>
                            </div>
                          )}
                          {milestone.metrics.funding && (
                            <div className="flex items-center gap-2 text-sm">
                              <TrendingUp className="w-4 h-4 text-brand-success" />
                              <span>{milestone.metrics.funding}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tags */}
                      {!isLocked(milestone) && (
                        <div className="flex flex-wrap gap-2">
                          {milestone.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1"></div>
              </div>
            ))}
          </div>
        </div>

        {filteredMilestones.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Calendar className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No milestones found</h3>
              <p className="text-gray-500">Try adjusting your filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
