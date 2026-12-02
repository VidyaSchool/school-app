"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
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
 * Computes frame dimensions that match the image's natural aspect ratio while
 * normalizing visual weight across portrait, 4:3, and wide prints.
 */
function getFrameDimensions(dims?: Dimensions): {
  widthPx: number
  heightPx: number
  aspectRatio: string
} {
  const w = dims?.width && dims.width > 0 ? dims.width : 4
  const h = dims?.height && dims.height > 0 ? dims.height : 3
  const ratio = w / h

  const targetArea = 56000
  let widthPx = Math.round(Math.sqrt(targetArea * ratio))
  let heightPx = Math.round(widthPx / ratio)

  const maxWidth = 330
  const maxHeight = 275
  const minWidth = 180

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
  // Matches SVG path: M -10 24 Q 720 140 1450 24 inside 1440x130 viewBox
  return oneMinusT * oneMinusT * 24 + 2 * oneMinusT * clamped * 140 + clamped * clamped * 24
}

export function HangingGallery({
  prints,
  title = "Our Wings",
  subtitle = "Select a moment to view it on the line.",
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
  const stepPct = isCompact ? 38 : total >= 5 ? 21 : 27
  const frameScale = isCompact ? 0.76 : 1

  return (
    <section
      className={cn("hanging-stage relative w-full py-2 sm:py-4", className)}
      aria-label={title}
    >
      {/* Minimal centered Gallery / List view switch */}
      <div
        className="mb-3 flex items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em]"
        aria-label="View options"
      >
        <button
          type="button"
          onClick={() => setView("gallery")}
          aria-pressed={view === "gallery"}
          className={cn(
            "relative pb-1.5 transition-colors cursor-pointer",
            view === "gallery"
              ? "text-foreground after:scale-x-100"
              : "text-muted-foreground hover:text-foreground after:scale-x-0",
            "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground after:origin-left after:transition-transform after:duration-200"
          )}
        >
          Gallery
        </button>
        <button
          type="button"
          onClick={() => setView("list")}
          aria-pressed={view === "list"}
          className={cn(
            "relative pb-1.5 transition-colors cursor-pointer",
            view === "list"
              ? "text-foreground after:scale-x-100"
              : "text-muted-foreground hover:text-foreground after:scale-x-0",
            "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground after:origin-left after:transition-transform after:duration-200"
          )}
        >
          List
        </button>
      </div>

      {view === "gallery" ? (
        <>
          {/* Open clothesline run */}
          <div
            className="hanging-run relative h-[345px] sm:h-[405px] w-full overflow-hidden select-none outline-none focus-visible:ring-1 focus-visible:ring-ring"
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
              className="pointer-events-none absolute inset-x-0 top-0 h-[130px] w-full text-foreground/35"
              viewBox="0 0 1440 130"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M -10 24 Q 720 140 1450 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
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
              const itemScale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.65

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
                      top: `${Math.round(wireY)}px`,
                      "--item-scale": itemScale,
                      "--sway-duration": `${3.9 + (index % 3) * 0.45}s`,
                      "--sway-delay": `${(index % 4) * -0.55}s`,
                    } as React.CSSProperties
                  }
                  className={cn(
                    "hanging-item absolute flex flex-col items-center cursor-pointer focus-visible:outline-none",
                    sway && "is-swaying",
                    isCenter
                      ? "z-20 opacity-100"
                      : absOffset === 1
                      ? "z-10 opacity-75 hover:opacity-100"
                      : "z-0 opacity-45 hover:opacity-75"
                  )}
                >
                  {/* Hanger pin + cord + clip */}
                  <span className="hanging-hanger" aria-hidden="true" />

                  {/* Sharp museum print frame auto-sized to natural aspect ratio */}
                  <div
                    className={cn(
                      "hanging-print overflow-hidden rounded-[2px] bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/10 dark:ring-white/10",
                      isCenter
                        ? "shadow-[0_22px_48px_rgba(0,0,0,0.24)]"
                        : "shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
                    )}
                    style={{ width: `${scaledWidth}px`, aspectRatio }}
                  >
                    <img
                      ref={(el) => recordNaturalSize(item.id, el)}
                      src={item.image}
                      alt={item.alt ?? item.title}
                      draggable={false}
                      loading="eager"
                      onLoad={(e) => recordNaturalSize(item.id, e.currentTarget)}
                      className="block h-full w-full select-none object-cover"
                    />
                  </div>
                </button>
              )
            })}
          </div>

          {/* Centered editorial caption + Sway toggle */}
          <div className="mt-3 flex flex-col items-center text-center" aria-live="polite">
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-foreground">
              {active.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {active.caption ? `${active.caption} — tap to open` : "Tap to open"}
            </p>
            <button
              type="button"
              onClick={() => setSway((prev) => !prev)}
              aria-pressed={sway}
              className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              <span
                className={cn(
                  "inline-block size-1.5 rounded-full transition-colors",
                  sway ? "bg-foreground" : "bg-muted-foreground/35"
                )}
                aria-hidden="true"
              />
              Sway {sway ? "" : "off"}
            </button>
          </div>

          {/* Bottom progress counter + drag hint */}
          <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <div className="flex items-center gap-2.5">
              <span className="text-foreground">{String(safeCurrent + 1).padStart(2, "0")}</span>
              <i className="block h-px w-8 bg-current opacity-55" aria-hidden="true" />
              <span>{String(total).padStart(2, "0")}</span>
            </div>
            <p>Drag to run the line</p>
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-3xl py-4">
          <div className="mb-6">
            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-foreground">
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <div className="divide-y divide-border/70 border-y border-border/70">
            {prints.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrent(index)
                  setView("gallery")
                }}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-muted/30 px-2 cursor-pointer"
              >
                <div className="flex items-center gap-5 min-w-0">
                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong className="text-base sm:text-lg font-normal text-foreground truncate">
                    {item.title}
                  </strong>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  {item.caption && (
                    <small className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground hidden sm:inline">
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
