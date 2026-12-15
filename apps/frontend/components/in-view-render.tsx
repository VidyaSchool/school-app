"use client"

import React, { useEffect, useRef, useState } from "react"

interface InViewRenderProps {
  children: React.ReactNode
  /** Skeleton / loading placeholder to show while off-screen */
  fallback?: React.ReactNode
  /** Margin around root viewport before triggering load */
  rootMargin?: string
  /** Minimum height container style to prevent layout shifts before rendering */
  minHeight?: string | number
  /** Additional CSS class names */
  className?: string
  /** If true, stays rendered once scrolled into view. Default is true. */
  once?: boolean
  /** If true, defers mounting heavy client children until near viewport */
  defer?: boolean
}

export function InViewRender({
  children,
  fallback = null,
  rootMargin = "200px 0px",
  minHeight,
  className = "",
  once = true,
  defer = false,
}: InViewRenderProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(!defer)

  useEffect(() => {
    if (!defer || (isInView && once)) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsInView(false)
        }
      },
      { rootMargin, threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [defer, isInView, once, rootMargin])

  if (!defer) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={ref}
      className={className}
      style={!isInView && minHeight ? { minHeight } : undefined}
    >
      {isInView ? children : fallback}
    </div>
  )
}
