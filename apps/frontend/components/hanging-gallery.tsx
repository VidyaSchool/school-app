"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type HangingPrint = {
  id: string
  title: string
  image: string
  href: string
  /** Optional accessible description for the artwork. */
  alt?: string
  /** Optional short caption shown below the print. */
  caption?: string
}

type HangingGalleryProps = {
  prints: HangingPrint[]
  title?: string
  className?: string
}

type DragState = {
  pointerId: number
  startX: number
  rotation: number
}

/**
 * A responsive clothesline gallery for artwork and product prints.
 * Uses Tailwind classes and the project's shadcn `cn` utility.
 */
export function HangingGallery({
  prints,
  title = "On the line",
  className,
}: HangingGalleryProps) {
  const [rotationById, setRotationById] = React.useState<Record<string, number>>({})
  const dragById = React.useRef<Record<string, DragState>>({})

  function handlePointerDown(
    event: React.PointerEvent<HTMLAnchorElement>,
    print: HangingPrint
  ) {
    // Only capture the primary mouse button; touch and pen are supported too.
    if (event.pointerType === "mouse" && event.button !== 0) return
    dragById.current[print.id] = {
      pointerId: event.pointerId,
      startX: event.clientX,
      rotation: rotationById[print.id] ?? 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(
    event: React.PointerEvent<HTMLAnchorElement>,
    print: HangingPrint
  ) {
    const drag = dragById.current[print.id]
    if (!drag || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    const rotation = Math.max(-18, Math.min(18, drag.rotation + delta * 0.22))
    setRotationById((current) => ({ ...current, [print.id]: rotation }))
  }

  function handlePointerUp(
    event: React.PointerEvent<HTMLAnchorElement>,
    print: HangingPrint
  ) {
    const drag = dragById.current[print.id]
    if (!drag || drag.pointerId !== event.pointerId) return
    delete dragById.current[print.id]
    // Let the card spring back after release.
    window.setTimeout(() => {
      setRotationById((current) => ({ ...current, [print.id]: 0 }))
    }, 220)
  }

  return (
    <section className={cn("w-full", className)} aria-label={title}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <span className="text-xs text-muted-foreground">Drag a print to sway it</span>
      </div>

      <div className="hanging-scroll overflow-x-auto pb-6">
        <div className="hanging-stage relative mx-auto min-w-[760px] px-8 pt-16">
          {/* Sagging cord */}
          <svg
            className="pointer-events-none absolute left-0 top-0 h-24 w-full overflow-visible"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 0 13 Q 500 88 1000 13"
              fill="none"
              className="stroke-border"
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="relative flex items-start justify-around gap-6">
            {prints.map((print, index) => {
              const drop = [4, 20, 10, 27, 8, 18][index % 6]
              const rotation = rotationById[print.id] ?? 0
              const swayDuration = `${3.8 + (index % 4) * 0.45}s`
              const swayDelay = `${(index % 5) * -0.55}s`

              return (
                <article
                  className="hanging-item animate-hanging-sway relative flex w-36 shrink-0 flex-col items-center"
                  key={print.id}
                  style={{
                    paddingTop: `${drop}px`,
                    animationDuration: swayDuration,
                    animationDelay: swayDelay,
                  }}
                >
                  {/* Pin */}
                  <span
                    className="absolute top-[-2px] z-10 h-3 w-3 rounded-full border-2 border-background bg-foreground shadow-sm"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-[9px] h-8 w-px bg-border"
                    aria-hidden="true"
                  />

                  <a
                    className="hanging-print group relative mt-8 block w-full touch-pan-y rounded-sm bg-white p-2 pb-8 shadow-[0_5px_18px_rgba(0,0,0,0.14)] ring-1 ring-black/5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    href={print.href}
                    aria-label={`${print.title}${print.caption ? `, ${print.caption}` : ""}`}
                    onPointerDown={(event) => handlePointerDown(event, print)}
                    onPointerMove={(event) => handlePointerMove(event, print)}
                    onPointerUp={(event) => handlePointerUp(event, print)}
                    onPointerCancel={(event) => handlePointerUp(event, print)}
                    style={{
                      transform: `rotate(${rotation}deg)`,
                    }}
                  >
                    <span className="block aspect-[4/5] overflow-hidden bg-muted">
                      <img
                        src={print.image}
                        alt={print.alt ?? print.title}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="absolute inset-x-2 bottom-2 line-clamp-1 text-center font-serif text-xs italic text-neutral-700">
                      {print.caption ?? print.title}
                    </span>
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      <p className="sr-only">A horizontally scrollable gallery of hanging prints.</p>
    </section>
  )
}
