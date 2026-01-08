"use client"

import { useEffect, useState, useRef, Suspense } from "react"
import { useSearchParams } from "next/navigation"

function SearchAnimation() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [displayedText, setDisplayedText] = useState("")
  const [showCursor, setShowCursor] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [showMouse, setShowMouse] = useState(true)
  const [animationPhase, setAnimationPhase] = useState<"moving" | "typing" | "finished" | "question">("moving")
  const searchBoxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (animationPhase === "typing") {
      const cursorInterval = setInterval(() => {
        setShowCursor((prev) => !prev)
      }, 530)
      return () => clearInterval(cursorInterval)
    }
  }, [animationPhase])

  useEffect(() => {
    if (!query || !searchBoxRef.current) return

    const searchBox = searchBoxRef.current.getBoundingClientRect()
    const targetX = searchBox.left + searchBox.width / 2
    const targetY = searchBox.top + searchBox.height / 2

    // Start from top-left
    setCursorPosition({ x: 100, y: 100 })

    setTimeout(() => {
      // Animate to search box
      setCursorPosition({ x: targetX, y: targetY })

      // After movement, start typing
      setTimeout(() => {
        setAnimationPhase("typing")
        setShowMouse(false)
        setShowCursor(true)

        // Typing animation
        let currentIndex = 0
        const typingSpeed = 100

        const typingInterval = setInterval(() => {
          if (currentIndex < query.length) {
            setDisplayedText(query.slice(0, currentIndex + 1))
            currentIndex++
          } else {
            clearInterval(typingInterval)
            setShowCursor(false)
            setAnimationPhase("finished")

            // Show "foi difícil?" message
            setTimeout(() => {
              setAnimationPhase("question")

              // Redirect to Google
              setTimeout(() => {
                window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`
              }, 2000)
            }, 500)
          }
        }, typingSpeed)

        return () => clearInterval(typingInterval)
      }, 1500)
    }, 100)
  }, [query])

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {showMouse && (
        <div
          className="fixed pointer-events-none z-50 transition-all duration-1000 ease-out"
          style={{
            left: `${cursorPosition.x}px`,
            top: `${cursorPosition.y}px`,
            transform: "translate(-4px, -4px)",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5 3L19 12L12 13L9 21L5 3Z"
              fill="currentColor"
              stroke="white"
              strokeWidth="1"
              className="text-foreground"
            />
          </svg>
        </div>
      )}

      {/* Google Logo */}
      <div className="flex justify-center pt-32 pb-8">
        <div className="inline-flex items-baseline gap-0">
          <span className="text-[#4285F4] font-bold text-7xl md:text-8xl">G</span>
          <span className="text-[#EA4335] font-bold text-7xl md:text-8xl">o</span>
          <span className="text-[#FBBC04] font-bold text-7xl md:text-8xl">o</span>
          <span className="text-[#4285F4] font-bold text-7xl md:text-8xl">g</span>
          <span className="text-[#34A853] font-bold text-7xl md:text-8xl">l</span>
          <span className="text-[#EA4335] font-bold text-7xl md:text-8xl">e</span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center px-4">
        <div className="w-full max-w-2xl">
          <div
            ref={searchBoxRef}
            className="relative flex items-center gap-3 px-5 py-3 rounded-full border-2 border-border hover:shadow-lg transition-shadow bg-card"
          >
            <svg className="w-5 h-5 text-muted-foreground flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1 text-foreground text-lg font-normal min-h-[32px] flex items-center">
              {displayedText}
              {showCursor && <span className="inline-block w-0.5 h-6 bg-primary ml-0.5" />}
            </div>
          </div>

          {animationPhase === "question" && (
            <div className="text-center mt-12 animate-in fade-in duration-500">
              <p className="text-2xl md:text-3xl text-muted-foreground font-normal">Foi difícil?</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center">
        <p className="text-xs text-muted-foreground">
          © Permita.me - Este site não tem nenhuma ligação com o Google, uma marca registrada de Google Inc.
        </p>
      </footer>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="inline-flex items-baseline gap-0 animate-pulse">
              <span className="text-[#4285F4] font-bold text-7xl">G</span>
              <span className="text-[#EA4335] font-bold text-7xl">o</span>
              <span className="text-[#FBBC04] font-bold text-7xl">o</span>
              <span className="text-[#4285F4] font-bold text-7xl">g</span>
              <span className="text-[#34A853] font-bold text-7xl">l</span>
              <span className="text-[#EA4335] font-bold text-7xl">e</span>
            </div>
          </div>
        </div>
      }
    >
      <SearchAnimation />
    </Suspense>
  )
}
