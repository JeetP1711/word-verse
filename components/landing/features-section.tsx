"use client"

import { motion } from "framer-motion"
import { 
  Sparkles, 
  Palette, 
  BookOpen, 
  Users, 
  Zap, 
  Shield,
  Heart,
  Globe
} from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Advanced language models craft unique, engaging stories from any single word you provide.",
  },
  {
    icon: Palette,
    title: "Multiple Story Modes",
    description: "Fantasy, Sci-Fi, Romance, Horror, Drama, Comedy - choose your genre and let the magic unfold.",
  },
  {
    icon: BookOpen,
    title: "Personalized Tone",
    description: "From heartfelt emotional tales to thrilling adventures, customize the mood of your story.",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Watch your story come to life in real-time with our streaming generation technology.",
  },
  {
    icon: Heart,
    title: "Save & Favorite",
    description: "Build your personal library of stories. Organize them in collections and revisit anytime.",
  },
  {
    icon: Users,
    title: "Community Explore",
    description: "Discover stories shared by other creators. Get inspired by the WordVerse community.",
  },
  {
    icon: Shield,
    title: "Reading Age Control",
    description: "Content appropriate for all ages. Set reading levels from children to adult.",
  },
  {
    icon: Globe,
    title: "Share Anywhere",
    description: "Share your stories with beautiful formatting. Export or share directly to social media.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function FeaturesSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create, customize, and share beautiful stories
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group p-6 rounded-2xl glass hover:bg-card/80 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
