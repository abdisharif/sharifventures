"use client"

import { useState, useMemo } from "react"
import { labProjects, type LabProject } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Filter, TrendingUp, Users, Calendar, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const statusColors = {
  completed: "bg-brand-success text-white",
  "in-progress": "bg-brand-in-progress text-white", 
  beta: "bg-brand-gold text-white",
  research: "bg-brand-blue-gray text-white",
  paused: "bg-gray-400 text-white"
}

const categoryColors = {
  AI: "bg-blue-100 text-blue-800 border-blue-200",
  Games: "bg-purple-100 text-purple-800 border-purple-200",
  "Islamic Tech": "bg-green-100 text-green-800 border-green-200",
  Healthcare: "bg-red-100 text-red-800 border-red-200",
  Fintech: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Other: "bg-gray-100 text-gray-800 border-gray-200"
}

export default function AdvancedLabsView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("date")

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filtered = labProjects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
      const matchesStatus = selectedStatus === "all" || project.status === selectedStatus
      
      return matchesSearch && matchesCategory && matchesStatus
    })

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "progress":
          return b.progress - a.progress
        case "title":
          return a.title.localeCompare(b.title)
        case "date":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime()
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, selectedStatus, sortBy])

  // Calculate stats for gamification
  const stats = useMemo(() => {
    const currentYear = new Date().getFullYear()
    const completedThisYear = labProjects.filter(p => 
      p.status === "completed" && new Date(p.date).getFullYear() === currentYear
    ).length
    
    const totalProgress = labProjects.reduce((sum, p) => sum + p.progress, 0) / labProjects.length
    const activeProjects = labProjects.filter(p => p.status === "in-progress" || p.status === "beta").length
    
    return {
      completedThisYear,
      totalProgress: Math.round(totalProgress),
      activeProjects,
      totalProjects: labProjects.length
    }
  }, [])

  return (
    <div className="min-h-screen bg-brand-background/30">
      {/* Header Section */}
      <div className="bg-brand-primary text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="mb-4 text-white">Our Labs</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Advanced research and development projects that push the boundaries of technology
            while maintaining our commitment to ethical innovation and measurable impact.
          </p>
        </div>
      </div>

      {/* Gamification Stats Bar */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">{stats.completedThisYear}</div>
              <div className="text-sm text-brand-blue-gray">Completed This Year</div>
              <Progress value={(stats.completedThisYear / stats.totalProjects) * 100} className="mt-2 h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">{stats.totalProgress}%</div>
              <div className="text-sm text-brand-blue-gray">Average Progress</div>
              <Progress value={stats.totalProgress} className="mt-2 h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">{stats.activeProjects}</div>
              <div className="text-sm text-brand-blue-gray">Active Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">{stats.totalProjects}</div>
              <div className="text-sm text-brand-blue-gray">Total Labs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 items-center flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search labs, technologies, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="AI">AI</SelectItem>
                  <SelectItem value="Games">Games</SelectItem>
                  <SelectItem value="Islamic Tech">Islamic Tech</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Fintech">Fintech</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="beta">Beta</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Latest First</SelectItem>
                <SelectItem value="progress">Progress</SelectItem>
                <SelectItem value="title">Alphabetical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Labs Grid */}
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <LabCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No labs found</h3>
              <p className="text-gray-500">Try adjusting your filters or search terms</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function LabCard({ project }: { project: LabProject }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div 
      className="group relative h-96 perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
          <div className="relative h-48 overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={90}
            />
            <div className="absolute top-4 left-4">
              <Badge className={statusColors[project.status]}>
                {project.status.replace("-", " ")}
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <Badge variant="outline" className={categoryColors[project.category]}>
                {project.category}
              </Badge>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-xl font-semibold text-brand-primary mb-2 line-clamp-1">
              {project.title}
            </h3>
            <p className="text-brand-blue-gray text-sm leading-relaxed mb-4 line-clamp-3">
              {project.description}
            </p>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-brand-blue-gray mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>
              
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-brand-primary text-white rounded-lg shadow-lg p-6 flex flex-col">
          <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
          
          <div className="flex-1 space-y-4">
            {project.metrics && (
              <div className="space-y-2">
                {project.metrics.users && (
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4" />
                    <span>{project.metrics.users.toLocaleString()} users</span>
                  </div>
                )}
                {project.metrics.revenue && (
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{project.metrics.revenue}</span>
                  </div>
                )}
                {project.metrics.growth && (
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{project.metrics.growth}</span>
                  </div>
                )}
              </div>
            )}
            
            {project.team && (
              <div className="text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4" />
                  <span>Team of {project.team.size}</span>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4" />
              <span>{new Date(project.date).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button 
              asChild 
              variant="secondary" 
              size="sm"
              className="bg-white text-brand-primary hover:bg-white/90 flex-1"
            >
              <Link href={`/labs/${project.slug}`}>
                View Details
              </Link>
            </Button>
            {project.url && (
              <Button 
                asChild 
                variant="outline" 
                size="sm"
                className="border-white text-white hover:bg-white hover:text-brand-primary"
              >
                <Link href={project.url} target="_blank">
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
