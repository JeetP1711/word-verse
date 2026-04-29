"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useChat, type UIMessage } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Wand2, 
  Sparkles, 
  Loader2, 
  ChevronDown,
  AlertCircle,
  X
} from "lucide-react"
import { StoryDisplay } from "./story-display"
import { StorySettings } from "./story-settings"
import type { User } from "@supabase/supabase-js"

interface StoryGeneratorProps {
  user?: User | null
}

export type StoryMode = "fantasy" | "scifi" | "romance" | "horror" | "drama" | "comedy" | "mystery" | "adventure"
export type StoryTone = "emotional" | "dark" | "uplifting" | "philosophical" | "whimsical" | "intense"
export type StoryLength = "short" | "medium" | "long"
export type ReadingAge = "children" | "teen" | "adult"

export interface StorySettings {
  mode: StoryMode
  tone: StoryTone
  length: StoryLength
  readingAge: ReadingAge
}

export function StoryGenerator({ user }: StoryGeneratorProps) {
  const searchParams = useSearchParams()
  const initialWord = searchParams.get("word") || ""
  
  const [word, setWord] = useState(initialWord)
  const [settings, setSettings] = useState<StorySettings>({
    mode: "fantasy",
    tone: "emotional",
    length: "medium",
    readingAge: "adult",
  })
  const [showSettings, setShowSettings] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedStory, setGeneratedStory] = useState<{
    title: string
    content: string
    word: string
    settings: StorySettings
  } | null>(null)

  const { messages, sendMessage, status, setMessages } = useChat({
    onError: (err) => {
      console.error("[v0] Chat error:", err)
      if (err.message.includes("credit card") || err.message.includes("verification")) {
        setError("The AI service requires account verification. Please add a payment method to your Vercel account.")
      } else {
        setError("Something went wrong generating your story. Please try again.")
      }
    },
    transport: new DefaultChatTransport({
      api: "/api/generate-story",
      prepareSendMessagesRequest: ({ messages }) => ({
        body: {
          word,
          mode: settings.mode,
          tone: settings.tone,
          length: settings.length,
          readingAge: settings.readingAge,
          messages,
        },
      }),
    }),
  })

  const isGenerating = status === "streaming" || status === "submitted"

  // Extract story from messages
  useEffect(() => {
    if (messages.length > 0 && status === "ready") {
      const lastMessage = messages[messages.length - 1]
      if (lastMessage.role === "assistant") {
        const text = getUIMessageText(lastMessage)
        if (text) {
          const lines = text.split("\n")
          const title = lines[0]?.trim() || "Untitled Story"
          const content = lines.slice(1).join("\n").trim()
          
          setGeneratedStory({
            title,
            content,
            word,
            settings,
          })
        }
      }
    }
  }, [messages, status, word, settings])

  // Get streaming content
  const streamingContent = messages.length > 0 && isGenerating
    ? getUIMessageText(messages[messages.length - 1])
    : null

  const handleGenerate = () => {
    if (!word.trim()) return
    setMessages([])
    setGeneratedStory(null)
    setError(null)
    sendMessage({ text: `Create a story inspired by the word: "${word}"` })
  }

  const handleRegenerate = () => {
    if (!word.trim()) return
    setMessages([])
    setGeneratedStory(null)
    setError(null)
    sendMessage({ text: `Create a different story inspired by the word: "${word}"` })
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
          <span className="gradient-text">Create Your Story</span>
        </h1>
        <p className="text-muted-foreground">
          Enter a word and watch the magic unfold
        </p>
      </motion.div>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass rounded-2xl p-6 md:p-8 mb-8"
      >
        {/* Word Input */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 relative">
            <Wand2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter your word..."
              value={word}
              onChange={(e) => setWord(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !isGenerating && handleGenerate()}
              disabled={isGenerating}
              className="pl-12 pr-4 py-6 text-lg bg-secondary/50 border-border focus:border-primary rounded-xl"
            />
          </div>
          <Button
            onClick={handleGenerate}
            disabled={!word.trim() || isGenerating}
            size="lg"
            className="rounded-xl px-6 py-6 bg-primary hover:bg-primary/90 glow-primary transition-all hover:scale-105 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate
              </>
            )}
          </Button>
        </div>

        {/* Settings Toggle */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto"
        >
          Customize your story
          <ChevronDown className={`w-4 h-4 transition-transform ${showSettings ? "rotate-180" : ""}`} />
        </button>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6">
                <StorySettings 
                  settings={settings} 
                  onChange={setSettings}
                  disabled={isGenerating}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass rounded-2xl p-6 mb-8 border border-red-500/30 bg-red-500/10"
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-400 mb-1">Generation Error</h3>
                <p className="text-muted-foreground text-sm">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Story Display */}
      <AnimatePresence mode="wait">
        {(streamingContent || generatedStory) && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <StoryDisplay
              content={streamingContent || `${generatedStory?.title}\n\n${generatedStory?.content}`}
              isStreaming={isGenerating}
              word={word}
              settings={settings}
              user={user}
              onRegenerate={handleRegenerate}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function getUIMessageText(msg: UIMessage): string {
  if (!msg.parts || !Array.isArray(msg.parts)) return ""
  return msg.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")
}
