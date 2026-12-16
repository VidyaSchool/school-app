"use client"

import { useState, useRef, useEffect, useCallback, useMemo } from "react"
import Image from "next/image"
import { Volume2, VolumeX, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface HeroVideoProps {
  src?: string
  className?: string
}

const DEFAULT_YOUTUBE_ID = "i0-L5cNqhX4"
const DEFAULT_YOUTUBE_URL = `https://www.youtube.com/watch?v=${DEFAULT_YOUTUBE_ID}`

function extractYouTubeId(input: string): string {
  const trimmed = input.trim()
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed
  }
  try {
    const url = new URL(trimmed)
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace(/^\/+/, "").split("/")[0] || DEFAULT_YOUTUBE_ID
    }
    const vParam = url.searchParams.get("v")
    if (vParam) return vParam
    const embedMatch = url.pathname.match(/\/(?:embed|shorts|v)\/([a-zA-Z0-9_-]{11})/)
    if (embedMatch?.[1]) return embedMatch[1]
  } catch {
    // Fallback to default video ID if input is not a valid URL
  }
  return DEFAULT_YOUTUBE_ID
}

export function HeroVideo({
  src = DEFAULT_YOUTUBE_URL,
  className,
}: HeroVideoProps) {
  const containerRef = useRef<HTMLElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const isPausedRef = useRef(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [shouldLoadPlayer, setShouldLoadPlayer] = useState(false)
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false)

  const videoId = useMemo(() => extractYouTubeId(src), [src])

  const embedSrc = useMemo(() => {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      controls: "0",
      loop: "1",
      playlist: videoId,
      playsinline: "1",
      rel: "0",
      showinfo: "0",
      iv_load_policy: "3",
      disablekb: "1",
      fs: "0",
      modestbranding: "1",
      enablejsapi: "1",
    })
    return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`
  }, [videoId])

  const sendPlayerCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({
        event: "command",
        func,
        args,
      }),
      "https://www.youtube-nocookie.com"
    )
  }, [])

  // Mount YouTube iframe after page load & idle so video streaming never competes with LCP or initial hydration
  useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | null = null
    let idleId: number | null = null

    const schedulePlayer = () => {
      if (cancelled) return
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(
          () => {
            if (!cancelled) {
              timer = setTimeout(() => {
                if (!cancelled) setShouldLoadPlayer(true)
              }, 300)
            }
          },
          { timeout: 1500 }
        )
      } else {
        timer = setTimeout(() => {
          if (!cancelled) setShouldLoadPlayer(true)
        }, 600)
      }
    }

    if (document.readyState === "complete") {
      schedulePlayer()
    } else {
      window.addEventListener("load", schedulePlayer, { once: true })
    }

    return () => {
      cancelled = true
      window.removeEventListener("load", schedulePlayer)
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId)
      }
      if (timer !== null) clearTimeout(timer)
    }
  }, [])

  // Pause video when container is 100% out of viewport to save resources
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (isPausedRef.current) {
              isPausedRef.current = false
              sendPlayerCommand("playVideo")
              setIsPaused(false)
            }
          } else if (!isPausedRef.current) {
            isPausedRef.current = true
            sendPlayerCommand("pauseVideo")
            setIsPaused(true)
          }
        }
      },
      { threshold: 0 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [sendPlayerCommand])

  const toggleMute = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      const nextMuted = !isMuted
      sendPlayerCommand(nextMuted ? "mute" : "unMute")
      setIsMuted(nextMuted)
      if (isPaused) {
        isPausedRef.current = false
        sendPlayerCommand("playVideo")
        setIsPaused(false)
      }
    },
    [isMuted, isPaused, sendPlayerCommand]
  )

  const scrollToHero = useCallback(() => {
    const heroEl = document.getElementById("hero")
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  // Clicking the container ensures playback resumes if autoplay was delayed or blocked
  const handleContainerClick = useCallback(() => {
    isPausedRef.current = false
    sendPlayerCommand("playVideo")
    setIsPaused(false)
  }, [sendPlayerCommand])

  return (
    <section
      ref={containerRef}
      aria-label="Vidya School Showcase Video"
      onClick={handleContainerClick}
      className={cn(
        "relative w-full h-screen h-[100dvh] min-h-[100dvh] overflow-hidden bg-black select-none -mt-[66px] md:-mt-[72px] z-0",
        className
      )}
    >
      {/* Instant optimized cover poster while YouTube player initializes */}
      {videoId === DEFAULT_YOUTUBE_ID && (
        <Image
          src="/assets/vidyaschool/hero-video-poster.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={70}
          className={cn(
            "pointer-events-none object-cover transition-opacity duration-500",
            isPlayerLoaded ? "opacity-0" : "opacity-100"
          )}
        />
      )}

      {/* Full-screen YouTube Video Player (cover-scaled, interaction-locked to hide YouTube UI) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {shouldLoadPlayer && (
          <iframe
            ref={iframeRef}
            {...({ credentialless: "" } as Record<string, string>)}
            src={embedSrc}
            title="Vidya School Showcase Video"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => {
              setIsPlayerLoaded(true)
              sendPlayerCommand("mute")
              sendPlayerCommand("playVideo")
            }}
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,177.78dvh)] h-[max(100%,56.25vw)] min-w-full min-h-full border-0 transition-opacity duration-500",
              isPlayerLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        )}
      </div>

      {/* Subtle bottom gradient overlay for smooth transition to hero section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />

      {/* Floating Monochrome Mute / Unmute Button (Icon only, Black & White) */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={toggleMute}
          className="rounded-full bg-black/70 hover:bg-black text-white border-white/30 backdrop-blur-md shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          title={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? (
            <VolumeX className="size-5 text-white" />
          ) : (
            <Volume2 className="size-5 text-white" />
          )}
        </Button>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center pointer-events-auto">
        <Button
          type="button"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation()
            scrollToHero()
          }}
          aria-label="Scroll to main content"
          className="group flex flex-col items-center text-white/70 hover:text-white hover:bg-transparent h-auto p-0 cursor-pointer"
        >
          <span className="text-[11px] font-medium tracking-wider uppercase drop-shadow">Scroll</span>
          <ChevronDown className="size-4 animate-bounce mt-1 text-white/70 group-hover:text-white transition-colors" />
        </Button>
      </div>
    </section>
  )
}
