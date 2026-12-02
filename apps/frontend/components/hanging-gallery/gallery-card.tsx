"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion"
import type { GalleryItem } from "@/types/gallery"
import { Clothespin } from "./clothespin"

interface GalleryCardProps {
  item: GalleryItem
  index: number
  isPriority: boolean
  cardWidth: number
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
  isPriority,
  cardWidth,
  velocity,
  speed,
  prefersReducedMotion,
  wasDragged,
}: GalleryCardProps) {
  // Deterministic natural imperfection: rotation [-4deg, +4deg], subtle vertical offset [0px, 16px]
  const baseRotation = Number(((seededUnit(index, 1) * 8) - 4).toFixed(2))
  const yOffset = Math.round(seededUnit(index, 2) * 16)

  // Slight per-card stagger factor so adjacent prints swing organically
  const staggerFactor = 0.85 + seededUnit(index, 3) * 0.35
  const windDuration = 3.8 + seededUnit(index, 4) * 1.8
  const windDelay = -(seededUnit(index, 5) * 3)
  const windAngle = 1.1 + seededUnit(index, 6) * 0.6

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
              y: [0, -3, 0],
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
        marginTop: yOffset,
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
