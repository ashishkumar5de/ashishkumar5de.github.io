import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, X, Send, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

const MOCK_RESPONSES: Record<string, string> = {
  "hello": "Hi there! I'm an AI assistant trained on Ashish's resume. How can I help you?",
  "skills": "Ashish specializes in Data Engineering, GCP, Snowflake, Airflow, and GenAI frameworks like Salesforce Agentforce.",
  "projects": "His recent projects include the 'GenAI Data Observability Agent' built with dbt and Gemini.",
  "experience": "He has over 8+ years of experience as a Senior AI Data Engineer, building scalable cloud-native ETL/ELT pipelines and GenAI architectures.",
  "default": "That's an interesting question! I'm just a simple mock bot for now, but Ashish would love to discuss this with you directly via email."
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{role: 'user' | 'bot', content: string}[]>([
    { role: 'bot', content: 'Hi! I am the portfolio AI Copilot. Ask me anything about Ashish\'s experience!' }
  ])
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const handleSend = () => {
    if (!input.trim()) return

    const userMsg = input.trim()
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setInput("")

    // Mock AI response
    setTimeout(() => {
      const lowerInput = userMsg.toLowerCase()
      let response = MOCK_RESPONSES["default"]
      
      for (const key of Object.keys(MOCK_RESPONSES)) {
        if (lowerInput.includes(key) && key !== "default") {
          response = MOCK_RESPONSES[key]
          break
        }
      }

      setMessages(prev => [...prev, { role: 'bot', content: response }])
    }, 600)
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
                  <p className="text-xs text-accent">Online</p>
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
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                      msg.role === 'user'
                        ? 'bg-accent text-accent-foreground rounded-tr-sm'
                        : 'bg-white/5 border border-border/50 text-foreground rounded-tl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border/50 p-4 bg-background">
              <div className="flex items-center gap-2 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about my experience..."
                  className="flex-1 rounded-full border border-border/50 bg-white/5 px-4 py-2 text-sm text-foreground outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                />
                <Button
                  size="icon"
                  onClick={handleSend}
                  className="size-9 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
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
