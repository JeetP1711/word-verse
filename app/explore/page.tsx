import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { FloatingParticles } from "@/components/ui/floating-particles"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp, Clock, Heart, Compass } from "lucide-react"
import { StoryCard } from "@/components/story/story-card"

export const metadata = {
  title: "Explore | WordVerse",
  description: "Discover stories from the WordVerse community",
}

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; sort?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const params = await searchParams
  const mode = params.mode
  const sort = params.sort || "trending"

  // Build query for public stories
  let query = supabase
    .from("stories")
    .select(`
      *,
      profiles:user_id (
        display_name
      )
    `)
    .eq("is_public", true)

  if (mode) {
    query = query.eq("mode", mode)
  }

  if (sort === "trending") {
    query = query.order("likes_count", { ascending: false })
  } else if (sort === "newest") {
    query = query.order("created_at", { ascending: false })
  } else if (sort === "mostread") {
    query = query.order("views_count", { ascending: false })
  }

  query = query.limit(30)

  const { data: stories } = await query

  const modes = ["fantasy", "scifi", "romance", "horror", "drama", "comedy", "mystery", "adventure"]

  return (
    <main className="relative min-h-screen">
      <FloatingParticles count={20} />
      <Navbar user={user} />
      
      <div className="pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
              <Compass className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Community Stories</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              <span className="gradient-text">Explore Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover amazing stories created by the WordVerse community
            </p>
          </div>

          {/* Filters */}
          <div className="glass rounded-2xl p-4 mb-8">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "trending", label: "Trending", icon: TrendingUp },
                  { value: "newest", label: "Newest", icon: Clock },
                  { value: "mostread", label: "Most Read", icon: Heart },
                ].map((option) => (
                  <Link
                    key={option.value}
                    href={`/explore${mode ? `?mode=${mode}&` : "?"}sort=${option.value}`}
                  >
                    <button
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
                        sort === option.value
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <option.icon className="w-3.5 h-3.5" />
                      {option.label}
                    </button>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
              <span className="text-sm text-muted-foreground">Genre:</span>
              <div className="flex flex-wrap gap-2">
                <Link href={`/explore?sort=${sort}`}>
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
                  <Link key={m} href={`/explore?mode=${m}&sort=${sort}`}>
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
          </div>

          {/* Stories Grid */}
          {stories && stories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} showAuthor />
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Compass className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {mode ? `No ${mode} stories yet` : "No public stories yet"}
              </h3>
              <p className="text-muted-foreground mb-6">
                Be the first to share a story with the community!
              </p>
              <Link href="/create">
                <Button className="rounded-xl bg-primary hover:bg-primary/90">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create & Share
                </Button>
              </Link>
            </div>
          )}

          {/* CTA */}
          {stories && stories.length > 0 && (
            <div className="mt-12 text-center">
              <div className="glass rounded-2xl p-8 inline-block">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Want to share your stories?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Create a story and toggle it to public to share with the community
                </p>
                <Link href="/create">
                  <Button className="rounded-xl bg-primary hover:bg-primary/90 glow-primary">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start Creating
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
