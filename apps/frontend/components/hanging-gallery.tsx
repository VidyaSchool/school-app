"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface HangingPrint {
  id: string
  title: string
  image: string
  href: string
  /** Optional accessible description for the artwork. */
  alt?: string
  /** Optional short caption shown below the print. */
  caption?: string
  /** Optional natural width/height for instant SSR frame sizing before image load. */
  width?: number
  height?: number
}

interface HangingGalleryProps {
  prints: HangingPrint[]
  title?: string
  subtitle?: string
  className?: string
}

interface Dimensions {
  width: number
  height: number
}

/**
 * Computes responsive frame dimensions that preserve the image's natural aspect
 * ratio while keeping every portrait, square, and landscape print visually balanced.
 */
function getFrameDimensions(dims?: Dimensions): {
  widthPx: number
  heightPx: number
  aspectRatio: string
} {
  const w = dims?.width && dims.width > 0 ? dims.width : 4
  const h = dims?.height && dims.height > 0 ? dims.height : 3
  const ratio = w / h

  // Target visual area keeps portrait (~3:4), 4:3, and ultrawide (~2.1:1) balanced
  const targetArea = 52000
  let widthPx = Math.round(Math.sqrt(targetArea * ratio))
  let heightPx = Math.round(widthPx / ratio)

  const maxWidth = 310
  const maxHeight = 265
  const minWidth = 175

  if (widthPx > maxWidth) {
    widthPx = maxWidth
    heightPx = Math.round(widthPx / ratio)
  }
  if (heightPx > maxHeight) {
    heightPx = maxHeight
    widthPx = Math.round(heightPx * ratio)
  }
  if (widthPx < minWidth) {
    widthPx = minWidth
    heightPx = Math.round(widthPx / ratio)
  }

  return {
    widthPx,
    heightPx,
    aspectRatio: `${w} / ${h}`,
  }
}

/** Evaluates quadratic Bezier y-coordinate along the sagging clothesline wire. */
function getWireY(t: number): number {
  const clamped = Math.max(0, Math.min(1, t))
  const oneMinusT = 1 - clamped
  // Matches SVG path: M -10 24 Q 720 132 1450 24 inside 1440x120 viewBox
  return oneMinusT * oneMinusT * 24 + 2 * oneMinusT * clamped * 132 + clamped * clamped * 24
}

export function HangingGallery({
  prints,
  title = "Moments on the Line",
  subtitle = "Select a print to view it on the line.",
  className,
}: HangingGalleryProps) {
  const router = useRouter()
  const [current, setCurrent] = React.useState(0)
  const [view, setView] = React.useState<"gallery" | "list">("gallery")
  const [sway, setSway] = React.useState(true)
  const [dimsById, setDimsById] = React.useState<Record<string, Dimensions>>({})
  const [isCompact, setIsCompact] = React.useState(false)

  const pointerStart = React.useRef<number | null>(null)
  const moved = React.useRef(false)

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)")
    const sync = () => setIsCompact(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  const total = prints.length
  const safeCurrent = total > 0 ? ((current % total) + total) % total : 0
  const active = prints[safeCurrent]

  const select = React.useCallback(
    (index: number) => {
      if (total === 0) return
      setCurrent(((index % total) + total) % total)
    },
    [total]
  )

  const openPrint = React.useCallback(
    (print?: HangingPrint) => {
      if (!print?.href) return
      if (print.href.startsWith("http")) {
        window.open(print.href, "_blank", "noopener,noreferrer")
      } else {
        router.push(print.href)
      }
    },
    [router]
  )

  const recordNaturalSize = React.useCallback(
    (id: string, img: HTMLImageElement | null) => {
      if (!img || !img.naturalWidth || !img.naturalHeight) return
      setDimsById((prev) => {
        const existing = prev[id]
        if (
          existing &&
          existing.width === img.naturalWidth &&
          existing.height === img.naturalHeight
        ) {
          return prev
        }
        return {
          ...prev,
          [id]: { width: img.naturalWidth, height: img.naturalHeight },
        }
      })
    },
    []
  )

  if (total === 0) return null

  const maxVisibleOffset = total >= 5 ? 2 : 1
  const stepPct = isCompact ? 38 : total >= 5 ? 21 : 26
  const frameScale = isCompact ? 0.78 : 1

  return (
    <section
      className={cn("w-full py-4", className)}
      aria-label={title}
    >
      {/* View switcher */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div
          className="inline-flex items-center rounded-full border border-border/80 bg-muted/50 p-1 text-xs font-medium"
          role="group"
          aria-label="View options"
        >
          <button
            type="button"
            onClick={() => setView("gallery")}
            aria-pressed={view === "gallery"}
            className={cn(
              "rounded-full px-3.5 py-1.5 transition-colors cursor-pointer",
              view === "gallery"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={cn(
              "rounded-full px-3.5 py-1.5 transition-colors cursor-pointer",
              view === "list"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            List
          </button>
        </div>

        {view === "gallery" && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => select(safeCurrent - 1)}
              aria-label="Previous print"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border/80 bg-background text-foreground/80 transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => select(safeCurrent + 1)}
              aria-label="Next print"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border/80 bg-background text-foreground/80 transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {view === "gallery" ? (
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/30 px-2 pt-2 pb-6 sm:px-6 sm:pb-8">
          <div
            className="hanging-run relative h-[360px] sm:h-[425px] w-full select-none outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
            role="group"
            tabIndex={0}
            aria-label="Prints. Use left and right arrow keys to walk along the line."
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault()
                select(safeCurrent + 1)
              } else if (e.key === "ArrowLeft") {
                e.preventDefault()
                select(safeCurrent - 1)
              } else if (e.key === "Enter" && e.target === e.currentTarget) {
                e.preventDefault()
                openPrint(active)
              }
            }}
            onPointerDown={(e) => {
              pointerStart.current = e.clientX
              moved.current = false
            }}
            onPointerUp={(e) => {
              if (pointerStart.current !== null) {
                const difference = e.clientX - pointerStart.current
                if (Math.abs(difference) > 35) {
                  moved.current = true
                  select(safeCurrent + (difference < 0 ? 1 : -1))
                }
                pointerStart.current = null
              }
            }}
            onPointerCancel={() => {
              pointerStart.current = null
            }}
          >
            {/* Sagging wire */}
            <svg
              className="pointer-events-none absolute inset-x-0 top-0 h-[120px] w-full text-border"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M -10 24 Q 720 132 1450 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {prints.map((item, index) => {
              let offset = index - safeCurrent
              if (offset > total / 2) offset -= total
              if (offset < -total / 2) offset += total
              if (Math.abs(offset) > maxVisibleOffset) return null

              const isCenter = offset === 0
              const leftPct = 50 + offset * stepPct
              const wireY = getWireY(leftPct / 100)
              const absOffset = Math.abs(offset)
              const itemScale = isCenter ? 1 : absOffset === 1 ? 0.82 : 0.68

              const resolvedDims =
                dimsById[item.id] ??
                (item.width && item.height
                  ? { width: item.width, height: item.height }
                  : undefined)
              const { widthPx, aspectRatio } = getFrameDimensions(resolvedDims)
              const scaledWidth = Math.round(widthPx * frameScale)

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (moved.current) return
                    if (isCenter) {
                      openPrint(item)
                    } else {
                      select(index)
                    }
                  }}
                  aria-label={`${item.title}${item.caption ? `, ${item.caption}` : ""}${
                    isCenter ? ", selected" : ""
                  }`}
                  aria-current={isCenter ? "true" : undefined}
                  style={
                    {
                      left: `${leftPct}%`,
                      top: `${Math.round(wireY) - 6}px`,
                      "--item-scale": itemScale,
                      "--sway-duration": `${3.8 + (index % 3) * 0.45}s`,
                      "--sway-delay": `${(index % 4) * -0.55}s`,
                    } as React.CSSProperties
                  }
                  className={cn(
                    "hanging-item absolute flex flex-col items-center cursor-pointer focus-visible:outline-none",
                    sway && "is-swaying",
                    isCenter
                      ? "z-20 opacity-100"
                      : absOffset === 1
                      ? "z-10 opacity-75 hover:opacity-95"
                      : "z-0 opacity-45 hover:opacity-70"
                  )}
                >
                  {/* Pin + string */}
                  <span
                    className="relative z-10 h-3 w-3 rounded-full border-2 border-background bg-foreground shadow-sm"
                    aria-hidden="true"
                  />
                  <span
                    className="h-6 w-px bg-border"
                    aria-hidden="true"
                  />

                  {/* Auto-proportioned gallery print frame */}
                  <div
                    className={cn(
                      "hanging-print rounded-sm bg-white p-2 sm:p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.16)] ring-1 ring-black/10 dark:ring-white/10",
                      isCenter && "shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
                    )}
                    style={{ width: `${scaledWidth}px` }}
                  >
                    <div
                      className="relative w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900"
                      style={{ aspectRatio }}
                    >
                      <img
                        ref={(el) => recordNaturalSize(item.id, el)}
                        src={item.image}
                        alt={item.alt ?? item.title}
                        draggable={false}
                        loading="eager"
                        onLoad={(e) => recordNaturalSize(item.id, e.currentTarget)}
                        className="h-full w-full select-none object-cover"
                      />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Caption + Sway toggle + Progress */}
          <div className="mt-2 flex flex-col items-center text-center gap-2" aria-live="polite">
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              {active.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {active.caption ? `${active.caption} — tap to open` : "Tap print to open"}
            </p>

            <div className="mt-1 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={() => setSway((prev) => !prev)}
                aria-pressed={sway}
                className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1 font-medium text-foreground/85 transition-colors hover:bg-muted cursor-pointer"
              >
                <span
                  className={cn(
                    "size-2 rounded-full transition-colors",
                    sway ? "bg-emerald-500" : "bg-muted-foreground/40"
                  )}
                  aria-hidden="true"
                />
                Sway {sway ? "on" : "off"}
              </button>

              <div className="inline-flex items-center gap-2 font-mono">
                <span className="text-foreground font-semibold">
                  {String(safeCurrent + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-6 bg-border" aria-hidden="true" />
                <span>{String(total).padStart(2, "0")}</span>
              </div>

              <span className="hidden sm:inline">Drag or use arrows to run the line</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-border/60 bg-card/30 p-5 sm:p-8">
          <div className="mb-5">
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className="divide-y divide-border/70">
            {prints.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrent(index)
                  setView("gallery")
                }}
                className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-muted/40 px-2 rounded-lg cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-xs text-muted-foreground shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong className="text-sm sm:text-base font-medium text-foreground truncate">
                    {item.title}
                  </strong>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {item.caption && (
                    <small className="text-xs text-muted-foreground hidden sm:inline">
                      {item.caption}
                    </small>
                  )}
                  <span
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
