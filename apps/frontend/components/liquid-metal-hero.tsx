"use client"

import { useState, useEffect, useRef, useTransition, useCallback } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, Pause } from "lucide-react"

const LOGO_SRC = "/assets/vidyaschool/Logo/vidyaSG_no_.png"

const LiquidMetal = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.LiquidMetal),
  { ssr: false }
)

export default function LiquidMetalHero({ active = true }: { active?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  )
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === "undefined") return true
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    const saved = localStorage.getItem("antigravity_logo_playing")
    return saved !== null ? saved === "true" : true
  })
  const [isInView, setIsInView] = useState(false)
  const [isTabVisible, setIsTabVisible] = useState(true)
  const [isReady, setIsReady] = useState(false)
  const [logoScale, setLogoScale] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches
      ? 0.30
      : 0.40
  )

  // Non-urgent transitions: these state updates are deprioritised so React
  // never blocks the next user input to process them.
  const [, startTransition] = useTransition()

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
      if (event.matches) setIsPlaying(false)
    }
    motionQuery.addEventListener("change", onMotionChange)

    const onVisibilityChange = () =>
      startTransition(() => setIsTabVisible(!document.hidden))
    document.addEventListener("visibilitychange", onVisibilityChange)

    const el = containerRef.current
    let idleHandle: number | ReturnType<typeof setTimeout> | null = null
    // Defer downloading & compiling the heavy WebGL2 shader until near viewport and main thread has an idle slot
    const preloadObserver = el
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              preloadObserver?.disconnect()
              if (typeof window.requestIdleCallback === "function") {
                idleHandle = window.requestIdleCallback(
                  () => startTransition(() => setIsReady(true)),
                  { timeout: 400 }
                )
              } else {
                idleHandle = setTimeout(() => startTransition(() => setIsReady(true)), 160)
              }
            }
          },
          { rootMargin: "0px", threshold: 0.05 }
        )
      : null
    if (el && preloadObserver) preloadObserver.observe(el)

    // Track actual visibility so the WebGL shader pauses (speed=0) when off-screen
    const viewObserver = el
      ? new IntersectionObserver(
          ([entry]) => startTransition(() => setIsInView(entry.isIntersecting)),
          { threshold: 0.1 }
        )
      : null
    if (el && viewObserver) viewObserver.observe(el)

    const mobileQuery = window.matchMedia("(max-width: 639px)")
    const updateScale = () => setLogoScale(mobileQuery.matches ? 0.30 : 0.40)
    mobileQuery.addEventListener("change", updateScale)

    return () => {
      motionQuery.removeEventListener("change", onMotionChange)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      preloadObserver?.disconnect()
      viewObserver?.disconnect()
      mobileQuery.removeEventListener("change", updateScale)
      if (idleHandle !== null) {
        if (typeof window.cancelIdleCallback === "function" && typeof idleHandle === "number") {
          window.cancelIdleCallback(idleHandle)
        } else {
          clearTimeout(idleHandle)
        }
      }
    }
  }, [])

  // Wrapped in startTransition: toggling play is non-urgent — the WebGL
  // re-render should never block the button's visual feedback or next input.
  const togglePlay = useCallback(() => {
    startTransition(() => {
      setIsPlaying((prev) => {
        const next = !prev
        localStorage.setItem("antigravity_logo_playing", String(next))
        return next
      })
    })
  }, [startTransition])

  const shouldAnimate = isReady && isPlaying && isInView && isTabVisible && !reducedMotion && active

  return (
    <div ref={containerRef} className="relative h-full w-full flex items-center justify-center translate-x-0 lg:translate-x-6">
      {/* Background Illustration behind logo */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 flex items-center justify-center">
        <Image
          src="/assets/illustrations/hero_section.webp"
          alt="Hero Illustration"
          fill
          className="object-contain p-2 sm:p-4"
          loading="lazy"
          quality={75}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
        />
      </div>

      {/* Animated shader — mounted once near viewport */}
      {isReady && (
        <div className="absolute inset-0 z-10 translate-y-0 sm:translate-y-4 lg:translate-y-6">
          <LiquidMetal
            width="100%"
            height="100%"
            minPixelRatio={1}
            maxPixelCount={409600}
            image={LOGO_SRC}
            colorBack="#00000000"
            colorTint="#e11d48"
            repetition={1.2}
            softness={0.12}
            shiftRed={0.6}
            shiftBlue={0.0}
            distortion={0.05}
            contour={0.55}
            angle={60}
            speed={shouldAnimate ? 0.35 : 0}
            scale={logoScale}
            fit="contain"
          />
        </div>
      )}

      {!reducedMotion && (
        <div className="absolute bottom-10 right-16 z-10">
          <Button
            variant="outline"
            size="default"
            onClick={togglePlay}
            className="h-8 w-8 rounded-full border-border bg-background/50 p-0 backdrop-blur-xs hover:bg-background"
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-muted-foreground/30" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-muted-foreground/30" />
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
