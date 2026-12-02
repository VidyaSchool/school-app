"use client"

import { motion } from "framer-motion"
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
    loopWidth,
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
        "relative h-[350px] sm:h-[420px] w-full overflow-x-hidden overflow-y-hidden bg-black select-none outline-none focus-visible:ring-2 focus-visible:ring-white/60",
        className
      )}
    >
      <motion.div
        {...bindDrag}
        style={{
          x: trackX,
          width: totalTrackWidth,
          gap,
          willChange: "transform",
        }}
        className="relative flex h-full cursor-grab items-start pt-10 active:cursor-grabbing touch-pan-y"
      >
        {/* Seamless SVG wire spanning all loop copies */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 flex h-10"
        >
          {copyIndices.map((copyIdx) => (
            <svg
              key={copyIdx}
              width={loopWidth}
              height="40"
              viewBox={`0 0 ${loopWidth} 40`}
              preserveAspectRatio="none"
              className="shrink-0 overflow-visible"
            >
              <path
                d={`M 0 12 Q ${loopWidth / 2} 36 ${loopWidth} 12`}
                fill="none"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          ))}
        </div>

        {/* Duplicated cards for seamless infinite wrap */}
        {copyIndices.map((copyIdx) =>
          items.map((item, idx) => (
            <GalleryCard
              key={`${copyIdx}-${item.id}`}
              item={item}
              index={idx}
              isPriority={copyIdx === 0 && idx < 3}
              cardWidth={resolvedCardWidth}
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
