"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import type Lenis from "lenis"
import { usePathname } from "next/navigation"

interface SmoothScrollProps {
  children?: React.ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps = {}) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    // Native touch momentum scrolling on mobile/tablet is hardware-composited;
    // avoid loading Lenis on touch-only coarse-pointer devices where smoothWheel doesn't apply.
    const hasFinePointer =
      window.matchMedia("(pointer: fine)").matches ||
      (window.matchMedia("(any-pointer: fine)").matches &&
        window.matchMedia("(any-hover: hover)").matches)
    if (!hasFinePointer) return

    // Documentation and dashboard pages have independent nested scroll areas
    const isDocs = pathname?.startsWith("/docs")
    if (isDocs) {
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
      return
    }

    if (lenisRef.current) return

    let cancelled = false
    let rafId: number | null = null
    let idleFrames = 0
    let cleanupListeners: (() => void) | null = null

    const initLenis = async () => {
      if (cancelled || lenisRef.current) return
      const [{ default: LenisCtor }] = await Promise.all([
        import("lenis"),
        import("lenis/dist/lenis.css"),
      ])
      if (cancelled || lenisRef.current) return

      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.2,
        autoResize: true,
        prevent: (node) => {
          if (!node || typeof (node as HTMLElement).closest !== "function") return false
          return Boolean(
            (node as HTMLElement).closest("[data-lenis-prevent]") ||
              (node as HTMLElement).closest("#nd-sidebar") ||
              (node as HTMLElement).closest("#nd-sidebar-mobile") ||
              (node as HTMLElement).closest("#nd-toc") ||
              (node as HTMLElement).closest("[data-radix-scroll-area-viewport]")
          )
        },
      })

      lenisRef.current = lenis

      const raf = (time: number) => {
        if (cancelled) return
        lenis.raf(time)
        if (lenis.isScrolling) {
          idleFrames = 0
          rafId = requestAnimationFrame(raf)
        } else {
          idleFrames += 1
          if (idleFrames < 6) {
            rafId = requestAnimationFrame(raf)
          } else {
            rafId = null
          }
        }
      }

      const startRaf = () => {
        idleFrames = 0
        if (rafId === null && !document.hidden) {
          rafId = requestAnimationFrame(raf)
        }
      }

      const onVisibilityChange = () => {
        if (document.hidden && rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      }

      lenis.on("virtual-scroll", startRaf)
      lenis.on("scroll", startRaf)
      window.addEventListener("wheel", startRaf, { passive: true })
      window.addEventListener("touchstart", startRaf, { passive: true })
      window.addEventListener("keydown", startRaf, { passive: true })
      document.addEventListener("visibilitychange", onVisibilityChange)

      cleanupListeners = () => {
        window.removeEventListener("wheel", startRaf)
        window.removeEventListener("touchstart", startRaf)
        window.removeEventListener("keydown", startRaf)
        document.removeEventListener("visibilitychange", onVisibilityChange)
      }
    }

    // Warm Lenis in idle / first desktop pointer move so wheel scroll is already handled cleanly before scrolling starts
    let idleHandle: number | ReturnType<typeof setTimeout> | null = null
    const scheduleIdleInit = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(() => initLenis(), { timeout: 800 })
      } else {
        idleHandle = setTimeout(() => initLenis(), 200)
      }
    }

    const onFirstScrollInput = () => {
      initLenis()
    }
    const onScrollKey = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        initLenis()
      }
    }
    if (document.readyState === "complete") {
      scheduleIdleInit()
    } else {
      window.addEventListener("load", scheduleIdleInit, { once: true })
    }
    window.addEventListener("pointermove", onFirstScrollInput, { passive: true, once: true })
    window.addEventListener("wheel", onFirstScrollInput, { passive: true, once: true })
    window.addEventListener("touchmove", onFirstScrollInput, { passive: true, once: true })
    window.addEventListener("scroll", onFirstScrollInput, { passive: true, once: true })
    window.addEventListener("keydown", onScrollKey, { passive: true, once: true })

    return () => {
      cancelled = true
      window.removeEventListener("load", scheduleIdleInit)
      if (idleHandle !== null) {
        if (typeof window.cancelIdleCallback === "function" && typeof idleHandle === "number") {
          window.cancelIdleCallback(idleHandle)
        } else {
          clearTimeout(idleHandle)
        }
      }
      window.removeEventListener("pointermove", onFirstScrollInput)
      window.removeEventListener("wheel", onFirstScrollInput)
      window.removeEventListener("touchmove", onFirstScrollInput)
      window.removeEventListener("scroll", onFirstScrollInput)
      window.removeEventListener("keydown", onScrollKey)
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      cleanupListeners?.()
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
    }
  }, [pathname])

  // Reset scroll position on route changes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [pathname])

  return children ? <>{children}</> : null
}

export default SmoothScroll
