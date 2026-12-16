import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { GalleryItem } from "@/types/gallery"
import { InViewRender } from "@/components/in-view-render"
import { LazyHangingGallery } from "@/components/lazy-hanging-gallery"
import { Button } from "@/components/ui/button"

const wingItems: GalleryItem[] = [
  {
    id: "ourwings-one",
    src: "/assets/ourwings/one.jpeg",
    alt: "Vidya School students presenting the Greenswap project at The Children's Earthshot",
    href: "/achievements",
  },
  {
    id: "ourwings-two",
    src: "/assets/ourwings/two.jpeg",
    alt: "Vidya School finalists on stage receiving their Children's Earthshot certificate",
    href: "/achievements",
  },
  {
    id: "ourwings-three",
    src: "/assets/ourwings/three.jpeg",
    alt: "Greenswap certificate as finalist for The Children's Earthshot to Build a Waste Free World",
    href: "/achievements",
  },
  {
    id: "ourwings-four",
    src: "/assets/ourwings/four.jpeg",
    alt: "Vidya School team and global finalists gathered at The Children's Earthshot",
    href: "/achievements",
  },
]

export function OurWings() {
  return (
    <section id="our-wings" className="w-full py-4 md:py-8">
      <InViewRender
        defer
        rootMargin="480px 0px"
        fallback={
          <div className="relative my-6 sm:my-10 h-[330px] sm:h-[420px] w-full overflow-hidden" aria-hidden="true">
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-4 z-10 h-20 w-full text-foreground/45"
            >
              <path
                d="M 0 10 Q 720 74 1440 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        }
        className="w-full"
      >
        <LazyHangingGallery
          items={wingItems}
          ariaLabel="Our Wings Hanging Gallery"
        />
      </InViewRender>

      {/* Footer Link to Full Academic Curriculum */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 flex items-center justify-center mt-6 sm:mt-8">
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
