export type GalleryItem = {
  id: string
  src: string
  alt: string
  href?: string
}

export interface HangingGalleryProps {
  items: GalleryItem[]
  /** Multiplier for wheel, drag, and velocity sway sensitivity (default: 1). */
  speed?: number
  /** Desktop card width in px; scales down to 150px on mobile (default: 220). */
  cardWidth?: number
  /** Horizontal gap between cards in px (default: 48). */
  gap?: number
  /** Accessible label for the gallery region. */
  ariaLabel?: string
  /** Optional extra classes for the stage wrapper. */
  className?: string
}
