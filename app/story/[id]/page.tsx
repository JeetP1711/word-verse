import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { FloatingParticles } from "@/components/ui/floating-particles"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, Clock, Eye, Share2, BookOpen } from "lucide-react"
import { StoryActions } from "@/components/story/story-actions"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: story } = await supabase
    .from("stories")
    .select("title, content, word")
    .eq("id", id)
    .single()

  if (!story) {
    return { title: "Story Not Found | WordVerse" }
  }

  return {
    title: `${story.title} | WordVerse`,
    description: story.content.slice(0, 160),
    openGraph: {
      title: story.title,
      description: `A ${story.word}-inspired story on WordVerse`,
    },
  }
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch story with author info
  const { data: story } = await supabase
    .from("stories")
    .select(`
      *,
      profiles:user_id (
        display_name
      )
    `)
    .eq("id", id)
    .single()

  if (!story) {
    notFound()
  }

  // Check if story is private and user is not the owner
  if (!story.is_public && story.user_id !== user?.id) {
    notFound()
  }

  // Increment view count (non-blocking)
  supabase
    .from("stories")
    .update({ views_count: (story.views_count || 0) + 1 })
    .eq("id", id)
    .then(() => {})

  // Check if user has liked this story
  let hasLiked = false
  if (user) {
    const { data: like } = await supabase
      .from("likes")
      .select("id")
      .eq("user_id", user.id)
      .eq("story_id", id)
      .single()
    hasLiked = !!like
  }

  const isOwner = user?.id === story.user_id
  const formattedDate = new Date(story.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <main className="relative min-h-screen">
      <FloatingParticles count={20} />
      <Navbar user={user} />
      
      <div className="pt-28 pb-16 px-4">
        <article className="max-w-3xl mx-auto">
          {/* Back button */}
          <Link href={isOwner ? "/library" : "/explore"} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to {isOwner ? "Library" : "Explore"}
          </Link>

          {/* Story Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-medium capitalize">
                {story.mode}
              </span>
              <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-sm font-medium">
                {story.word}
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary text-muted-foreground text-sm capitalize">
                {story.tone}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              {story.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>
                by {story.profiles?.display_name || "Anonymous"}
              </span>
              <span>{formattedDate}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {story.reading_time} min read
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {story.views_count} views
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4 text-accent" />
                {story.likes_count} likes
              </span>
            </div>
          </header>

          {/* Story Content */}
          <div className="glass rounded-2xl p-8 md:p-12 mb-8">
            <div className="prose-story text-foreground text-lg leading-relaxed">
              {story.content.split("\n\n").map((paragraph: string, i: number) => (
                <p key={i} className="mb-6 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Actions */}
          <StoryActions
            storyId={story.id}
            userId={user?.id}
            isOwner={isOwner}
            initialLiked={hasLiked}
            initialLikesCount={story.likes_count}
            title={story.title}
            content={story.content}
          />

          {/* Related prompt */}
          <div className="glass rounded-2xl p-6 text-center mt-8">
            <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Inspired by this story?
            </h3>
            <p className="text-muted-foreground mb-4">
              Create your own story using the same word or try something new
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href={`/create?word=${encodeURIComponent(story.word)}`}>
                <Button variant="outline" className="rounded-xl">
                  Use &quot;{story.word}&quot;
                </Button>
              </Link>
              <Link href="/create">
                <Button className="rounded-xl bg-primary hover:bg-primary/90">
                  Create New Story
                </Button>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  )
}
