import { streamText, convertToModelMessages } from "ai"
import { createClient } from "@/lib/supabase/server"

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { word, mode, tone, length, readingAge, messages } = await req.json()

    if (!word || typeof word !== "string") {
      return Response.json({ error: "Word is required" }, { status: 400 })
    }

    // Build system prompt based on settings
    const lengthGuide = {
      short: "around 300-500 words",
      medium: "around 800-1200 words",
      long: "around 1500-2500 words",
    }[length] || "around 800-1200 words"

    const ageGuide = {
      children: "appropriate for children ages 6-12, using simple vocabulary and themes",
      teen: "appropriate for teenagers, with more complex themes but no explicit content",
      adult: "for adult readers, with sophisticated themes and vocabulary",
    }[readingAge] || "for adult readers"

    const modeDescriptions: Record<string, string> = {
      fantasy: "a fantasy story with magical elements, mythical creatures, and enchanted worlds",
      scifi: "a science fiction story with futuristic technology, space exploration, or advanced civilizations",
      romance: "a romantic story focused on love, relationships, and emotional connections",
      horror: "a horror story with suspense, fear, and supernatural or psychological terror",
      drama: "a dramatic story with deep emotions, complex characters, and meaningful conflicts",
      comedy: "a comedic story with humor, wit, and entertaining situations",
      mystery: "a mystery story with intrigue, clues, and revelations",
      adventure: "an adventure story with exciting journeys, challenges, and discoveries",
    }

    const toneDescriptions: Record<string, string> = {
      emotional: "deeply emotional and touching",
      dark: "dark and atmospheric",
      uplifting: "uplifting and hopeful",
      philosophical: "thought-provoking and philosophical",
      whimsical: "whimsical and playful",
      intense: "intense and gripping",
    }

    const systemPrompt = `You are WordVerse, a master storyteller who creates beautiful, immersive stories from single words.

Your task is to create ${modeDescriptions[mode] || "an engaging story"} inspired by the word "${word}".

The story should be:
- ${lengthGuide}
- ${ageGuide}
- ${toneDescriptions[tone] || "emotionally engaging"}
- Written with vivid prose, compelling characters, and a clear narrative arc
- Immersive and captivating from the first sentence

IMPORTANT FORMATTING RULES:
1. Start with a compelling title on the first line (just the title, no "Title:" prefix)
2. Leave one blank line after the title
3. Begin the story immediately - no author attribution or extra text
4. Use proper paragraph breaks for readability
5. Create a complete story with a beginning, middle, and satisfying ending
6. The word "${word}" should be woven naturally into the narrative, either literally or thematically

Write with the skill of a published author. Make every word count.`

    const result = streamText({
      model: "openai/gpt-5-mini",
      system: systemPrompt,
      messages: messages ? await convertToModelMessages(messages) : [
        { role: "user", content: `Create a story inspired by the word: "${word}"` }
      ],
    })

    // Track generation for rate limiting (optional, non-blocking)
    trackGeneration(word).catch(() => {})

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("[v0] Story generation error:", error)
    
    // Check for AI Gateway verification error
    const errorMessage = error instanceof Error ? error.message : String(error)
    if (errorMessage.includes("credit card") || errorMessage.includes("customer_verification")) {
      return Response.json(
        { 
          error: "AI service requires account verification. Please add a payment method to your Vercel account to use the AI Gateway.",
          code: "VERIFICATION_REQUIRED"
        }, 
        { status: 403 }
      )
    }
    
    return Response.json(
      { error: "Failed to generate story. Please try again." },
      { status: 500 }
    )
  }
}

async function trackGeneration(word: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    await supabase.from("generations").insert({
      word,
      user_id: user?.id || null,
    })
  } catch {
    // Non-critical, silently fail
  }
}
