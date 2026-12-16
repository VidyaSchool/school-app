"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"

const SearchDialogProvider = dynamic(
  () => import("@/components/search-dialog-provider"),
  { ssr: false }
)

export function LazySearchHost() {
  const pathname = usePathname()
  const isDocsRoute = pathname?.startsWith("/docs")
  const [hasTriggered, setHasTriggered] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (isDocsRoute) return

    const handleCustomOpen = () => {
      setHasTriggered(true)
      setOpen(true)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault()
        e.stopPropagation()
        setHasTriggered(true)
        setOpen((prev) => !prev)
      }
    }

    window.addEventListener("open-vidya-search", handleCustomOpen)
    window.addEventListener("keydown", handleKeyDown, true)
    return () => {
      window.removeEventListener("open-vidya-search", handleCustomOpen)
      window.removeEventListener("keydown", handleKeyDown, true)
    }
  }, [isDocsRoute])

  if (isDocsRoute || !hasTriggered) {
    return null
  }

  return <SearchDialogProvider open={open} onOpenChange={setOpen} />
}
