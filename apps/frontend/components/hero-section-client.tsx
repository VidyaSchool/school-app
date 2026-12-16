"use client"

import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

function HeroStaticIllustration() {
  return (
    <div className="relative h-full w-full flex items-center justify-center translate-x-0 lg:translate-x-6">
      <div className="absolute inset-0 pointer-events-none select-none z-0 flex items-center justify-center">
        <Image
          src="/assets/illustrations/hero_section.webp"
          alt="Hero Illustration"
          fill
          className="object-contain p-2 sm:p-4"
          loading="eager"
          fetchPriority="low"
          quality={75}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
        />
      </div>
    </div>
  )
}

const LiquidMetalHero = dynamic(() => import("@/components/liquid-metal-hero"), {
  ssr: false,
  loading: () => <HeroStaticIllustration />,
})

export interface HeroSlide {
  id: string | number
  type: "default" | "image"
  badge?: string
  title: string
  description: string
  primaryCta: {
    text: string
    href: string
  }
  secondaryCta?: {
    text: string
    href: string
  }
  imageUrl?: string
  targetAudienceLabel?: string
}

// Initial hero slide (Slide 0) — exact original content and layout
const DEFAULT_HERO_SLIDE: HeroSlide = {
  id: "hero-default",
  type: "default",
  title: "Empowering Minds, Shaping Futures",
  description:
    "Welcome to VidyaSchool, where academic excellence meets holistic development. Discover our wings, modern labs, arts programs, and vibrant student community.",
  primaryCta: {
    text: "Mandatory Public Disclosure",
    href: "/docs/compliance/mandatory-disclosure",
  },
}

interface ApiSliderImage {
  id: number
  url: string
  title: string
  description?: string
  badge?: string
  link?: string
  cta_text?: string
  enabled?: boolean
  target_audience?: string
  target_classes?: string
}

const STATIC_FALLBACK_IMAGES: ApiSliderImage[] = [
  {
    id: 1,
    url: "/assets/vidyaschool/vidyaschool_student-01.jpg",
    title: "Vidya is Now Online",
    description: "Access digital classroom resources, attendance, fee portals, and academic progress reports all in one connected platform.",
    cta_text: "Student Portal",
    link: "/login",
    enabled: true,
    target_audience: "all",
  },
  {
    id: 3,
    url: "/assets/vidyaschool/vidyaschool_student-02.jpg",
    title: "Our Students",
    description: "Fostering academic excellence, creative expression, and collaborative growth in a nurturing learning community.",
    cta_text: "View Gallery",
    link: "/gallery",
    enabled: true,
    target_audience: "all",
  },
  {
    id: 5,
    url: "/assets/vidyaschool/vidyaschool_student-03.jpg",
    title: "Our Students",
    description: "Hands-on learning, modern science & computer labs, and passionate mentorship preparing students for global success.",
    cta_text: "Explore Academics",
    link: "#about",
    enabled: true,
    target_audience: "all",
  },
  {
    id: 6,
    url: "/assets/vidyaschool/vidyaschool_student-04.jpg",
    title: "Our Students",
    description: "Vibrant campus life with athletics, performing arts, robotics, and community initiatives shaping well-rounded individuals.",
    cta_text: "Our School",
    link: "#students",
    enabled: true,
    target_audience: "all",
  },
]

// Fetch slider images via same-origin cached endpoint (falls back to static defaults with zero 5xx console errors)
async function fetchSliderImages(): Promise<ApiSliderImage[]> {
  try {
    const res = await fetch("/api/slider-images?role=all", {
      headers: { Accept: "application/json" },
    })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) {
        const filtered = data.filter((item: ApiSliderImage) => item.enabled !== false && item.url)
        if (filtered.length > 0) return filtered
      }
    }
  } catch {
    // Offline or network error — fallback to built-in defaults
  }

  return STATIC_FALLBACK_IMAGES
}

function buildSlideFromApi(item: ApiSliderImage, index: number): HeroSlide {
  const lowerTitle = (item.title || "").toLowerCase()
  const target = item.target_audience || "all"

  let title = item.title?.trim() || "Excellence in Education"
  let description =
    "Empowering students with quality education, modern facilities, and a supportive community dedicated to excellence."
  let primaryCta = { text: "Explore Campus", href: "#students" }
  let secondaryCta = { text: "Mandatory Public Disclosure", href: "/docs/compliance/mandatory-disclosure" }

  if (lowerTitle.includes("online")) {
    title = "Vidya is Now Online"
    description =
      "Access digital classroom resources, attendance, fee portals, and academic progress reports all in one connected platform."
    primaryCta = { text: "Student Portal", href: "/login" }
    secondaryCta = { text: "Mandatory Public Disclosure", href: "/docs/compliance/mandatory-disclosure" }
  } else if (lowerTitle.includes("leader") || lowerTitle.includes("future")) {
    description =
      "Developing ethical leadership, creative thinking, and innovation in every child for tomorrow's challenges."
    primaryCta = { text: "About VidyaSchool", href: "#about" }
  } else if (lowerTitle.includes("excellence")) {
    description =
      "A rigorous, inspiring curriculum supported by modern laboratories, arts programs, and dedicated mentorship."
    primaryCta = { text: "Explore Academics", href: "#about" }
  } else if (target === "students" || lowerTitle.includes("student")) {
    const studentDescriptions = [
      "Fostering academic excellence, creative expression, and collaborative growth in a nurturing learning community.",
      "Hands-on learning, modern science & computer labs, and passionate mentorship preparing students for global success.",
      "Vibrant campus life with athletics, performing arts, robotics, and community initiatives shaping well-rounded individuals.",
    ]
    description = studentDescriptions[index % studentDescriptions.length]
    primaryCta = { text: "View Gallery", href: "/gallery" }
  } else if (target === "teachers") {
    description =
      "Passionate, highly qualified educators committed to guiding every child toward their fullest academic and personal potential."
    primaryCta = { text: "Meet Our Team", href: "#principal" }
  }

  const ctaText = item.cta_text || primaryCta.text
  const isGalleryCta = ctaText.toLowerCase().includes("gallery")
  const href = isGalleryCta ? "/gallery" : (item.link || primaryCta.href)

  return {
    id: item.id,
    type: "image",
    title: item.title?.trim() || title,
    description: item.description || description,
    primaryCta: {
      text: ctaText,
      href: href,
    },
    secondaryCta,
    imageUrl: item.url,
  }
}

const INITIAL_SLIDES: HeroSlide[] = [
  DEFAULT_HERO_SLIDE,
  ...STATIC_FALLBACK_IMAGES.map((item, idx) => buildSlideFromApi(item, idx)),
]

export interface HeroSectionProps {
  offsetHeader?: boolean
  className?: string
}

export function HeroSection({ offsetHeader = true, className }: HeroSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null)
  // Slider state
  const [slides, setSlides] = useState<HeroSlide[]>(INITIAL_SLIDES)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [displayIndex, setDisplayIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [isInView, setIsInView] = useState(true)
  const [hasApproached, setHasApproached] = useState(true)
  const [, setIsAllLoaded] = useState(false)

  // Touch swipe tracking
  const touchStartRef = useRef<number | null>(null)
  const touchEndRef = useRef<number | null>(null)

  // Track section proximity and visibility
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const approachObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasApproached(true)
          approachObserver.disconnect()
        }
      },
      { rootMargin: "150px 0px", threshold: 0 }
    )
    approachObserver.observe(el)

    const viewObserver = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    )
    viewObserver.observe(el)

    return () => {
      approachObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [])

  // Fetch live slider images only once the hero approaches the viewport
  useEffect(() => {
    if (!hasApproached) return
    let isCancelled = false

    const scheduleBackground =
      typeof window !== "undefined" && "requestIdleCallback" in window
        ? window.requestIdleCallback
        : (cb: () => void) => setTimeout(cb, 300)

    const handle = scheduleBackground(async () => {
      if (isCancelled) return

      const apiItems = await fetchSliderImages()
      if (isCancelled || !apiItems || apiItems.length === 0) return

      const candidateSlides = apiItems.map((item, idx) => buildSlideFromApi(item, idx))
      if (candidateSlides.length === 0 || isCancelled) return

      setSlides([DEFAULT_HERO_SLIDE, ...candidateSlides])

      if (!isCancelled) {
        setIsAllLoaded(true)
      }
    })

    return () => {
      isCancelled = true
      if (typeof window !== "undefined" && "cancelIdleCallback" in window && typeof handle === "number") {
        window.cancelIdleCallback(handle)
      }
    }
  }, [hasApproached])

  // Right-to-left navigation: move to next slide
  const goToNext = useCallback(() => {
    if (slides.length <= 1) return
    setIsTransitioning(true)
    setDisplayIndex((prev) => {
      const next = prev + 1
      setCurrentSlideIndex(next % slides.length)
      return next
    })
  }, [slides.length])

  // Move to previous slide
  const goToPrev = useCallback(() => {
    if (slides.length <= 1) return
    setIsTransitioning(true)
    setDisplayIndex((prev) => {
      if (prev <= 0) {
        setCurrentSlideIndex(slides.length - 1)
        return slides.length - 1
      }
      const next = prev - 1
      setCurrentSlideIndex(next)
      return next
    })
  }, [slides.length])

  // Handle seamless infinite right-to-left loop on track transition end
  const handleTransitionEnd = () => {
    if (displayIndex >= slides.length) {
      // Instantly snap to slide 0 without reverse animation
      setIsTransitioning(false)
      setDisplayIndex(0)
      setCurrentSlideIndex(0)
    }
  }

  // Re-enable transitions on the frame after an instant reset
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        setIsTransitioning(true)
      })
      return () => cancelAnimationFrame(raf)
    }
  }, [isTransitioning])

  // Right-to-left continuous autoplay loop (runs only when visible and not hovered)
  useEffect(() => {
    if (slides.length <= 1 || isHovered || !isInView) return

    const interval = setInterval(() => {
      if (!document.hidden) {
        goToNext()
      }
    }, 6000)

    return () => clearInterval(interval)
  }, [slides.length, isHovered, isInView, goToNext])

  // Keyboard arrow navigation (active when hero is in view)
  useEffect(() => {
    if (!isInView || slides.length <= 1) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev()
      else if (e.key === "ArrowRight") goToNext()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isInView, slides.length, goToPrev, goToNext])

  // Mobile swipe handling
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.targetTouches[0].clientX
    touchEndRef.current = null
  }

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndRef.current = e.targetTouches[0].clientX
  }

  const onTouchEnd = () => {
    if (touchStartRef.current === null || touchEndRef.current === null) return
    const diff = touchStartRef.current - touchEndRef.current
    if (Math.abs(diff) > 40) {
      if (diff > 0) goToNext()
      else goToPrev()
    }
    touchStartRef.current = null
    touchEndRef.current = null
  }

  // Build the track: only mount offscreen carousel slides once hero approaches viewport
  const trackSlides =
    !hasApproached
      ? [slides[0]]
      : slides.length > 1
        ? [...slides, slides[0]]
        : slides

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Welcome to VidyaSchool"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative flex min-h-screen lg:h-[100dvh] lg:min-h-[100dvh] w-full flex-col justify-center items-center overflow-x-clip pb-4 sm:pb-6 lg:pb-0",
        offsetHeader ? "-mt-[66px] md:-mt-[72px] pt-[76px] sm:pt-[82px] lg:pt-[72px]" : "pt-16 sm:pt-20 lg:pt-24",
        className
      )}
    >

      {/* Full Width Hero Carousel Track Container */}
      <div className="relative z-10 mx-auto max-w-[1480px] w-full px-2 sm:px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center select-none">
        <div className="relative w-full flex items-center">
          {/* Carousel Viewport: strictly overflow-hidden with zero horizontal padding so adjacent slides are 100% clipped */}
          <div
            className="relative w-full overflow-hidden flex items-center"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
          {/* Sliding Track: moves right-to-left across all slides */}
          <div
            className="flex w-full h-full items-center"
            style={{
              transform: `translate3d(-${displayIndex * 100}%, 0, 0)`,
              transition: isTransitioning ? "transform 750ms cubic-bezier(0.25, 1, 0.5, 1)" : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {trackSlides.map((slide, idx) => {
              const isSlide0 = idx === 0
              const isClone0 = idx === slides.length && slides.length > 1

              return (
                <div
                  key={idx}
                  className="w-full min-w-full max-w-full h-full shrink-0 flex items-center justify-center relative overflow-hidden px-1 lg:px-0"
                  style={{ width: "100%", flex: "0 0 100%" }}
                >
                {/* ── Slide 0: The original hero section exactly as it was ── */}
                {isSlide0 ? (
                  <div className="grid w-full h-full grid-cols-1 items-center gap-8 py-6 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16 max-w-[1380px] mx-auto pb-4 lg:pb-16">
                    <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6 px-4 sm:px-6 lg:px-0 lg:pl-10 xl:pl-12">
                      <div className="space-y-3 text-center sm:space-y-5 lg:space-y-6 lg:text-left">
                        <h1 className="text-[clamp(1.75rem,5vw+0.75rem,4.5rem)] tracking-tight text-foreground leading-[1.08] text-balance">
                          Empowering Minds, Shaping Futures
                        </h1>

                        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg lg:mx-0">
                          Welcome to VidyaSchool, where academic excellence meets holistic development. Discover our wings, modern labs, arts programs, and vibrant student community.
                        </p>

                        <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                          <Button asChild variant="default" size="md" className="w-full sm:w-auto">
                            <Link href="/docs/compliance/mandatory-disclosure">
                              <span>Mandatory Public Disclosure</span>
                              <ArrowRight className="size-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* LiquidMetalHero right column — mount WebGL shader once near viewport */}
                    <div className="order-1 relative aspect-square sm:aspect-[4/3] min-h-[280px] sm:min-h-[380px] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-[75dvh] flex items-center justify-center">
                      {hasApproached ? (
                        <LiquidMetalHero active={currentSlideIndex === 0} />
                      ) : (
                        <HeroStaticIllustration />
                      )}
                    </div>
                  </div>
                ) : isClone0 ? (
                  /* Clone of slide 0 at end of track for seamless right-to-left loop */
                  <div className="grid w-full h-full grid-cols-1 items-center gap-8 py-6 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16 max-w-[1380px] mx-auto pb-4 lg:pb-16">
                    <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6 px-4 sm:px-6 lg:px-0 lg:pl-10 xl:pl-12">
                      <div className="space-y-3 text-center sm:space-y-5 lg:space-y-6 lg:text-left">
                        <h1 className="text-[clamp(1.75rem,5vw+0.75rem,4.5rem)] tracking-tight text-foreground leading-[1.08] text-balance">
                          Empowering Minds, Shaping Futures
                        </h1>

                        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg lg:mx-0">
                          Welcome to VidyaSchool, where academic excellence meets holistic development. Discover our wings, modern labs, arts programs, and vibrant student community.
                        </p>

                        <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                          <Button asChild variant="default" size="md" className="w-full sm:w-auto">
                            <Link href="/docs/compliance/mandatory-disclosure">
                              <span>Mandatory Public Disclosure</span>
                              <ArrowRight className="size-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="order-1 relative aspect-square sm:aspect-[4/3] min-h-[280px] sm:min-h-[380px] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-[75dvh] flex items-center justify-center translate-x-0 lg:translate-x-6">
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
                    </div>
                  </div>
                ) : (
                  /* ── Dynamic Slides: On mobile (< lg) matches hero main slider layout; on desktop (lg:) full-coverage card ── */
                  <div className="w-full h-full flex items-center justify-center">
                    {/* Mobile layout (< lg): Matches hero main slider layout exactly */}
                    <div className="grid lg:hidden w-full h-full grid-cols-1 items-center gap-8 py-6 sm:gap-10 sm:py-12 max-w-[1380px] mx-auto pb-4">
                      <div className="order-2 flex flex-col justify-center px-4 sm:px-6 lg:px-0">
                        <div className="space-y-3 text-center sm:space-y-5">
                          <h2 className="text-[clamp(1.75rem,5vw+0.75rem,4.5rem)] tracking-tight text-foreground leading-[1.08] text-balance">
                            {slide.title}
                          </h2>

                          <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                            {slide.description}
                          </p>

                          <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-center">
                            <Button asChild variant="default" size="md" className="w-full sm:w-auto">
                              <Link
                                href={slide.primaryCta.href}
                                prefetch={slide.primaryCta.href.startsWith("/login") || slide.primaryCta.href.startsWith("/student") ? false : undefined}
                              >
                                <span>{slide.primaryCta.text}</span>
                                <ArrowRight className="size-4" />
                              </Link>
                            </Button>
                            {slide.secondaryCta && (
                              <Button asChild variant="outline" size="md" className="w-full sm:w-auto">
                                <Link href={slide.secondaryCta.href}>
                                  <span>{slide.secondaryCta.text}</span>
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Image on top on mobile, matching Slide 0's aspect ratio and position */}
                      <div className="order-1 relative aspect-square sm:aspect-[4/3] min-h-[280px] sm:min-h-[380px] max-h-[420px] w-full flex items-center justify-center rounded-3xl overflow-hidden bg-muted/20">
                        {slide.imageUrl && hasApproached && (
                          <Image
                            src={slide.imageUrl}
                            alt={slide.title}
                            fill
                            sizes="(max-width: 1023px) 100vw, 1px"
                            quality={75}
                            className="object-cover"
                            loading={idx <= 1 ? "eager" : "lazy"}
                          />
                        )}
                      </div>
                    </div>

                    {/* Desktop layout (lg and up): The full-coverage hero card */}
                    <div className="hidden lg:block relative w-full h-[540px] sm:h-[610px] lg:h-[78dvh] max-h-[730px] rounded-3xl overflow-hidden bg-black/40 group">
                      {slide.imageUrl && hasApproached && (
                        <Image
                          src={slide.imageUrl}
                          alt={slide.title}
                          fill
                          sizes="(min-width: 1024px) 1416px, 1px"
                          quality={75}
                          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                          loading={idx <= 1 ? "eager" : "lazy"}
                        />
                      )}

                      {/* Gentle dark scrim on left text area so the image behind stays crystal clear */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                      <div className="absolute inset-0 p-6 sm:p-10 md:p-14 lg:p-16 pb-20 sm:pb-24 lg:pb-16 flex flex-col justify-end lg:justify-center items-start z-10 max-w-2xl lg:max-w-3xl space-y-3 sm:space-y-4 lg:space-y-5">
                        <h2 className="text-[clamp(1.75rem,5vw+0.75rem,4.5rem)] tracking-tight text-white leading-[1.08] text-balance drop-shadow-md">
                          {slide.title}
                        </h2>

                        <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg lg:mx-0 drop-shadow-sm">
                          {slide.description}
                        </p>

                        <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center">
                            <Button asChild variant="secondary" size="md" className="w-full sm:w-auto">
                              <Link
                                href={slide.primaryCta.href}
                                prefetch={slide.primaryCta.href.startsWith("/login") || slide.primaryCta.href.startsWith("/student") ? false : undefined}
                              >
                                <span>{slide.primaryCta.text}</span>
                                <ArrowRight className="size-4" />
                              </Link>
                            </Button>
                          {slide.secondaryCta && (
                            <Button asChild variant="outline" size="md" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/20 hover:text-white backdrop-blur-md">
                              <Link href={slide.secondaryCta.href}>
                                <span>{slide.secondaryCta.text}</span>
                              </Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

          {/* Previous Slide Button (Left of slide) */}
          {slides.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrev}
              className={cn(
                "absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30",
                "size-10 sm:size-12 rounded-full cursor-pointer",
                "backdrop-blur-md shadow-lg transition-all duration-200",
                "hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                currentSlideIndex === 0
                  ? "bg-background/85 hover:bg-background text-foreground border border-border/80 shadow-black/5 dark:shadow-black/20"
                  : "bg-background/85 hover:bg-background text-foreground border border-border/80 lg:bg-black/50 lg:hover:bg-black/70 lg:text-white lg:border-white/25 shadow-black/20"
              )}
              aria-label="Previous slide"
            >
              <ChevronLeft className="size-5 sm:size-6" />
            </Button>
          )}

          {/* Next Slide Button (Right of slide) */}
          {slides.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className={cn(
                "absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30",
                "size-10 sm:size-12 rounded-full cursor-pointer",
                "backdrop-blur-md shadow-lg transition-all duration-200",
                "hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                currentSlideIndex === 0
                  ? "bg-background/85 hover:bg-background text-foreground border border-border/80 shadow-black/5 dark:shadow-black/20"
                  : "bg-background/85 hover:bg-background text-foreground border border-border/80 lg:bg-black/50 lg:hover:bg-black/70 lg:text-white lg:border-white/25 shadow-black/20"
              )}
              aria-label="Next slide"
            >
              <ChevronRight className="size-5 sm:size-6" />
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
