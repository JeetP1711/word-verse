"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookOpen, Sparkles, Mail, ArrowLeft } from "lucide-react"
import { FloatingParticles } from "@/components/ui/floating-particles"

export default function SignUpSuccessPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4">
      <FloatingParticles count={20} />
      
      {/* Background effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md text-center"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="relative">
            <BookOpen className="w-10 h-10 text-primary" />
            <Sparkles className="w-5 h-5 text-accent absolute -top-1 -right-1" />
          </div>
          <span className="text-2xl font-semibold gradient-text">WordVerse</span>
        </Link>

        {/* Success Card */}
        <div className="glass rounded-2xl p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
          >
            <Mail className="w-10 h-10 text-primary" />
          </motion.div>

          <h1 className="text-2xl font-serif font-bold text-foreground mb-4">
            Check Your Email
          </h1>
          
          <p className="text-muted-foreground mb-6">
            We&apos;ve sent you a confirmation email. Please click the link in the email to verify your account and start creating stories.
          </p>

          <div className="space-y-3">
            <Link href="/auth/login">
              <Button className="w-full rounded-xl bg-primary hover:bg-primary/90">
                Go to Sign In
              </Button>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="w-full rounded-xl">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
