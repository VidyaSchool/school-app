import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroSectionShell } from "@/components/hero-section-shell"
import { cn } from "@/lib/utils"

export interface HeroSectionProps {
  offsetHeader?: boolean
  className?: string
}

export function HeroSection({ offsetHeader = true, className }: HeroSectionProps = {}) {
  const staticSlide0 = (
    <section
      id="hero"
      aria-label="Welcome to VidyaSchool"
      className={cn(
        "relative flex min-h-screen lg:h-[100dvh] lg:min-h-[100dvh] w-full flex-col justify-center items-center overflow-x-clip pb-4 sm:pb-6 lg:pb-0",
        offsetHeader ? "-mt-[66px] md:-mt-[72px] pt-[76px] sm:pt-[82px] lg:pt-[72px]" : "pt-16 sm:pt-20 lg:pt-24",
        className
      )}
    >
      <div className="relative z-10 mx-auto max-w-[1480px] w-full px-2 sm:px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center select-none">
        <div className="relative w-full flex items-center">
          <div className="relative w-full overflow-hidden flex items-center">
            <div className="flex w-full h-full items-center">
              <div
                className="w-full min-w-full max-w-full h-full shrink-0 flex items-center justify-center relative overflow-hidden px-1 lg:px-0"
                style={{ width: "100%", flex: "0 0 100%" }}
              >
                <div className="grid w-full h-full grid-cols-1 items-center gap-8 py-6 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16 max-w-[1380px] mx-auto pb-4 lg:pb-16">
                  <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6 px-4 sm:px-6 lg:px-0 lg:pl-10 xl:pl-12">
                    <div className="space-y-3 text-center sm:space-y-5 lg:space-y-6 lg:text-left">
                      <h1 className="text-[clamp(1.75rem,5vw+0.75rem,4.5rem)] tracking-tight text-foreground leading-[1.08] text-balance">
                        Empowering Minds, Shaping Futures
                      </h1>

                      <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg lg:mx-0">
                        Welcome to VidyaSchool, where academic excellence meets holistic development. Discover our wings, modern labs, arts programs, and vibrant student community.
                      </p>

                      <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                        <Button asChild variant="default" size="md" className="w-full sm:w-auto">
                          <Link href="/docs/compliance/mandatory-disclosure">
                            <span>Mandatory Public Disclosure</span>
                            <ArrowRight className="size-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="order-1 relative aspect-square sm:aspect-[4/3] min-h-[280px] sm:min-h-[380px] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-[75dvh] flex items-center justify-center">
                    <div className="relative h-full w-full flex items-center justify-center translate-x-0 lg:translate-x-6">
                      <div className="absolute inset-0 pointer-events-none select-none z-0 flex items-center justify-center">
                        <Image
                          src="/assets/illustrations/hero_section.webp"
                          alt="Hero Illustration"
                          fill
                          className="object-contain p-2 sm:p-4"
                          loading="eager"
                          fetchPriority="low"
                          quality={75}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            type="button"
            className={cn(
              "absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30",
              "size-10 sm:size-12 rounded-full cursor-pointer",
              "backdrop-blur-md shadow-lg transition-all duration-200",
              "bg-background/85 hover:bg-background text-foreground border border-border/80 shadow-black/5 dark:shadow-black/20"
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-5 sm:size-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            type="button"
            className={cn(
              "absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30",
              "size-10 sm:size-12 rounded-full cursor-pointer",
              "backdrop-blur-md shadow-lg transition-all duration-200",
              "bg-background/85 hover:bg-background text-foreground border border-border/80 shadow-black/5 dark:shadow-black/20"
            )}
            aria-label="Next slide"
          >
            <ChevronRight className="size-5 sm:size-6" />
          </Button>
        </div>
      </div>
    </section>
  )

  return (
    <HeroSectionShell
      offsetHeader={offsetHeader}
      className={className}
      fallback={staticSlide0}
    />
  )
}
