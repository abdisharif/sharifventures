import Link from "next/link"
import Image from "next/image"
import { Calendar, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { blogPosts } from "@/lib/data"

export default function BlogPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">Blog & News</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Insights, updates, and thought leadership from sharifventures
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 transition-all hover:shadow-md"
              >
                <Link href={`/blog/${post.slug}`} className="group">
                  <div className="aspect-video w-full overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={600}
                      height={340}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center gap-4">
                      <Badge variant="secondary">{post.category}</Badge>
                      <div className="flex items-center text-xs text-slate-500">
                        <Calendar className="mr-1 h-3 w-3" />
                        {post.date}
                      </div>
                    </div>
                    <h2 className="mb-2 text-xl font-bold tracking-tight">{post.title}</h2>
                    <p className="mb-4 flex-1 text-slate-600">{post.excerpt}</p>
                    <div className="flex items-center text-sm text-slate-500">
                      <User className="mr-1 h-4 w-4" />
                      {post.author}
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

