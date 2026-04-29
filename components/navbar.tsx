"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookOpen, Sparkles, Library, Compass } from "lucide-react"
import type { User } from "@supabase/supabase-js"

interface NavbarProps {
  user?: User | null
}

export function Navbar({ user }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <nav className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <BookOpen className="w-8 h-8 text-primary transition-transform group-hover:scale-110" />
            <Sparkles className="w-4 h-4 text-accent absolute -top-1 -right-1 animate-pulse" />
          </div>
          <span className="text-xl font-semibold tracking-tight gradient-text">
            WordVerse
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link 
            href="/create" 
            className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Create
          </Link>
          <Link 
            href="/explore" 
            className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            Explore
          </Link>
          {user && (
            <Link 
              href="/library" 
              className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
            >
              <Library className="w-4 h-4" />
              Library
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <Link href="/dashboard">
              <Button variant="secondary" className="rounded-xl">
                Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/auth/login">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="rounded-xl bg-primary hover:bg-primary/90 glow-primary">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </motion.header>
  )
}
