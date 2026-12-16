"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion"

interface UseClotheslineScrollOptions {
  itemCount: number
  cardWidth: number
  gap: number
  speed?: number
}

export function useClotheslineScroll({
  itemCount,
  cardWidth,
  gap,
  speed = 1,
}: UseClotheslineScrollOptions) {
  const prefersReducedMotion = useReducedMotion() ?? false
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 639px)").matches
      : false
  )
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.clientWidth || window.innerWidth
      : 1280
  )

  const stageRef = useRef<HTMLElement>(null)
  const dragRef = useRef<{
    active: boolean
    pointerId: number | null
    startX: number
    lastX: number
    lastTime: number
    velocityPxPerSec: number
    moved: boolean
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityPxPerSec: 0,
    moved: false,
  })

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)")
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const updateWidth = () => {
      if (el.clientWidth > 0) setViewportWidth(el.clientWidth)
    }
    updateWidth()
    const ro = new ResizeObserver(updateWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const resolvedCardWidth = isMobile ? Math.min(cardWidth, 150) : cardWidth
  const step = resolvedCardWidth + gap
  const loopWidth = Math.max(itemCount * step, 1)

  const rawX = useMotionValue(0)
  const smoothX = useSpring(rawX, {
    stiffness: prefersReducedMotion ? 1000 : 120,
    damping: prefersReducedMotion ? 100 : 20,
    mass: 1,
  })

  // Seamless modulo wrap in [-loopWidth, 0) while rawX/smoothX stay continuous
  const trackX = useTransform(smoothX, (latest) => {
    const wrapped = ((latest % loopWidth) + loopWidth) % loopWidth
    return wrapped - loopWidth
  })

  const velocity = useVelocity(smoothX)

  // Only intercept horizontal trackpad/wheel gestures (or Shift+Wheel) so vertical page scroll never freezes or glitches
  useEffect(() => {
    const el = stageRef.current
    if (!el) return

    const onWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      if (!isHorizontal && !e.shiftKey) return

      const delta = isHorizontal ? e.deltaX : e.deltaY
      if (delta === 0) return
      e.preventDefault()
      e.stopPropagation()
      rawX.set(rawX.get() - delta * speed)
    }

    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [rawX, speed])

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    const now = performance.now()
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: now,
      velocityPxPerSec: 0,
      moved: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current
      if (!drag.active || drag.pointerId !== e.pointerId) return

      const now = performance.now()
      const dx = e.clientX - drag.lastX
      const dt = Math.max(now - drag.lastTime, 1)

      if (Math.abs(e.clientX - drag.startX) > 6) {
        drag.moved = true
      }

      drag.velocityPxPerSec = (dx / dt) * 1000
      drag.lastX = e.clientX
      drag.lastTime = now

      rawX.set(rawX.get() + dx * speed)
    },
    [rawX, speed]
  )

  const onPointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current
      if (!drag.active || drag.pointerId !== e.pointerId) return

      drag.active = false
      drag.pointerId = null

      if (!prefersReducedMotion && drag.moved) {
        const clampedVel = Math.max(
          -2200,
          Math.min(2200, drag.velocityPxPerSec)
        )
        rawX.set(rawX.get() + clampedVel * 0.22 * speed)
      }
    },
    [prefersReducedMotion, rawX, speed]
  )

  const nudge = useCallback(
    (direction: -1 | 1) => {
      rawX.set(rawX.get() + direction * step)
    },
    [rawX, step]
  )

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault()
        nudge(-1)
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        nudge(1)
      }
    },
    [nudge]
  )

  const wasDragged = useCallback(() => dragRef.current.moved, [])

  return {
    stageRef,
    trackX,
    velocity,
    resolvedCardWidth,
    step,
    loopWidth,
    viewportWidth,
    prefersReducedMotion,
    bindDrag: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    },
    onKeyDown,
    wasDragged,
  }
}
