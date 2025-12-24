"use client"

import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@/components/ui/button"
import { HERO_SLIDES } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function HeroBanner() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 }) as any])
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  React.useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }
    emblaApi.on("select", onSelect)
    onSelect()
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi])

  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 py-8 rounded-xl">
        <div ref={emblaRef} className="overflow-hidden rounded-3xl bg-[#F8F4EF]">
          <div className="flex">
            {HERO_SLIDES.map((slide) => (
              <div key={slide.id} className="relative min-w-0 flex-[0_0_100%] h-[460px] md:h-auto md:flex md:flex-row md:items-center md:gap-12 px-6 py-6 md:px-12 md:py-16 lg:px-24">
                {/* Mobile Image - shown only on mobile, at top */}
                <div className="relative w-full h-[180px] md:hidden rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="object-cover w-full h-full"
                  />
                  {/* Floating Collection Card - Mobile */}
                  <div className="absolute bottom-3 left-3 p-2 bg-white/90 backdrop-blur-md rounded-lg flex items-center gap-2 shadow-lg max-w-[80%]">
                    <img src={slide.collectionImage} className="w-10 h-10 rounded-lg object-cover" alt="Collection Icon" />
                    <div className="overflow-hidden">
                      <p className="font-bold text-xs truncate text-[#1E1E1E]">{slide.title}</p>
                      <div className="flex items-center gap-1">
                        <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" className="w-3 h-3" alt="Verified" />
                        <span className="text-[10px] text-[#666666]">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Text Content - Mobile */}
                <div className="md:hidden mt-4">
                  <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] mb-2 line-clamp-2">
                    {slide.title}
                  </h2>
                  <p className="text-sm text-[#666666] leading-relaxed line-clamp-2">
                    {slide.description}
                  </p>
                </div>

                {/* Button - Mobile (fixed position from bottom) */}
                <div className="md:hidden absolute bottom-10 left-6 right-6">
                  <Button size="lg" className="rounded-xl px-8 py-4 text-base font-bold bg-[#1E1E1E] text-white hover:bg-[#1E1E1E]/90 w-full">
                    {slide.buttonText}
                  </Button>
                </div>

                {/* Text Content - Desktop */}
                <div className="hidden md:block flex-1 max-w-xl z-10">
                  <h2 className="text-4xl font-bold tracking-tight text-[#1E1E1E] lg:text-5xl mb-6">
                    {slide.title}
                  </h2>
                  <p className="text-lg text-[#666666] mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                  <Button size="lg" className="rounded-xl px-12 py-6 text-lg font-bold bg-[#1E1E1E] text-white hover:bg-[#1E1E1E]/90">
                    {slide.buttonText}
                  </Button>
                </div>

                {/* Right Image - Desktop only */}
                <div className="flex-1 relative h-[400px] w-full hidden md:block rounded-2xl overflow-hidden shadow-2xl skew-y-[-2deg] rotate-2 transition-transform hover:rotate-0 hover:skew-y-0 duration-500">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="object-cover w-full h-full"
                  />

                  {/* Floating Collection Card - Desktop */}
                  <div className="absolute bottom-6 left-6 p-3 bg-white/90 backdrop-blur-md rounded-xl flex items-center gap-3 shadow-lg max-w-[80%]">
                    <img src={slide.collectionImage} className="w-12 h-12 rounded-lg object-cover" alt="Collection Icon" />
                    <div className="overflow-hidden">
                      <p className="font-bold text-sm truncate text-[#1E1E1E]">{slide.title}</p>
                      <div className="flex items-center gap-1">
                        <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" className="w-4 h-4" alt="Verified" />
                        <span className="text-xs text-[#666666]">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 gap-2 pb-2">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              className={cn(
                "h-2 w-2 rounded-full transition-all duration-300",
                index === selectedIndex ? "w-8 bg-[#1E1E1E]" : "bg-[#1E1E1E]/20 hover:bg-[#1E1E1E]/40"
              )}
              onClick={() => emblaApi?.scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}