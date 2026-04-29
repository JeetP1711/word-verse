"use client"

import { motion } from "framer-motion"
import { 
  Sparkles, 
  Rocket, 
  Heart, 
  Ghost, 
  Drama, 
  Laugh,
  Search,
  Mountain,
  Flame,
  Moon,
  Sun,
  Brain,
  Feather,
  Zap,
  Clock,
  Baby,
  User,
  Users
} from "lucide-react"
import type { StorySettings as StorySettingsType, StoryMode, StoryTone, StoryLength, ReadingAge } from "./story-generator"

interface StorySettingsProps {
  settings: StorySettingsType
  onChange: (settings: StorySettingsType) => void
  disabled?: boolean
}

const modes: { value: StoryMode; label: string; icon: typeof Sparkles }[] = [
  { value: "fantasy", label: "Fantasy", icon: Sparkles },
  { value: "scifi", label: "Sci-Fi", icon: Rocket },
  { value: "romance", label: "Romance", icon: Heart },
  { value: "horror", label: "Horror", icon: Ghost },
  { value: "drama", label: "Drama", icon: Drama },
  { value: "comedy", label: "Comedy", icon: Laugh },
  { value: "mystery", label: "Mystery", icon: Search },
  { value: "adventure", label: "Adventure", icon: Mountain },
]

const tones: { value: StoryTone; label: string; icon: typeof Flame }[] = [
  { value: "emotional", label: "Emotional", icon: Flame },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "uplifting", label: "Uplifting", icon: Sun },
  { value: "philosophical", label: "Philosophical", icon: Brain },
  { value: "whimsical", label: "Whimsical", icon: Feather },
  { value: "intense", label: "Intense", icon: Zap },
]

const lengths: { value: StoryLength; label: string; description: string }[] = [
  { value: "short", label: "Short", description: "~3 min read" },
  { value: "medium", label: "Medium", description: "~6 min read" },
  { value: "long", label: "Long", description: "~12 min read" },
]

const readingAges: { value: ReadingAge; label: string; icon: typeof Baby }[] = [
  { value: "children", label: "Children", icon: Baby },
  { value: "teen", label: "Teen", icon: User },
  { value: "adult", label: "Adult", icon: Users },
]

export function StorySettings({ settings, onChange, disabled }: StorySettingsProps) {
  return (
    <div className="space-y-6">
      {/* Story Mode */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-3 block">
          Story Mode
        </label>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {modes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => onChange({ ...settings, mode: mode.value })}
              disabled={disabled}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                settings.mode === mode.value
                  ? "bg-primary/20 border-primary text-primary border"
                  : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground border"
              } disabled:opacity-50`}
            >
              <mode.icon className="w-5 h-5" />
              <span className="text-xs">{mode.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tone */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-3 block">
          Tone
        </label>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {tones.map((tone) => (
            <button
              key={tone.value}
              onClick={() => onChange({ ...settings, tone: tone.value })}
              disabled={disabled}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                settings.tone === tone.value
                  ? "bg-primary/20 border-primary text-primary border"
                  : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground border"
              } disabled:opacity-50`}
            >
              <tone.icon className="w-5 h-5" />
              <span className="text-xs">{tone.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Length */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-3 block">
          Story Length
        </label>
        <div className="grid grid-cols-3 gap-2">
          {lengths.map((length) => (
            <button
              key={length.value}
              onClick={() => onChange({ ...settings, length: length.value })}
              disabled={disabled}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                settings.length === length.value
                  ? "bg-primary/20 border-primary text-primary border"
                  : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground border"
              } disabled:opacity-50`}
            >
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">{length.label}</span>
              <span className="text-xs opacity-70">{length.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Reading Age */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-3 block">
          Reading Age
        </label>
        <div className="grid grid-cols-3 gap-2">
          {readingAges.map((age) => (
            <button
              key={age.value}
              onClick={() => onChange({ ...settings, readingAge: age.value })}
              disabled={disabled}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl transition-all ${
                settings.readingAge === age.value
                  ? "bg-primary/20 border-primary text-primary border"
                  : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground border"
              } disabled:opacity-50`}
            >
              <age.icon className="w-4 h-4" />
              <span className="text-sm">{age.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
