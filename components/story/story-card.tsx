"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Clock, Eye, Trash2, Share2, Globe, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

interface Story {
  id: string
  word: string
  title: string
  content: string
  mode: string
  tone: string
  reading_time: number
  likes_count: number
  views_count: number
  is_public: boolean
  created_at: string
  user_id?: string
  profiles?: {
    display_name: string | null
  }
}

interface StoryCardProps {
  story: Story
  showActions?: boolean
  showAuthor?: boolean
}

export function StoryCard({ story, showActions, showAuthor }: StoryCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isToggling, setIsToggling] = useState(false)
  const [isPublic, setIsPublic] = useState(story.is_public)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this story?")) return
    
    setIsDeleting(true)
    try {
      const supabase = createClient()
      await supabase.from("stories").delete().eq("id", story.id)
      window.location.reload()
    } catch (error) {
      console.error("Failed to delete story:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleTogglePublic = async () => {
    setIsToggling(true)
    try {
      const supabase = createClient()
      await supabase
        .from("stories")
        .update({ is_public: !isPublic })
        .eq("id", story.id)
      setIsPublic(!isPublic)
    } catch (error) {
      console.error("Failed to toggle visibility:", error)
    } finally {
      setIsToggling(false)
    }
  }

  const excerpt = story.content.slice(0, 150) + (story.content.length > 150 ? "..." : "")
  const formattedDate = new Date(story.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
    >
      {/* Header with gradient */}
      <div className="h-24 bg-gradient-to-br from-primary/30 via-primary/10 to-accent/20 flex items-center justify-center relative">
        <div className="text-center">
          <span className="px-2 py-1 rounded-lg bg-background/50 backdrop-blur-sm text-xs text-muted-foreground">
            {story.mode}
          </span>
          <p className="text-xl font-serif font-bold text-foreground mt-1">
            {story.word}
          </p>
        </div>
        {showActions && (
          <div className="absolute top-2 right-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleTogglePublic}
              disabled={isToggling}
              className="w-8 h-8 rounded-lg bg-background/50 backdrop-blur-sm"
            >
              {isPublic ? (
                <Globe className="w-4 h-4 text-primary" />
              ) : (
                <Lock className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        )}
      </div>

      <div className="p-5">
        <Link href={`/story/${story.id}`}>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {story.title}
          </h3>
        </Link>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {excerpt}
        </p>

        {showAuthor && story.profiles && (
          <p className="text-xs text-muted-foreground mb-3">
            by {story.profiles.display_name || "Anonymous"}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-accent" />
              {story.likes_count}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {story.views_count}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {story.reading_time} min
            </span>
          </div>
          <span>{formattedDate}</span>
        </div>

        {showActions && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
            <Link href={`/story/${story.id}`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full rounded-lg">
                View Story
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              disabled={isDeleting}
              className="rounded-lg text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </motion.article>
  )
}
