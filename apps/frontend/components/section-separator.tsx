import Image from "next/image"
import { useId, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export type SeparatorVariant = "shifted" | "plain" | "split"
export type SeparatorDesign =
  | "classic"
  | "design-two"
  | "floral"
  | "crest"
  | "laurel"
  | "geometric"
export type SeparatorTextTransform =
  | "uppercase"
  | "lowercase"
  | "capitalize"
  | "none"

export interface SeparatorProps {
  /** Layout variant:
   * - `"shifted"`: Dual ornament rows with subtle opposing horizontal offset (top left, bottom right)
   * - `"plain"`: Symmetrical centered ornament rows with no horizontal offset
   * - `"split"`: Split left/right top ornament framing a centered bottom ornament
   */
  variant?: SeparatorVariant
  /** Decorative SVG ornament preset */
  design?: SeparatorDesign
  /** Heading label rendered between the top and bottom ornaments */
  title?: string
  /** Optional small caption rendered beneath the title */
  subtitle?: string
  /** CSS text-transform applied to the title */
  textTransform?: SeparatorTextTransform
  /** Whether to render the bottom mirrored ornament */
  showBottom?: boolean
  /** Optional additional classes on the outer wrapper */
  className?: string
}

const TEXT_TRANSFORM_CLASSES: Record<SeparatorTextTransform, string> = {
  uppercase: "uppercase",
  lowercase: "lowercase",
  capitalize: "capitalize",
  none: "normal-case",
}

interface OrnamentSpec {
  render: (opts: { rotated?: boolean; className?: string }) => ReactNode
  splitTopAsset?: string
  splitTopClassName?: string
  splitBgSize?: string
}

function CrestOrnament({ className }: { className?: string }) {
  const gradId = useId()

  return (
    <svg
      viewBox="0 0 800 32"
      fill="none"
      aria-hidden="true"
      className={cn("w-full max-w-4xl h-7 text-foreground/45", className)}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="20"
          y1="0"
          x2="780"
          y2="0"
        >
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="22%" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="78%" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="20" y1="16" x2="346" y2="16" stroke={`url(#${gradId})`} strokeWidth="1.25" />
      <line x1="454" y1="16" x2="780" y2="16" stroke={`url(#${gradId})`} strokeWidth="1.25" />
      <path
        d="M352 16 C364 16 368 8 378 8 C384 8 386 13 382 16 C378 19 374 16 376 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M448 16 C436 16 432 8 422 8 C416 8 414 13 418 16 C422 19 426 16 424 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <polygon
        points="400,6 410,16 400,26 390,16"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <polygon points="400,11 405,16 400,21 395,16" fill="currentColor" />
      <circle cx="338" cy="16" r="2" fill="currentColor" opacity="0.7" />
      <circle cx="462" cy="16" r="2" fill="currentColor" opacity="0.7" />
    </svg>
  )
}

function LaurelOrnament({ className }: { className?: string }) {
  const gradId = useId()

  return (
    <svg
      viewBox="0 0 800 34"
      fill="none"
      aria-hidden="true"
      className={cn("w-full max-w-4xl h-7 text-foreground/45", className)}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="24"
          y1="0"
          x2="776"
          y2="0"
        >
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="22%" stopColor="currentColor" stopOpacity="0.6" />
          <stop offset="78%" stopColor="currentColor" stopOpacity="0.6" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="24" y1="17" x2="322" y2="17" stroke={`url(#${gradId})`} strokeWidth="1.2" />
      <line x1="478" y1="17" x2="776" y2="17" stroke={`url(#${gradId})`} strokeWidth="1.2" />
      {/* Left laurel leaves */}
      <g fill="currentColor" opacity="0.85">
        <path d="M384 17 C376 11 368 11 363 16 C370 19 378 19 384 17 Z" />
        <path d="M372 17 C365 8 355 7 349 12 C357 16 365 17 372 17 Z" />
        <path d="M358 17 C351 24 342 26 335 22 C343 18 351 17 358 17 Z" />
        <path d="M344 17 C337 10 328 10 322 14 C330 17 337 17 344 17 Z" />
      </g>
      {/* Right laurel leaves */}
      <g fill="currentColor" opacity="0.85">
        <path d="M416 17 C424 11 432 11 437 16 C430 19 422 19 416 17 Z" />
        <path d="M428 17 C435 8 445 7 451 12 C443 16 435 17 428 17 Z" />
        <path d="M442 17 C449 24 458 26 465 22 C457 18 449 17 442 17 Z" />
        <path d="M456 17 C463 10 472 10 478 14 C470 17 463 17 456 17 Z" />
      </g>
      <circle cx="400" cy="17" r="3.5" fill="currentColor" />
      <circle cx="390" cy="17" r="1.5" fill="currentColor" opacity="0.7" />
      <circle cx="410" cy="17" r="1.5" fill="currentColor" opacity="0.7" />
    </svg>
  )
}

function GeometricOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 28"
      fill="none"
      aria-hidden="true"
      className={cn("w-full max-w-4xl h-6 text-foreground/45", className)}
    >
      <line x1="20" y1="14" x2="352" y2="14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <line x1="448" y1="14" x2="780" y2="14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <line x1="358" y1="9" x2="358" y2="19" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <line x1="442" y1="9" x2="442" y2="19" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="370" cy="14" r="1.8" fill="currentColor" opacity="0.65" />
      <circle cx="430" cy="14" r="1.8" fill="currentColor" opacity="0.65" />
      <polygon points="384,14 391,8 398,14 391,20" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.75" />
      <polygon points="402,14 409,8 416,14 409,20" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.75" />
      <polygon points="400,4 408,14 400,24 392,14" fill="currentColor" opacity="0.9" />
    </svg>
  )
}

const FLORAL_ORNAMENT: OrnamentSpec = {
  splitTopAsset: "/assets/illustrations/floral_ornament.svg",
  splitTopClassName: "h-12 sm:h-14 opacity-85 dark:opacity-90 dark:brightness-110",
  splitBgSize: "200% 240%",
  render: ({ rotated, className }) => (
    <div
      className={cn(
        "w-full max-w-md h-12 sm:h-14 overflow-hidden flex items-center justify-center pointer-events-none",
        rotated && "rotate-180",
        className
      )}
    >
      <Image
        src="/assets/illustrations/floral_ornament.svg"
        alt=""
        aria-hidden="true"
        width={1982}
        height={681}
        className="w-full h-auto scale-[1.18] opacity-85 dark:opacity-95 dark:brightness-110 select-none"
      />
    </div>
  ),
}

const ORNAMENTS: Record<SeparatorDesign, OrnamentSpec> = {
  classic: {
    splitTopAsset: "/assets/illustrations/separator.svg",
    splitTopClassName: "h-7 opacity-80 dark:opacity-90 dark:invert dark:hue-rotate-180",
    render: ({ rotated, className }) => (
      <Image
        src="/assets/illustrations/separator.svg"
        alt=""
        aria-hidden="true"
        width={1420}
        height={220}
        className={cn(
          "w-full max-w-5xl h-7 object-contain dark:invert dark:hue-rotate-180 opacity-80 dark:opacity-90 pointer-events-none",
          rotated && "rotate-180",
          className
        )}
      />
    ),
  },
  "design-two": FLORAL_ORNAMENT,
  floral: FLORAL_ORNAMENT,
  crest: {
    render: ({ rotated, className }) => (
      <CrestOrnament className={cn(rotated && "rotate-180", className)} />
    ),
  },
  laurel: {
    render: ({ rotated, className }) => (
      <LaurelOrnament className={cn(rotated && "rotate-180", className)} />
    ),
  },
  geometric: {
    render: ({ rotated, className }) => (
      <GeometricOrnament className={cn(rotated && "rotate-180", className)} />
    ),
  },
}

/**
 * Editorial section separator supporting multiple SVG ornament designs,
 * centered/shifted/split layouts, and configurable title casing.
 */
export function Separator({
  variant = "shifted",
  design = "classic",
  title = "A little about us",
  subtitle,
  textTransform = "uppercase",
  showBottom = true,
  className,
}: SeparatorProps) {
  const ornament = ORNAMENTS[design]
  const isShifted = variant === "shifted"
  const isSplit = variant === "split"

  return (
    <div
      className={cn(
        "w-full flex flex-col items-center justify-center py-6 select-none overflow-hidden my-4 gap-2.5",
        className
      )}
    >
      {/* Top ornament */}
      {isSplit && ornament.splitTopAsset ? (
        <div className="flex flex-row w-full max-w-5xl">
          <div
            aria-hidden="true"
            className={cn("flex-1 pointer-events-none", ornament.splitTopClassName)}
            style={{
              backgroundImage: `url('${ornament.splitTopAsset}')`,
              backgroundSize: ornament.splitBgSize ?? "200% 100%",
              backgroundPosition: "left center",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div
            aria-hidden="true"
            className={cn("flex-1 pointer-events-none", ornament.splitTopClassName)}
            style={{
              backgroundImage: `url('${ornament.splitTopAsset}')`,
              backgroundSize: ornament.splitBgSize ?? "200% 100%",
              backgroundPosition: "right center",
              backgroundRepeat: "no-repeat",
            }}
          />
        </div>
      ) : (
        ornament.render({
          className: cn(
            isShifted && "-translate-x-6 sm:-translate-x-14 transition-transform"
          ),
        })
      )}

      {/* Center title & optional subtitle */}
      {title && (
        <div className="flex flex-col items-center text-center px-4 py-0.5">
          <span
            className={cn(
              "text-xs sm:text-sm font-bold tracking-[0.25em] text-foreground/80",
              TEXT_TRANSFORM_CLASSES[textTransform]
            )}
          >
            {title}
          </span>
          {subtitle && (
            <span className="mt-1 text-[11px] sm:text-xs text-muted-foreground tracking-wide">
              {subtitle}
            </span>
          )}
        </div>
      )}

      {/* Bottom mirrored ornament */}
      {showBottom &&
        ornament.render({
          rotated: true,
          className: cn(
            isSplit && design === "classic" && "max-w-xs",
            isShifted && "translate-x-6 sm:translate-x-14 transition-transform"
          ),
        })}
    </div>
  )
}

/** Backwards-compatible alias for `Separator`. */
export const SectionSeparator = Separator
