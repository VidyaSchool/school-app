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
    const activate = () => setReady(true)
    window.addEventListener("pointerdown", activate, { once: true, passive: true })
    window.addEventListener("keydown", activate, { once: true, passive: true })

    return () => {
      window.removeEventListener("pointerdown", activate)
      window.removeEventListener("keydown", activate)
    }
  }, [])

  if (!ready) return null
  return <Toaster richColors position="bottom-right" />
}
