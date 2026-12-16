"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"

const HeroSectionClient = dynamic(
  () => import("@/components/hero-section-client").then((m) => m.HeroSection),
  { ssr: false }
)

interface HeroSectionShellProps {
  offsetHeader?: boolean
  className?: string
  fallback: ReactNode
}

export function HeroSectionShell({
  offsetHeader = false,
  className,
  fallback,
}: HeroSectionShellProps) {
  const gateRef = useRef<HTMLDivElement>(null)
  const [shouldMountInteractive, setShouldMountInteractive] = useState(false)

  useEffect(() => {
    const el = gateRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMountInteractive(true)
          observer.disconnect()
        }
      },
      { rootMargin: "150px 0px", threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (shouldMountInteractive) {
    return <HeroSectionClient offsetHeader={offsetHeader} className={className} />
  }

  return <div ref={gateRef}>{fallback}</div>
}
