"use client"

import { useEffect } from "react"

export function PWARegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return
    }

    // Service workers cache HTML and break Next.js HMR in development.
    if (process.env.NODE_ENV === "development") {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => registration.unregister())
      })
      return
    }

    const isSecureContext =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost"

    if (!isSecureContext) {
      return
    }

    const handleRegister = () => {
      const register = () => {
        navigator.serviceWorker
          .register("/sw.js")
          .catch(() => {
            // Silently ignore registration errors on unsupported environments
          })
      }
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(register, { timeout: 4000 })
      } else {
        setTimeout(register, 1500)
      }
    }

    if (document.readyState === "complete") {
      handleRegister()
    } else {
      window.addEventListener("load", handleRegister)
      return () => window.removeEventListener("load", handleRegister)
    }
  }, [])

  return null
}
