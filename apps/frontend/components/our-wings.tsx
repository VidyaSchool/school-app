"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BlurImg } from "@/components/blur-image"
import { HangingGallery } from "@/components/hanging-gallery"
import { Button } from "@/components/ui/button"

const wingPrints = [
  {
    id: "ourwings-one",
    title: "Greenswap Showcase",
    caption: "Earthshot Pitch",
    image: "/assets/ourwings/one.jpeg",
    href: "/achievements",
    width: 1600,
    height: 739,
    alt: "Vidya School students presenting the Greenswap project at The Children's Earthshot",
  },
  {
    id: "ourwings-two",
    title: "The Children's Earthshot",
    caption: "Award Stage",
    image: "/assets/ourwings/two.jpeg",
    href: "/achievements",
    width: 1600,
    height: 1200,
    alt: "Vidya School finalists on stage receiving their Children's Earthshot certificate",
  },
  {
    id: "ourwings-three",
    title: "Greenswap Finalist",
    caption: "Earthshot Finalist",
    image: "/assets/ourwings/three.jpeg",
    href: "/achievements",
    width: 1600,
    height: 1200,
    alt: "Greenswap certificate as finalist for The Children's Earthshot to Build a Waste Free World",
  },
  {
    id: "ourwings-four",
    title: "Global Finalists",
    caption: "The Commons",
    image: "/assets/ourwings/four.jpeg",
    href: "/achievements",
    width: 1078,
    height: 1439,
    alt: "Vidya School team and global finalists gathered at The Children's Earthshot",
  },
]

export function OurWings() {
  return (
    <section id="our-wings" className="w-full py-4 md:py-8">
      {/* Decorative Separator — Matching VIDYA School brand design */}
      <div className="w-full flex flex-col items-center justify-center pt-6 sm:pt-10 pb-5 select-none overflow-hidden my-3 gap-2">
        <div className="flex flex-row w-full max-w-5xl">
          <div
            className="flex-1 h-7 opacity-80 dark:opacity-90 pointer-events-none dark:invert dark:hue-rotate-180"
            style={{
              backgroundImage: "url('/assets/illustrations/separator.svg')",
              backgroundSize: "200% 100%",
              backgroundPosition: "left center",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div
            className="flex-1 h-7 opacity-80 dark:opacity-90 pointer-events-none dark:invert dark:hue-rotate-180"
            style={{
              backgroundImage: "url('/assets/illustrations/separator.svg')",
              backgroundSize: "200% 100%",
              backgroundPosition: "right center",
              backgroundRepeat: "no-repeat",
            }}
          />
        </div>
        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-foreground/80 py-1">
          Our Wings
        </span>
        <BlurImg
          src="/assets/illustrations/separator.svg"
          alt="Separator ornament"
          loading="lazy"
          decoding="async"
          className="w-full max-w-xs h-7 object-contain dark:invert dark:hue-rotate-180 opacity-80 dark:opacity-90 pointer-events-none rotate-180"
        />
      </div>

      <HangingGallery prints={wingPrints} title="On the line" />

      {/* Footer Link to Full Academic Curriculum */}
      <div className="flex items-center justify-center mt-6 sm:mt-8">
        <Button asChild variant="outline" size="md">
          <Link href="/curriculum">
            <span>Explore Full Academic Curriculum</span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

export default OurWings
