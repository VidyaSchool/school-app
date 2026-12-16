"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import "@/app/hanging-gallery.css"
import { cn } from "@/lib/utils"
import type { HangingGalleryProps } from "@/types/gallery"
import { useClotheslineScroll } from "@/hooks/use-clothesline-scroll"
import { GalleryCard } from "./gallery-card"

export function HangingGallery({
  items,
  speed = 1,
  cardWidth = 220,
  gap = 48,
  ariaLabel = "Hanging print gallery",
  className,
}: HangingGalleryProps) {
  const {
    stageRef,
    trackX,
    velocity,
    resolvedCardWidth,
    step,
    loopWidth,
    viewportWidth,
    prefersReducedMotion,
    bindDrag,
    onKeyDown,
    wasDragged,
  } = useClotheslineScroll({
    itemCount: items.length,
    cardWidth,
    gap,
    speed,
  })

  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [stageRef])

  if (items.length === 0) return null

  const copyCount = items.length < 6 ? 4 : 3
  const copyIndices = Array.from({ length: copyCount }, (_, i) => i)
  const totalTrackWidth = loopWidth * copyCount

  return (
    <section
      ref={stageRef}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        "relative my-6 sm:my-10 h-[330px] sm:h-[420px] w-full overflow-hidden bg-transparent select-none outline-none focus-visible:ring-2 focus-visible:ring-foreground/40",
        !isVisible && "hanging-stage-paused",
        className
      )}
    >
      {/* Stationary full-screen curved wire (sides higher, vertex at center) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-4 z-10 h-20 w-full text-foreground/45"
      >
        <path
          d="M 0 10 Q 720 74 1440 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <motion.div
        {...bindDrag}
        style={{
          x: trackX,
          width: totalTrackWidth,
          gap,
          willChange: "transform",
        }}
        className="relative flex h-full cursor-grab items-start active:cursor-grabbing touch-pan-y"
      >
        {/* Duplicated cards for seamless infinite wrap */}
        {copyIndices.map((copyIdx) =>
          items.map((item, idx) => (
            <GalleryCard
              key={`${copyIdx}-${item.id}`}
              item={item}
              index={idx}
              globalIndex={copyIdx * items.length + idx}
              cardWidth={resolvedCardWidth}
              step={step}
              viewportWidth={viewportWidth}
              trackX={trackX}
              velocity={velocity}
              speed={speed}
              prefersReducedMotion={prefersReducedMotion}
              wasDragged={wasDragged}
            />
          ))
        )}
      </motion.div>
    </section>
  )
}
