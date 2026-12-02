"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion"
import type { GalleryItem } from "@/types/gallery"
import { Clothespin } from "./clothespin"

interface GalleryCardProps {
  item: GalleryItem
  index: number
  globalIndex: number
  isPriority: boolean
  cardWidth: number
  step: number
  viewportWidth: number
  trackX: MotionValue<number>
  velocity: MotionValue<number>
  speed: number
  prefersReducedMotion: boolean
  wasDragged: () => boolean
}

/** Deterministic PRNG in [0, 1) seeded by card index for identical SSR/client output. */
function seededUnit(index: number, salt: number): number {
  const raw = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453
  return raw - Math.floor(raw)
}

export function GalleryCard({
  item,
  index,
  globalIndex,
  isPriority,
  cardWidth,
  step,
  viewportWidth,
  trackX,
  velocity,
  speed,
  prefersReducedMotion,
  wasDragged,
}: GalleryCardProps) {
  // Deterministic natural hand-hung rotation [-3.5deg, +3.5deg]
  const baseRotation = Number(((seededUnit(index, 1) * 7) - 3.5).toFixed(2))

  // Slight per-card stagger factor so adjacent prints swing organically
  const staggerFactor = 0.85 + seededUnit(index, 3) * 0.35
  const windDuration = 3.8 + seededUnit(index, 4) * 1.8
  const windDelay = -(seededUnit(index, 5) * 3)
  const windAngle = 1.1 + seededUnit(index, 6) * 0.6

  // Keep each clothespin attached right on the curved wire as the track moves
  // Matches wire SVG at top-4 (16px): M 0 10 Q 720 74 1440 10 -> y(t) = 16 + 10 + 128*t*(1-t)
  const cardCenterInTrack = globalIndex * step + cardWidth / 2
  const wireY = useTransform(trackX, (tx) => {
    const screenX = tx + cardCenterInTrack
    const t = Math.max(0, Math.min(1, screenX / Math.max(viewportWidth, 1)))
    return 28 + 128 * t * (1 - t)
  })

  const rawSway = useTransform(velocity, (v) => {
    if (prefersReducedMotion) return baseRotation
    const swing = Math.max(-10, Math.min(10, (-v / 180) * speed * staggerFactor))
    return baseRotation + swing
  })

  const rotate = useSpring(rawSway, {
    stiffness: 120,
    damping: 16,
    mass: 0.7 + (index % 3) * 0.15,
  })

  const cardHeight = Math.round(cardWidth * (4 / 3))

  const frame = (
    <motion.div
      style={{
        width: cardWidth,
        height: cardHeight,
        transformOrigin: "top center",
      }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              rotate: [-windAngle, windAngle, -windAngle],
            }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : {
              duration: windDuration,
              delay: windDelay,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      className="relative rounded-[2px] bg-neutral-100 dark:bg-neutral-900 shadow-[0_6px_18px_rgba(0,0,0,0.18)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
    >
      <Clothespin />
      <div className="relative h-full w-full overflow-hidden rounded-[2px]">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          priority={isPriority}
          sizes={`(max-width: 639px) 150px, ${cardWidth}px`}
          draggable={false}
          className="select-none object-cover"
        />
      </div>
    </motion.div>
  )

  return (
    <motion.div
      style={{
        y: wireY,
        rotate: prefersReducedMotion ? baseRotation : rotate,
        transformOrigin: "top center",
      }}
      className="relative shrink-0 select-none"
    >
      {item.href ? (
        <Link
          href={item.href}
          draggable={false}
          onClick={(e) => {
            if (wasDragged()) e.preventDefault()
          }}
          className="block rounded-[2px] outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {frame}
        </Link>
      ) : (
        frame
      )}
    </motion.div>
  )
}
