import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Experience } from "@/components/sections/Experience"
import { Skills } from "@/components/sections/Skills"
import { Projects } from "@/components/sections/Projects"
import { Education } from "@/components/sections/Education"
import { Contact } from "@/components/sections/Contact"
import { Chatbot } from "@/components/common/Chatbot"
import { CustomCursor } from "@/components/common/CustomCursor"

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-background overflow-hidden selection:bg-accent/30">
        <div className="fixed inset-0 z-0 grid-bg opacity-30"></div>
        
        {/* Global Parallax Elements */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/3 left-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-[5%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] mix-blend-screen" />
        </div>
        
        <CustomCursor />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Education />
            <Contact />
            <Chatbot />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
