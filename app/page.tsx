"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { useInView } from "react-intersection-observer"

const AnimatedSection = ({
  children,
  className = "",
  animationType = "fade-up",
}: {
  children: React.ReactNode
  className?: string
  animationType?: "fade-up" | "slide-left" | "slide-right" | "zoom-in" | "rotate-in"
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const getAnimationClasses = () => {
    const base = "transition-all duration-1000 ease-out"
    if (!inView) {
      switch (animationType) {
        case "slide-left":
          return `${base} opacity-0 -translate-x-8 md:-translate-x-12`
        case "slide-right":
          return `${base} opacity-0 translate-x-8 md:translate-x-12`
        case "zoom-in":
          return `${base} opacity-0 scale-90 md:scale-75`
        case "rotate-in":
          return `${base} opacity-0 rotate-6 md:rotate-12 scale-95 md:scale-90`
        default:
          return `${base} opacity-0 translate-y-6 md:translate-y-8`
      }
    }
    return `${base} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-0`
  }

  return (
    <div ref={ref} className={`${getAnimationClasses()} ${className}`}>
      {children}
    </div>
  )
}

const TypewriterText = ({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1))
          setCurrentIndex(currentIndex + 1)
        } else {
          setIsComplete(true)
        }
      },
      delay + currentIndex * 40,
    )

    return () => clearTimeout(timer)
  }, [currentIndex, text, delay])

  return (
    <span className={className}>
      {displayText}
      {!isComplete && <span className="animate-pulse text-purple-400 ml-1">|</span>}
    </span>
  )
}

const InteractiveHeart = () => {
  const [isBeating, setIsBeating] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [showSparkles, setShowSparkles] = useState(false)

  const handleClick = () => {
    setIsBeating(true)
    setClicks((prev) => prev + 1)
    setShowSparkles(true)
    setTimeout(() => {
      setIsBeating(false)
      setShowSparkles(false)
    }, 600)
  }

  return (
    <div className="flex flex-col items-center space-y-4 md:space-y-6 relative py-4">
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-yellow-300 text-sm animate-sparkle"
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${30 + Math.random() * 40}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}
      <button
        onClick={handleClick}
        className={`text-5xl md:text-7xl transition-all duration-300 hover:scale-110 active:scale-95 relative touch-manipulation ${
          isBeating ? "animate-heartbeat" : "animate-gentle-pulse"
        }`}
      >
        💖
        {clicks > 0 && (
          <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-pink-400 text-white text-xs rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center animate-bounce">
            {clicks}
          </div>
        )}
      </button>
      {clicks > 0 && (
        <div className="text-sm md:text-lg text-gray-500 animate-fade-in text-center px-3 py-2 md:px-4 md:py-2 bg-white/20 rounded-full backdrop-blur-sm max-w-xs">
          {clicks === 1 && "Thank you for the love 💕"}
          {clicks === 2 && "You're making me smile 😊"}
          {clicks === 3 && "This means everything 🥺"}
          {clicks >= 4 && "I'm so grateful for you ✨"}
        </div>
      )}
    </div>
  )
}

const AnimatedEmoji = ({ emoji, className = "" }: { emoji: string; className?: string }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`text-6xl md:text-8xl mb-6 md:mb-8 cursor-pointer transition-all duration-300 touch-manipulation ${
        isHovered ? "animate-wiggle scale-125" : "animate-gentle-bounce"
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      {emoji}
    </div>
  )
}

const WordByWordReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [visibleWords, setVisibleWords] = useState(0)
  const words = text.split(" ")

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (visibleWords < words.length) {
          setVisibleWords((prev) => prev + 1)
        }
      },
      delay + visibleWords * 150,
    )

    return () => clearTimeout(timer)
  }, [visibleWords, words.length, delay])

  return (
    <span>
      {words.map((word, index) => (
        <span
          key={index}
          className={`inline-block transition-all duration-500 mr-1 md:mr-2 ${
            index < visibleWords ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  )
}

const PetalAnimation = () => {
  const [showPetals, setShowPetals] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (showPetals) {
      const timer = setTimeout(() => setShowPetals(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [showPetals])

  return (
    <>
      {showPetals && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-fall opacity-80"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                fontSize: `${0.8 + Math.random() * 1}rem`,
              }}
            >
              {["🌸", "🌺", "🌼", "💐", "🌷"][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}
      <button
        onClick={() => setShowPetals(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className={`bg-gradient-to-r from-pink-300 to-rose-300 hover:from-pink-400 hover:to-rose-400 active:scale-95 text-white px-6 py-3 md:px-10 md:py-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-medium text-lg md:text-xl relative overflow-hidden touch-manipulation ${
          isHovered ? "animate-shimmer" : ""
        }`}
      >
        <span className="relative z-10">🌸 Thank you for this</span>
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-slide-shimmer"></div>
        )}
      </button>
    </>
  )
}

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-white/20 z-50">
      <div
        className="h-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}

const InteractiveCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div
      className={`backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-12 lg:p-16 shadow-xl border border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-500 group cursor-pointer relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      {isHovered && (
        <div
          className="absolute inset-0 opacity-10 transition-all duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default function ApologyPage() {
  const [currentSection, setCurrentSection] = useState(0)
  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observers = sectionsRef.current.map((section, index) => {
      if (!section) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setCurrentSection(index)
          }
        },
        { threshold: 0.3 },
      )

      observer.observe(section)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 relative overflow-x-hidden">
      <ScrollProgress />

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-lg md:text-2xl animate-twinkle text-yellow-200"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            ✨
          </div>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full blur-sm opacity-40 animate-morph"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Section 1: Title */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[0] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="zoom-in">
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-light text-gray-700 leading-tight md:leading-relaxed">
              <TypewriterText text="Hi. If you're seeing this... " delay={200} />
              <br className="hidden sm:block" />
              <span className="text-purple-400 font-medium animate-glow">
                <TypewriterText text="thank you" delay={1200} />
              </span>{" "}
              <TypewriterText text="for taking a moment." delay={1800} />
            </h1>

            <div className="pt-4 md:pt-8">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-500 font-light">
                <WordByWordReveal text="I made this for you. 🌸" delay={2500} />
              </p>
            </div>
          </div>

          <div className="animate-bounce-gentle mt-8 md:mt-16">
            <div className="w-2 h-8 md:w-3 md:h-12 bg-gradient-to-b from-purple-300 to-transparent rounded-full mx-auto animate-pulse"></div>
          </div>
        </AnimatedSection>
      </section>

      {/* Section 2: The Truth */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[1] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="slide-left">
          <InteractiveCard className="bg-white/30">
            <AnimatedEmoji emoji="🌼" />

            <div className="space-y-6 md:space-y-8">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-gray-700 leading-tight md:leading-relaxed group-hover:text-purple-600 transition-colors duration-500">
                <WordByWordReveal text="Maybe I disturbed you too much." delay={500} />
                <br className="my-2 md:my-4" />
                <WordByWordReveal text="Maybe I misunderstood things." delay={2000} />
              </h2>

              <div className="pt-4 md:pt-6">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 font-light leading-relaxed">
                  <TypewriterText
                    text="I never meant to make you feel uncomfortable or burdened."
                    delay={3500}
                    className="group-hover:text-purple-500 transition-colors duration-500"
                  />
                </p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex justify-center space-x-4 md:space-x-8">
              {["😔", "💔", "😞"].map((emoji, index) => (
                <div
                  key={index}
                  className="text-3xl md:text-4xl opacity-50 animate-gentle-bounce hover:scale-125 active:scale-110 transition-transform duration-300 cursor-pointer touch-manipulation"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </InteractiveCard>
        </AnimatedSection>
      </section>

      {/* Section 3: How I Feel */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[2] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="slide-right">
          <InteractiveCard className="bg-gradient-to-br from-pink-50/50 to-purple-50/50">
            <InteractiveHeart />

            <div className="space-y-6 md:space-y-8">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-gray-700 leading-tight md:leading-relaxed group-hover:text-pink-600 transition-colors duration-500">
                <WordByWordReveal text="You've always meant a lot to me." delay={500} />
              </h2>

              <div className="pt-4 md:pt-6">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 font-light leading-relaxed">
                  <TypewriterText
                    text="And I just want you to be happy — truly, deeply happy."
                    delay={2000}
                    className="group-hover:text-pink-500 transition-colors duration-500"
                  />
                </p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex justify-center space-x-4 md:space-x-8">
              {["🌟", "✨", "💫"].map((emoji, index) => (
                <div
                  key={index}
                  className="text-3xl md:text-4xl animate-twinkle hover:scale-125 active:scale-110 transition-transform duration-300 cursor-pointer touch-manipulation"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </InteractiveCard>
        </AnimatedSection>
      </section>

      {/* Section 4: My Wish */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[3] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="rotate-in">
          <InteractiveCard className="bg-gradient-to-br from-blue-50/50 to-green-50/50">
            <AnimatedEmoji emoji="🪴" />

            <div className="space-y-6 md:space-y-8">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-gray-700 leading-tight md:leading-relaxed group-hover:text-green-600 transition-colors duration-500">
                <WordByWordReveal text="Whether we talk or not," delay={500} />
                <br className="my-2 md:my-4" />
                <WordByWordReveal text="whether we meet again or drift apart..." delay={2000} />
              </h2>

              <div className="pt-4 md:pt-6">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 font-light leading-relaxed">
                  <TypewriterText
                    text="I'll always be wishing for you to succeed, laugh, and shine."
                    delay={4000}
                    className="group-hover:text-green-500 transition-colors duration-500"
                  />
                </p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex justify-center space-x-3 md:space-x-6">
              {["🌱", "🌿", "🍃", "🌳"].map((emoji, index) => (
                <div
                  key={index}
                  className="text-3xl md:text-4xl animate-gentle-bounce hover:scale-125 active:scale-110 transition-transform duration-300 cursor-pointer touch-manipulation"
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </InteractiveCard>
        </AnimatedSection>
      </section>

      {/* Section 5: The Invitation */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[4] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="zoom-in">
          <InteractiveCard className="bg-gradient-to-br from-yellow-50/50 to-orange-50/50">
            <AnimatedEmoji emoji="✉️" />

            <div className="space-y-6 md:space-y-8">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-gray-700 leading-tight md:leading-relaxed group-hover:text-orange-600 transition-colors duration-500">
                <WordByWordReveal text="And if you ever feel like talking —" delay={500} />
                <br className="my-2 md:my-4" />
                <WordByWordReveal text="even once in a blue moon —" delay={2500} />
              </h2>

              <div className="pt-4 md:pt-6 space-y-4 md:space-y-6">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 font-light leading-relaxed">
                  <TypewriterText
                    text="I'll always be just one message away."
                    delay={4500}
                    className="group-hover:text-orange-500 transition-colors duration-500"
                  />
                </p>

                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 font-light leading-relaxed">
                  <TypewriterText
                    text="No explanations needed. No awkwardness."
                    delay={6000}
                    className="group-hover:text-orange-500 transition-colors duration-500"
                  />
                </p>

                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium animate-glow">
                  <span className="text-purple-500">
                    <TypewriterText text="Just... me, happy to hear from you." delay={7500} />
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex justify-center space-x-3 md:space-x-6">
              {["📱", "💌", "📞", "💬"].map((emoji, index) => (
                <div
                  key={index}
                  className="text-3xl md:text-4xl animate-gentle-bounce cursor-pointer hover:scale-125 active:scale-110 transition-transform duration-300 touch-manipulation"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </InteractiveCard>
        </AnimatedSection>
      </section>

      {/* Final Section: Final Message */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[5] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center max-w-4xl md:max-w-5xl mx-auto" animationType="fade-up">
          <InteractiveCard className="bg-gradient-to-br from-rose-50/50 to-pink-50/50">
            <AnimatedEmoji emoji="💌" />

            <div className="space-y-6 md:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-light text-gray-700 leading-tight md:leading-relaxed group-hover:text-rose-600 transition-colors duration-500">
                <WordByWordReveal text="No matter what, " delay={500} />
                <br className="my-3 md:my-6" />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-medium animate-gradient-shift">
                  <TypewriterText text="I'm rooting for you." delay={2000} />
                </span>
              </h2>
            </div>

            <div className="flex justify-center my-8 md:my-12">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full animate-heartbeat shadow-lg"></div>
            </div>

            <div className="flex justify-center space-x-4 md:space-x-8">
              {["🎉", "🌈", "⭐", "🎊"].map((emoji, index) => (
                <div
                  key={index}
                  className="text-3xl md:text-4xl animate-twinkle hover:scale-125 active:scale-110 transition-transform duration-300 cursor-pointer touch-manipulation"
                  style={{ animationDelay: `${index * 0.4}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </InteractiveCard>
        </AnimatedSection>
      </section>

      {/* Action Buttons */}
      <section
        ref={(el) => {
          if (sectionsRef.current) {
            sectionsRef.current[6] = el
          }
        }}
        className="min-h-screen flex items-center justify-center px-4 md:px-8 py-8 md:py-16 relative"
      >
        <AnimatedSection className="text-center" animationType="zoom-in">
          <div className="space-y-6 md:space-y-8">
            <div className="flex justify-center">
              <PetalAnimation />
            </div>
          </div>

          <div className="mt-12 md:mt-20 text-gray-400 text-base md:text-lg">
            <TypewriterText text="Made with 💝 for someone special" delay={1000} />
          </div>
        </AnimatedSection>
      </section>

      {/* Section indicator - Hidden on mobile for cleaner look */}
      <div className="hidden md:flex fixed right-4 lg:right-8 top-1/2 transform -translate-y-1/2 z-40 flex-col space-y-3 md:space-y-4">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 cursor-pointer ${
              currentSection === index
                ? "bg-purple-400 scale-125 shadow-lg animate-gentle-pulse"
                : "bg-white/30 hover:bg-white/50 hover:scale-110"
            }`}
            onClick={() => {
              if (sectionsRef.current && sectionsRef.current[index]) {
                sectionsRef.current[index]?.scrollIntoView({ behavior: "smooth" })
              }
            }}
          />
        ))}
      </div>
    </div>
  )
}
