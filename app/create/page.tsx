import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { StoryGenerator } from "@/components/story/story-generator"
import { FloatingParticles } from "@/components/ui/floating-particles"

export const metadata = {
  title: "Create Story | WordVerse",
  description: "Transform any word into a beautiful, personalized story with AI",
}

export default async function CreatePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <main className="relative min-h-screen">
      <FloatingParticles count={30} />
      <Navbar user={user} />
      
      <div className="pt-28 pb-16 px-4">
        <Suspense fallback={<StoryGeneratorSkeleton />}>
          <StoryGenerator user={user} />
        </Suspense>
      </div>
    </main>
  )
}

function StoryGeneratorSkeleton() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="h-8 w-64 bg-muted rounded-lg animate-pulse mb-8 mx-auto" />
      <div className="glass rounded-2xl p-8">
        <div className="h-12 bg-muted rounded-xl animate-pulse mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="h-12 bg-muted rounded-xl animate-pulse" />
      </div>
    </div>
  )
}
