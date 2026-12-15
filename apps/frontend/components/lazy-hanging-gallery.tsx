"use client"

import dynamic from "next/dynamic"
import type { GalleryItem } from "@/types/gallery"

const HangingGallery = dynamic(
  () => import("@/components/hanging-gallery").then((m) => m.HangingGallery),
  {
    ssr: false,
    loading: () => (
      <div className="my-6 sm:my-10 h-[330px] sm:h-[420px] w-full" aria-hidden="true" />
    ),
  }
)

export function LazyHangingGallery({
  items,
  ariaLabel,
}: {
  items: GalleryItem[]
  ariaLabel?: string
}) {
  return <HangingGallery items={items} ariaLabel={ariaLabel} />
}
