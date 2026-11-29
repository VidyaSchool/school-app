"use client"

import * as React from "react"
import { useServerInsertedHTML } from "next/navigation"
import {
  ClientThemeProvider,
  useTheme,
  type CookieOptions,
  type DefaultTheme,
  type ThemeProviderProps,
} from "@wrksz/themes/client"
import { getScript } from "@wrksz/themes/script"

export { useTheme } from "@wrksz/themes/client"

const DEFAULT_THEMES = ["light", "dark"] as const

function isValidTheme(value: string | null): value is DefaultTheme {
  return value === "light" || value === "dark" || value === "system"
}

function getSharedCookieDomain(): string | undefined {
  if (process.env.NEXT_PUBLIC_COOKIE_DOMAIN) {
    return process.env.NEXT_PUBLIC_COOKIE_DOMAIN
  }
  if (typeof window === "undefined") return undefined
  const host = window.location.hostname
  if (host === "vidyaschool.com" || host.endsWith(".vidyaschool.com")) {
    return ".vidyaschool.com"
  }
  return undefined
}

function readCookieValue(key: string): string | null {
  if (typeof document === "undefined") return null
  const parts = `; ${document.cookie}`.split(`; ${key}=`)
  const encoded = parts.length > 1 ? parts.pop()?.split(";")[0] : null
  if (!encoded) return null
  try {
    return decodeURIComponent(encoded) || null
  } catch {
    return null
  }
}

function clearHostOnlyCookie(key: string) {
  if (typeof document === "undefined") return
  document.cookie = `${key}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
}

function ThemeCookieSync({ storageKey }: { storageKey: string }) {
  const { theme, setTheme } = useTheme()
  const migratedRef = React.useRef(false)

  React.useEffect(() => {
    if (!migratedRef.current) {
      migratedRef.current = true
      const existingCookie = readCookieValue(storageKey)
      if (!existingCookie) {
        try {
          const legacy = window.localStorage.getItem(storageKey)
          if (isValidTheme(legacy) && legacy !== theme) {
            setTheme(legacy)
          }
        } catch {}
      }
    }

    const syncFromCookie = () => {
      const cookieTheme = readCookieValue(storageKey)
      if (isValidTheme(cookieTheme) && cookieTheme !== theme) {
        setTheme(cookieTheme)
      }
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncFromCookie()
      }
    }

    window.addEventListener("focus", syncFromCookie)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      window.removeEventListener("focus", syncFromCookie)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [storageKey, theme, setTheme])

  return null
}

export function ThemeProvider({
  children,
  themes = DEFAULT_THEMES,
  forcedTheme,
  enableSystem = true,
  defaultTheme,
  attribute = "class",
  value,
  target = "html",
  disableTransitionOnChange = false,
  storage = "cookie",
  storageKey = "theme",
  enableColorScheme = true,
  nonce,
  scriptProps,
  themeColor,
  followSystem = false,
  initialTheme,
  cookieOptions,
  onThemeChange,
  ...rest
}: ThemeProviderProps) {
  const resolvedDefault = defaultTheme ?? (enableSystem ? "system" : "light")
  const inserted = React.useRef(false)

  useServerInsertedHTML(() => {
    if (inserted.current) return null
    inserted.current = true
    return (
      <script
        {...scriptProps}
        suppressHydrationWarning
        {...(nonce !== undefined ? { nonce } : {})}
        dangerouslySetInnerHTML={{
          __html: getScript({
            storageKey,
            attribute,
            defaultTheme: resolvedDefault,
            enableSystem,
            enableColorScheme,
            forcedTheme,
            themes,
            value,
            target,
            storage,
            themeColors: themeColor,
            initialTheme,
            disableTransitionOnChange,
            followSystem,
          }),
        }}
      />
    )
  })

  const resolvedCookieOptions = React.useMemo<CookieOptions>(() => {
    const domain = getSharedCookieDomain()
    return {
      path: "/",
      sameSite: "Lax",
      maxAge: 31536000,
      ...(domain ? { domain } : {}),
      ...cookieOptions,
    }
  }, [cookieOptions])

  const handleThemeChange = React.useCallback(
    (nextTheme: Parameters<NonNullable<ThemeProviderProps["onThemeChange"]>>[0]) => {
      if (resolvedCookieOptions.domain) {
        clearHostOnlyCookie(storageKey)
      }
      onThemeChange?.(nextTheme)
    },
    [resolvedCookieOptions.domain, storageKey, onThemeChange]
  )

  return (
    <ClientThemeProvider
      themes={themes}
      forcedTheme={forcedTheme}
      enableSystem={enableSystem}
      defaultTheme={defaultTheme}
      attribute={attribute}
      value={value}
      target={target}
      disableTransitionOnChange={disableTransitionOnChange}
      storage={storage}
      storageKey={storageKey}
      enableColorScheme={enableColorScheme}
      nonce={nonce}
      scriptProps={scriptProps}
      themeColor={themeColor}
      followSystem={followSystem}
      initialTheme={initialTheme}
      cookieOptions={resolvedCookieOptions}
      onThemeChange={handleThemeChange}
      {...rest}
    >
      <ThemeCookieSync storageKey={storageKey} />
      {children}
    </ClientThemeProvider>
  )
}
