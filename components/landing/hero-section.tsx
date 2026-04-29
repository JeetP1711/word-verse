"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Sparkles, Wand2 } from "lucide-react"
import Link from "next/link"

const exampleWords = ["Dream", "Whisper", "Journey", "Ember", "Horizon", "Mystery", "Wonder"]

export function HeroSection() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [displayedWord, setDisplayedWord] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [inputWord, setInputWord] = useState("")

  useEffect(() => {
    const word = exampleWords[currentWordIndex]
    
    if (isTyping) {
      if (displayedWord.length < word.length) {
        const timeout = setTimeout(() => {
          setDisplayedWord(word.slice(0, displayedWord.length + 1))
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
        return () => clearTimeout(timeout)
      }
    } else {
      if (displayedWord.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedWord(displayedWord.slice(0, -1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        setCurrentWordIndex((prev) => (prev + 1) % exampleWords.length)
        setIsTyping(true)
      }
    }
  }, [displayedWord, isTyping, currentWordIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">AI-Powered Storytelling</span>
          </motion.div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-6">
            <span className="text-foreground">One Word.</span>
            <br />
            <span className="gradient-text glow-text">Infinite Stories.</span>
          </h1>

          {/* Typewriter effect */}
          <div className="h-20 flex items-center justify-center mb-8">
            <p className="text-2xl md:text-3xl text-muted-foreground">
              Transform{" "}
              <span className="text-primary font-semibold typewriter-cursor">
                {displayedWord}
              </span>
              {" "}into magic
            </p>
          </div>

          {/* CTA Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-xl mx-auto mb-8"
          >
            <div className="relative flex items-center gap-3 p-2 rounded-2xl glass">
              <div className="flex-1 relative">
                <Wand2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter any word..."
                  value={inputWord}
                  onChange={(e) => setInputWord(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
                />
              </div>
              <Link href={inputWord ? `/create?word=${encodeURIComponent(inputWord)}` : "/create"}>
                <Button 
                  size="lg" 
                  className="rounded-xl px-6 py-6 bg-primary hover:bg-primary/90 glow-primary transition-all hover:scale-105"
                >
                  Generate Story
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Quick start words */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span className="text-sm text-muted-foreground">Try:</span>
            {["Serenity", "Adventure", "Love", "Mystery", "Hope"].map((word) => (
              <Link key={word} href={`/create?word=${encodeURIComponent(word)}`}>
                <button className="px-4 py-2 rounded-xl text-sm glass hover:bg-primary/10 transition-all hover:scale-105 text-muted-foreground hover:text-foreground">
                  {word}
                </button>
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
