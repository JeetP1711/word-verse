import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { FloatingParticles } from "@/components/ui/floating-particles"
import { Button } from "@/components/ui/button"
import { Plus, Sparkles, BookOpen, Filter } from "lucide-react"
import { StoryCard } from "@/components/story/story-card"

export const metadata = {
  title: "My Library | WordVerse",
  description: "Your collection of stories",
}

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; sort?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const params = await searchParams
  const mode = params.mode
  const sort = params.sort || "newest"

  // Build query
  let query = supabase
    .from("stories")
    .select("*")
    .eq("user_id", user.id)

  if (mode) {
    query = query.eq("mode", mode)
  }

  if (sort === "newest") {
    query = query.order("created_at", { ascending: false })
  } else if (sort === "popular") {
    query = query.order("likes_count", { ascending: false })
  } else if (sort === "oldest") {
    query = query.order("created_at", { ascending: true })
  }

  const { data: stories } = await query

  const modes = ["fantasy", "scifi", "romance", "horror", "drama", "comedy", "mystery", "adventure"]

  return (
    <main className="relative min-h-screen">
      <FloatingParticles count={20} />
      <Navbar user={user} />
      
      <div className="pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-serif font-bold text-foreground mb-1">
                <span className="gradient-text">My Library</span>
              </h1>
              <p className="text-muted-foreground">
                {stories?.length || 0} stories in your collection
              </p>
            </div>
            <Link href="/create">
              <Button className="rounded-xl bg-primary hover:bg-primary/90 glow-primary">
                <Plus className="w-4 h-4 mr-2" />
                New Story
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <div className="glass rounded-2xl p-4 mb-8">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="w-4 h-4" />
                <span>Filter:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/library">
                  <button
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      !mode
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    All
                  </button>
                </Link>
                {modes.map((m) => (
                  <Link key={m} href={`/library?mode=${m}${sort !== "newest" ? `&sort=${sort}` : ""}`}>
                    <button
                      className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                        mode === m
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {m}
                    </button>
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
              <span className="text-sm text-muted-foreground">Sort:</span>
              <div className="flex gap-2">
                {[
                  { value: "newest", label: "Newest" },
                  { value: "oldest", label: "Oldest" },
                  { value: "popular", label: "Most Popular" },
                ].map((option) => (
                  <Link
                    key={option.value}
                    href={`/library${mode ? `?mode=${mode}&` : "?"}sort=${option.value}`}
                  >
                    <button
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        sort === option.value
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {option.label}
                    </button>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Stories Grid */}
          {stories && stories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} showActions />
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {mode ? `No ${mode} stories yet` : "Your library is empty"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {mode
                  ? `Create your first ${mode} story!`
                  : "Start creating stories to build your collection"}
              </p>
              <Link href="/create">
                <Button className="rounded-xl bg-primary hover:bg-primary/90">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create Story
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
