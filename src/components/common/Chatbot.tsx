import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, X, Send, Sparkles, Loader2 } from "lucide-react"
import { GoogleGenAI } from "@google/genai"

import { Button } from "@/components/ui/button"
import { profile } from "@/data/profile"
import { skillGroups } from "@/data/skills"

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || "dummy",
})

const SYSTEM_INSTRUCTION = `
You are the AI Copilot for Ashish Kumar's portfolio website. 
You act as a helpful recruiter assistant, answering questions about Ashish's experience, skills, and projects based on his resume.

Profile:
- Name: ${profile.name}
- Title: ${profile.title}
- Summary: ${profile.summary}
- Skills: ${skillGroups.map((s: any) => s.category + ": " + s.skills.join(", ")).join("; ")}

Guidelines:
- Keep answers concise (1-3 sentences maximum).
- Be polite and professional.
- Do not make up information that isn't provided above.
- If asked something unrelated, politely steer the conversation back to Ashish's professional background.
`

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{role: 'user' | 'model', content: string}[]>([
    { role: 'model', content: "Hi! I am the portfolio AI Copilot. Ask me anything about Ashish's experience!" }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return
    
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      setError("Please configure VITE_GEMINI_API_KEY in .env.local to use the real AI.")
      return
    }

    const userMsg = input.trim()
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setInput("")
    setIsLoading(true)
    setError(null)

    try {
      // Build conversation history for context
      const contents = messages.slice(1).map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))
      
      contents.push({ role: 'user', parts: [{ text: userMsg }] })

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.3,
        }
      })

      if (response.text) {
        setMessages(prev => [...prev, { role: 'model', content: response.text || "" }])
      }
    } catch (err: any) {
      console.error("Gemini API Error:", err)
      setError("Failed to connect to the AI. Please check your API key.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-[0_0_20px_rgba(0,255,255,0.4)] ${isOpen ? 'hidden' : 'flex'}`}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-accent blur-md"
        />
        <Sparkles className="relative z-10 size-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 flex h-[450px] w-[350px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-accent/20 bg-background/95 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.15)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/50 bg-accent/5 p-4">
              <div className="flex items-center gap-2">
                <div className="grid size-8 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Bot className="size-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">AI Copilot</h3>
                  <p className="text-xs text-accent">Powered by Gemini</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-white/5 hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                      msg.role === 'user'
                        ? 'bg-accent text-accent-foreground rounded-tr-sm'
                        : 'bg-white/5 border border-border/50 text-foreground rounded-tl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-border/50 text-foreground rounded-2xl rounded-tl-sm px-4 py-2 text-sm flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin text-accent" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}
              {error && (
                <div className="flex justify-center mt-2">
                  <span className="text-xs text-red-400 bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20">
                    {error}
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border/50 p-4 bg-background">
              <div className="flex items-center gap-2 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value)
                    setError(null)
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about my experience..."
                  disabled={isLoading}
                  className="flex-1 rounded-full border border-border/50 bg-white/5 px-4 py-2 text-sm text-foreground outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all disabled:opacity-50"
                />
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={isLoading}
                  className="size-9 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50"
                >
                  <Send className="size-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
