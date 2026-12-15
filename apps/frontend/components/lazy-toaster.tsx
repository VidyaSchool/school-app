"use client"

import * as React from "react"
import dynamic from "next/dynamic"

const Toaster = dynamic(
  () => import("@/components/ui/sonner").then((m) => m.Toaster),
  { ssr: false }
)

export function LazyToaster() {
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    const schedule =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => setReady(true), { timeout: 3000 })
        : window.setTimeout(() => setReady(true), 1500)

    return () => {
      if (typeof window.cancelIdleCallback === "function" && typeof schedule === "number") {
        window.cancelIdleCallback(schedule)
      } else {
        clearTimeout(schedule)
      }
    }
  }, [])

  if (!ready) return null
  return <Toaster richColors position="bottom-right" />
}
