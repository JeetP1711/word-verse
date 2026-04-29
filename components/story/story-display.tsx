"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Heart, 
  Share2, 
  Download, 
  RefreshCw,
  BookOpen,
  Save,
  Check,
  Copy,
  Loader2
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import type { StorySettings } from "./story-generator"

interface StoryDisplayProps {
  content: string
  isStreaming: boolean
  word: string
  settings: StorySettings
  user?: User | null
  onRegenerate: () => void
}

export function StoryDisplay({ 
  content, 
  isStreaming, 
  word, 
  settings, 
  user,
  onRegenerate 
}: StoryDisplayProps) {
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  // Parse title and content
  const lines = content.split("\n")
  const title = lines[0]?.trim() || "Untitled Story"
  const storyContent = lines.slice(1).join("\n").trim()

  // Estimate reading time
  const wordCount = storyContent.split(/\s+/).length
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  const handleSave = async () => {
    if (!user || isStreaming || isSaved) return
    
    setIsSaving(true)
    try {
      const supabase = createClient()
      
      const { error } = await supabase.from("stories").insert({
        user_id: user.id,
        word,
        title,
        content: storyContent,
        mode: settings.mode,
        tone: settings.tone,
        length: settings.length,
        reading_age: settings.readingAge,
        reading_time: readingTime,
        is_public: false,
      })

      if (error) throw error
      setIsSaved(true)
    } catch (error) {
      console.error("Failed to save story:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${title}\n\n${storyContent}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title,
        text: storyContent.slice(0, 200) + "...",
        url: window.location.href,
      })
    } else {
      handleCopy()
    }
  }

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">
                {settings.mode}
              </span>
              <span className="px-2 py-1 rounded-lg bg-accent/10 text-accent text-xs font-medium">
                {word}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              {title}
              {isStreaming && <span className="animate-pulse">...</span>}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {wordCount} words · {readingTime} min read
            </p>
          </div>
          
          {!isStreaming && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onRegenerate}
                className="rounded-xl"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="rounded-xl"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="rounded-xl"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Story Content */}
      <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
        <div className="prose-story text-foreground text-lg leading-relaxed">
          {storyContent.split("\n\n").map((paragraph, i) => (
            <p key={i} className="mb-6 last:mb-0">
              {paragraph}
            </p>
          ))}
          {isStreaming && (
            <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1" />
          )}
        </div>
      </div>

      {/* Footer Actions */}
      {!isStreaming && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6 border-t border-border bg-card/50"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {user ? (
                <Button
                  onClick={handleSave}
                  disabled={isSaving || isSaved}
                  className="rounded-xl"
                  variant={isSaved ? "secondary" : "default"}
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : isSaved ? (
                    <Check className="w-4 h-4 mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {isSaved ? "Saved to Library" : "Save to Library"}
                </Button>
              ) : (
                <Button
                  onClick={() => window.location.href = "/auth/sign-up"}
                  className="rounded-xl"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Sign up to Save
                </Button>
              )}
            </div>
            
            <Button
              onClick={onRegenerate}
              variant="outline"
              className="rounded-xl"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate New Story
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
