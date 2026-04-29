"use client"

import { motion } from "framer-motion"
import { Heart, Clock, Sparkles } from "lucide-react"

const showcaseStories = [
  {
    word: "Whisper",
    title: "The Last Whisper of the Wind",
    excerpt: "In the forgotten valleys of Eldoria, where ancient trees held secrets older than time itself, a young girl named Luna discovered she could hear the whispers of the wind...",
    mode: "Fantasy",
    likes: 1247,
    readTime: 5,
  },
  {
    word: "Ember",
    title: "Embers of a Dying Sun",
    excerpt: "Commander Sara Chen stared at the viewport as the last star in Sector 7 began its final collapse. Humanity had three days to evacuate, but the ships could only save half...",
    mode: "Sci-Fi",
    likes: 892,
    readTime: 8,
  },
  {
    word: "Reunion",
    title: "Coffee at the Corner Cafe",
    excerpt: "Twenty years had passed since Sarah last saw him. The cafe hadn&apos;t changed - same worn leather seats, same smell of fresh roasted beans. But they had. God, how they had changed...",
    mode: "Romance",
    likes: 2103,
    readTime: 6,
  },
]

export function StoryShowcase() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            <span className="gradient-text">Stories That Inspire</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what others have created with just a single word
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {showcaseStories.map((story, index) => (
            <motion.article
              key={story.word}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl glass overflow-hidden hover:scale-[1.02] transition-all duration-300"
            >
              {/* Gradient header */}
              <div className="h-32 bg-gradient-to-br from-primary/30 via-primary/10 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/50 backdrop-blur-sm text-xs text-muted-foreground mb-2">
                    <Sparkles className="w-3 h-3" />
                    {story.mode}
                  </div>
                  <p className="text-3xl font-serif font-bold text-foreground">
                    {story.word}
                  </p>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {story.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4 text-accent" />
                      {story.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {story.readTime} min
                    </span>
                  </div>
                  <button className="text-primary hover:underline">
                    Read more
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
