import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { FloatingParticles } from "@/components/ui/floating-particles"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  Sparkles, 
  Heart, 
  Eye,
  Plus,
  Library,
  Settings,
  LogOut
} from "lucide-react"
import { StoryCard } from "@/components/story/story-card"

export const metadata = {
  title: "Dashboard | WordVerse",
  description: "Your personal storytelling dashboard",
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  // Fetch user stories (latest 6)
  const { data: stories } = await supabase
    .from("stories")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(6)

  // Get story stats
  const { count: totalStories } = await supabase
    .from("stories")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)

  const { data: statsData } = await supabase
    .from("stories")
    .select("likes_count, views_count")
    .eq("user_id", user.id)

  const totalLikes = statsData?.reduce((acc, s) => acc + (s.likes_count || 0), 0) || 0
  const totalViews = statsData?.reduce((acc, s) => acc + (s.views_count || 0), 0) || 0

  const handleSignOut = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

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
                Welcome back, {profile?.display_name || "Storyteller"}
              </h1>
              <p className="text-muted-foreground">
                Your personal storytelling dashboard
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/create">
                <Button className="rounded-xl bg-primary hover:bg-primary/90 glow-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  New Story
                </Button>
              </Link>
              <form action={handleSignOut}>
                <Button variant="outline" className="rounded-xl" type="submit">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalStories || 0}</p>
                  <p className="text-sm text-muted-foreground">Stories Created</p>
                </div>
              </div>
            </div>
            
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalLikes}</p>
                  <p className="text-sm text-muted-foreground">Total Likes</p>
                </div>
              </div>
            </div>
            
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalViews}</p>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Stories */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Recent Stories</h2>
              <Link href="/library" className="text-sm text-primary hover:underline flex items-center gap-1">
                <Library className="w-4 h-4" />
                View All
              </Link>
            </div>

            {stories && stories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stories.map((story) => (
                  <StoryCard key={story.id} story={story} showActions />
                ))}
              </div>
            ) : (
              <div className="glass rounded-2xl p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No stories yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Create your first story and start your storytelling journey!
                </p>
                <Link href="/create">
                  <Button className="rounded-xl bg-primary hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Story
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/create" className="glass rounded-2xl p-6 hover:bg-card/80 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Create Story</p>
                  <p className="text-sm text-muted-foreground">Generate a new story</p>
                </div>
              </div>
            </Link>
            
            <Link href="/library" className="glass rounded-2xl p-6 hover:bg-card/80 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Library className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">My Library</p>
                  <p className="text-sm text-muted-foreground">View all your stories</p>
                </div>
              </div>
            </Link>
            
            <Link href="/explore" className="glass rounded-2xl p-6 hover:bg-card/80 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center group-hover:bg-chart-2/20 transition-colors">
                  <Eye className="w-5 h-5 text-chart-2" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Explore</p>
                  <p className="text-sm text-muted-foreground">Discover community stories</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
