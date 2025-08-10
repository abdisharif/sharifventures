// Advanced Labs data structure
export interface LabProject {
  id: string
  title: string
  slug: string
  description: string
  longDescription?: string
  category: "AI" | "Games" | "Islamic Tech" | "Healthcare" | "Fintech" | "Other"
  status: "completed" | "in-progress" | "beta" | "research" | "paused"
  progress: number // 0-100
  image: string
  date: string
  technologies: string[]
  tags: string[]
  url?: string
  metrics?: {
    users?: number
    revenue?: string
    funding?: string
    growth?: string
  }
  team?: {
    size: number
    leads: string[]
  }
  timeline?: {
    started: string
    milestones: Array<{
      date: string
      title: string
      description: string
    }>
  }
}

export const labProjects: LabProject[] = [
  {
    id: "1",
    title: "Refines.ai",
    slug: "refines-ai",
    description: "A safety layer SDK designed for Large Language Models, providing tools and frameworks to enhance security and reliability of LLM applications.",
    longDescription: "Refines.ai is evolving from a successful NPM package (1000+ downloads) into a comprehensive API platform for LLM safety. Originally launched as an SDK, we're now developing a full API platform that will provide advanced content filtering, bias detection algorithms, safety monitoring, and governance tools. This transition allows organizations to integrate LLM safety measures more easily while maintaining ethical standards and regulatory compliance.",
    category: "AI",
    status: "in-progress",
    progress: 65,
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=3840&h=2160&fit=crop&crop=center&q=90",
    date: "2025-07-25",
    technologies: ["Python", "TensorFlow", "PyTorch", "FastAPI", "Docker", "Kubernetes", "React", "TypeScript"],
    tags: ["AI Safety", "LLM", "SDK", "Machine Learning", "Responsible AI", "Content Filtering"],
    url: "https://refines.ai",
    metrics: {
      users: "1000+",
      revenue: "API Platform (In Development)",
      growth: "Legacy NPM Package"
    },
    team: {
      size: 1,
      leads: ["Abdirahim Mohamed"]
    },
    timeline: {
      started: "2025-07-25",
      milestones: [
        {
          date: "2025-07-25",
          title: "Core SDK Development",
          description: "Built foundational safety filtering algorithms and bias detection systems"
        },
        {
          date: "2025-07-26",
          title: "Beta Release",
          description: "Released SDK as a NPM package for testing and feedback"
        },
        {
          date: "2025-07-26",
          title: "Public Launch",
          description: "Full SDK release with comprehensive documentation and enterprise support"
        },
        {
          date: "2025-07-20",
          title: "Advanced Governance",
          description: "Added AI governance dashboard and compliance reporting features"
        }
      ]
    }
  }
  // Temporarily commented out - focusing on Refines.ai only
  /*,
  {
    id: "2",
    title: "WordRush",
    slug: "wordrush",
    description: "A fast-paced word game that challenges players to build vocabulary and typing skills in a fun, competitive environment.",
    longDescription: "WordRush combines gamification with educational content to create an engaging vocabulary building experience. Players compete in real-time word challenges, track their progress, and improve their language skills through adaptive difficulty algorithms.",
    category: "Games",
    status: "completed",
    progress: 100,
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=3840&h=2160&fit=crop&crop=center&q=90",
    date: "2023-09-20",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Socket.io", "Node.js"],
    tags: ["Gaming", "Education", "Real-time", "Multiplayer"],
    url: "https://wordrush.net",
    metrics: {
      users: 5000,
      growth: "150% monthly"
    },
    team: {
      size: 3,
      leads: ["Abdirahim Mohamed"]
    },
    timeline: {
      started: "2023-07-01",
      milestones: [
        {
          date: "2023-08-10",
          title: "Core Game Logic",
          description: "Implemented word validation and scoring system"
        },
        {
          date: "2023-09-20",
          title: "Public Release",
          description: "Launched with multiplayer functionality"
        }
      ]
    }
  */
  /*,
  {
    id: "3",
    title: "ProposalCraft AI",
    slug: "proposalcraft-ai",
    description: "AI-powered platform that transforms complex RFPs into winning proposals through automated analysis, intelligent drafting, and seamless team collaboration.",
    longDescription: "ProposalCraft AI was the predecessor to Refines.ai, focusing on revolutionizing the proposal writing process for government and enterprise RFPs. The platform leveraged natural language processing and machine learning to analyze RFP requirements, generate tailored responses, and facilitate team collaboration, resulting in significantly higher win rates and reduced proposal preparation time.",
    category: "AI",
    status: "completed",
    progress: 100,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=3840&h=2160&fit=crop&crop=center&q=90",
    date: "2022-08-15",
    technologies: ["React", "Next.js", "Node.js", "OpenAI GPT-3", "Python", "PostgreSQL", "AWS"],
    tags: ["AI", "RFP", "Proposals", "B2B", "NLP", "Document Processing"],
    metrics: {
      users: 450,
      revenue: "$25K MRR",
      growth: "Evolved into Refines.ai"
    },
    team: {
      size: 3,
      leads: ["Abdirahim Sharif", "Product Lead"]
    },
    timeline: {
      started: "2022-01-15",
      milestones: [
        {
          date: "2022-03-20",
          title: "MVP Development",
          description: "Built core RFP parsing and analysis functionality"
        },
        {
          date: "2022-06-10",
          title: "Beta Launch",
          description: "Released to select government contractors for testing"
        },
        {
          date: "2022-08-15",
          title: "Public Launch",
          description: "Full platform launch with collaboration features"
        },
        {
          date: "2023-03-01",
          title: "Platform Evolution",
          description: "Pivoted technology stack and evolved into Refines.ai SDK"
        }
      ]
    }
  */
]

// Journey Log data structure
export interface JourneyMilestone {
  id: string
  date: string
  title: string
  description: string
  longDescription?: string
  category: "founding" | "product" | "funding" | "growth" | "pivot" | "achievement" | "learning"
  status: "completed" | "locked" | "upcoming"
  image?: string
  media?: {
    type: "image" | "video" | "document"
    url: string
    caption?: string
  }
  metrics?: {
    revenue?: string
    users?: number
    team?: number
    funding?: string
  }
  tags: string[]
  unlockDate?: string // For locked milestones
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "1",
    date: "2025-08-1",
    title: "The Origin",
    description: "sharifventures was born from a simple belief: technology should serve humanity's highest aspirations while maintaining unwavering ethical standards.",
    longDescription: "After years of working in various tech companies, I recognized a gap in the market for investment and development that truly prioritized both innovation and ethics. The idea for sharifventures emerged from countless conversations with founders who felt pressured to compromise their values for growth. We decided to prove that principled business could be both profitable and impactful.",
    category: "founding",
    status: "completed",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Self-reflection", "Pattern Recognition", "Building", "Shipping"],
    metrics: {
      team: 1
    }
  },
  {
    id: "2", 
    date: "2025-08-03",
    title: "The Decision",
    description: "We created sharifventures as an accountability mechanism - a way to allow myself and others to ship by building in public and committing to a mission bigger than just personal projects.",
    longDescription: "sharifventures wasn't born from a grand business plan - it was born from necessity. By creating a company with a public mission, we are essentially putting our reputation on the line. To deliver on our personal commitment to ship meaningful work, we need to be accountable to ourselves and others.",
    category: "founding",
    status: "completed",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Accountability", "Commitment", "Public Building", "Mission"],
    metrics: {
      team: 1
    }
  },
  {
    id: "3",
    date: "2025-08-04", 
    title: "The Give-Back Vision",
    description: "Realized that my struggle with shipping wasn't unique. Decided to turn sharifventures into a platform that helps other builders - especially university students - go from idea to launch.",
    longDescription: "As I reflected on my own challenges, I realized I wasn't alone. There are countless talented builders, especially in universities, who have great ideas but lack the structure, accountability, and guidance to ship them. This insight led to the core vision: what if sharifventures could be the accountability and support system I wished I'd had? What if we could help others break the same cycle I was stuck in?",
    category: "founding",
    status: "completed",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Vision", "Education", "Giving Back", "Community"],
    metrics: {
      team: 1
    }
  },
  {
    id: "4",
    date: "2024-12-05",
    title: "Pipeline Program Concept",
    description: "Designed the Intern-to-Founder Pipeline - a structured program that takes university talent from intern to founder while retaining 90-95% equity.",
    longDescription: "The Pipeline program emerged from a simple question: what would have helped me ship my first project? The answer was structure, deadlines, mentorship, and skin in the game. By creating a program where students work on real projects with real deadlines, get paid for their work, and retain almost all equity if they succeed, we're solving the core problems that keep great ideas from becoming great products.",
    category: "product",
    status: "completed",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Program Design", "Education", "Equity", "Structure"],
    metrics: {
      team: 1
    }
  },
  {
    id: "5",
    date: "2024-12-06",
    title: "First Website Launch",
    description: "Built and launched the sharifventures website - my first real 'shipped' project in years. A small but significant step in breaking the pattern of never finishing.",
    longDescription: "Launching the sharifventures website was more than just putting up a few pages - it was proof to myself that I could actually finish something and put it into the world. Every line of code, every design decision, every piece of content was a small victory against years of abandoned projects. It's not perfect, but it's live, it's real, and it represents a fundamental shift from building in private to building in public.",
    category: "product",
    status: "completed",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Website", "Launch", "Milestone", "Public"],
    metrics: {
      team: 1
    }
  },
  {
    id: "6",
    date: "2024-12-07",
    title: "Labs Framework",
    description: "Established the Labs concept as a way to showcase the journey from idea to launch, documenting both successes and failures transparently.",
    longDescription: "The Labs aren't just a portfolio - they're a commitment to radical transparency about the building process. Each lab project will document the full journey: the initial idea, the building process, the challenges faced, and whether it ultimately ships or gets shelved. This transparency serves two purposes: it keeps me accountable to actually finishing projects, and it provides real learning material for others facing similar challenges.",
    category: "product",
    status: "completed",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Labs", "Transparency", "Documentation", "Learning"],
    metrics: {
      team: 1
    }
  },
  {
    id: "7",
    date: "2024-12-08",
    title: "Current Focus",
    description: "Working on launching the first real products through both Labs and Pipeline program, with Refines.ai as the first major test of the new accountability framework.",
    longDescription: "Today marks the beginning of the real test. Refines.ai, an LLM safety SDK, is in active development as both a Labs project and a potential Pipeline program case study. This is where the rubber meets the road - can the accountability framework I've built actually help me ship a meaningful product? The stakes feel higher now because it's not just about me anymore; it's about proving that this model can work for others too.",
    category: "product",
    status: "completed",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Current Work", "Refines.ai", "Testing", "Accountability"],
    metrics: {
      team: 1
    }
  },
  {
    id: "8",
    date: "2025-01-15",
    title: "First Product Launch",
    description: "Successfully launch the first product through the new accountability framework, proving the model works.",
    longDescription: "This will be the ultimate validation - not just of the product itself, but of the entire accountability framework that sharifventures represents. Success here means we've broken the cycle of unfinished projects and created something genuinely valuable for users.",
    category: "product",
    status: "locked",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Launch", "Validation", "Success", "Breakthrough"],
    unlockDate: "2025-01-15",
    metrics: {
      team: 1
    }
  },
  {
    id: "9",
    date: "2025-03-01",
    title: "First Pipeline Cohort",
    description: "Launch the first official cohort of the Intern-to-Founder Pipeline program, helping the first group of university students ship their ideas.",
    longDescription: "The first Pipeline cohort will be the real test of whether this model can scale beyond just personal accountability. Can we help others break the same cycle of unfinished projects? Can we create a repeatable system for going from idea to launch?",
    category: "product",
    status: "locked",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=3840&h=2160&fit=crop&crop=center&q=90",
    tags: ["Pipeline", "Cohort", "Students", "Scale"],
    unlockDate: "2025-03-01",
    metrics: {
      team: 2
    }
  }
]

// Legacy exports for compatibility
export const completedProjects = labProjects.filter(project => project.status === "completed")
export const allProjects = labProjects
export const featuredProjects = labProjects.slice(0, 3)

// Team member information
export const teamMembers = [
  {
    id: "1",
    name: "Abdirahim Sharif",
    role: "Entrepreneur and Technical Program Manager",
    bio: "Building elegant, user-focused web applications with modern technologies. Passionate about creating meaningful digital experiences.",
    image: "/placeholder.svg?height=300&width=400",
    linkedin: "https://www.linkedin.com/in/abdisharif/",
    portfolio: "https://abdirahim.co/"
  }
]

// Empty array for future content
export const blogPosts = [] 