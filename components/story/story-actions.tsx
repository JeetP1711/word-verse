"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Heart, Share2, Copy, Check, Trash2, Globe, Lock, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface StoryActionsProps {
  storyId: string
  userId?: string
  isOwner: boolean
  initialLiked: boolean
  initialLikesCount: number
  title: string
  content: string
}

export function StoryActions({
  storyId,
  userId,
  isOwner,
  initialLiked,
  initialLikesCount,
  title,
  content,
}: StoryActionsProps) {
  const router = useRouter()
  const [liked, setLiked] = useState(initialLiked)
  const [likesCount, setLikesCount] = useState(initialLikesCount)
  const [isLiking, setIsLiking] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleLike = async () => {
    if (!userId) {
      router.push("/auth/login")
      return
    }

    setIsLiking(true)
    try {
      const supabase = createClient()

      if (liked) {
        await supabase
          .from("likes")
          .delete()
          .eq("user_id", userId)
          .eq("story_id", storyId)
        setLikesCount((prev) => prev - 1)
      } else {
        await supabase
          .from("likes")
          .insert({ user_id: userId, story_id: storyId })
        setLikesCount((prev) => prev + 1)
      }
      setLiked(!liked)
    } catch (error) {
      console.error("Failed to toggle like:", error)
    } finally {
      setIsLiking(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${title}\n\n${content}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title,
        text: content.slice(0, 200) + "...",
        url: window.location.href,
      })
    } else {
      handleCopy()
    }
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this story? This cannot be undone.")) {
      return
    }

    setIsDeleting(true)
    try {
      const supabase = createClient()
      await supabase.from("stories").delete().eq("id", storyId)
      router.push("/library")
    } catch (error) {
      console.error("Failed to delete story:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          onClick={handleLike}
          disabled={isLiking}
          variant={liked ? "default" : "outline"}
          className={`rounded-xl ${liked ? "bg-accent hover:bg-accent/90" : ""}`}
        >
          <Heart className={`w-4 h-4 mr-2 ${liked ? "fill-current" : ""}`} />
          {likesCount} {likesCount === 1 ? "Like" : "Likes"}
        </Button>

        <Button onClick={handleCopy} variant="outline" className="rounded-xl">
          {copied ? (
            <Check className="w-4 h-4 mr-2 text-green-500" />
          ) : (
            <Copy className="w-4 h-4 mr-2" />
          )}
          {copied ? "Copied!" : "Copy"}
        </Button>

        <Button onClick={handleShare} variant="outline" className="rounded-xl">
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>

      {isOwner && (
        <Button
          onClick={handleDelete}
          disabled={isDeleting}
          variant="outline"
          className="rounded-xl text-destructive hover:bg-destructive hover:text-destructive-foreground"
        >
          {isDeleting ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Trash2 className="w-4 h-4 mr-2" />
          )}
          Delete
        </Button>
      )}
    </div>
  )
}
