import dynamic from "next/dynamic"
import Image from "next/image"
import { InViewRender } from "@/components/in-view-render"
import { Separator } from "@/components/section-separator"

const VideoModal = dynamic(() => import("@/components/video-modal"), {
  loading: () => <div className="w-full aspect-video rounded-2xl bg-muted/20 animate-pulse" />,
})

/** Home page About section featuring the campus film modal and highlights. */
export function AboutSection() {
  return (
    <InViewRender minHeight="380px" rootMargin="200px 0px" className="w-full">
	<Separator
		variant="shifted"
		design="classic"
		title="A little about us"
		textTransform="uppercase"
	/>
      <section
        id="about"
        className="relative isolate w-full mt-16 md:mt-24 py-10 md:py-16 overflow-hidden bg-card/20 border-y border-border/70 shadow-sm"
      >
        {/* Section Background: founder_bg.webp */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <Image
            src="/assets/illustrations/founder_bg.webp"
            alt="Founder Background"
            fill
            sizes="100vw"
            className="object-cover select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-background/55 dark:bg-background/70" />
        </div>

        {/* Inner Content constrained to max-w-[1380px] */}
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <VideoModal videoSrc="https://www.youtube.com/embed/i0-L5cNqhX4?si=az0znDqX31n4njps" />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5 bg-background/85 dark:bg-background/90 max-sm:backdrop-blur-none sm:backdrop-blur-md sm:bg-background/80 sm:dark:bg-background/85 p-6 sm:p-8 rounded-2xl border border-border/50 shadow-md">
              <p className="text-lg sm:text-xl font-semibold text-foreground leading-relaxed">
                &ldquo;It&apos;s like a home to me. It&apos;s the place where I grow as a person, get exposed to new ideas, learn and reach for my dreams.&rdquo;
              </p>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Here&apos;s a short film with the students, teachers, and staff talking about what makes the VIDYA School different and what it means to them.
              </p>

              <div className="space-y-2.5 pt-1 text-sm text-muted-foreground">
                <p>✓ <span className="font-medium text-foreground">Holistic Growth</span> — Fostering personal development alongside academic excellence.</p>
                <p>✓ <span className="font-medium text-foreground">New Ideas &amp; Exposure</span> — Broadening horizons through visual and physical digital learning.</p>
                <p>✓ <span className="font-medium text-foreground">A Nurturing Community</span> — A second home where students, teachers, and staff grow together.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </InViewRender>
  )
}
