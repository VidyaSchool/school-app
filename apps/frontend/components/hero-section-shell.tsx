"use client"

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type ComponentType,
  type ReactNode,
} from "react"
import type { HeroSectionProps } from "@/components/hero-section"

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
  const [InteractiveHero, setInteractiveHero] =
    useState<ComponentType<HeroSectionProps> | null>(null)
  const [, startTransition] = useTransition()

  useEffect(() => {
    const el = gateRef.current
    if (!el) return

    let cancelled = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        // Keep static SSR fallback rendered until the interactive chunk finishes loading
        import("@/components/hero-section-client")
          .then((mod) => {
            if (cancelled) return
            startTransition(() => {
              setInteractiveHero(() => mod.HeroSection)
            })
          })
          .catch(() => {})
      },
      { rootMargin: "250px 0px", threshold: 0 }
    )

    observer.observe(el)
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  if (InteractiveHero) {
    return <InteractiveHero offsetHeader={offsetHeader} className={className} />
  }

  return <div ref={gateRef}>{fallback}</div>
}
