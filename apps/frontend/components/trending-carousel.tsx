"use client"

import * as React from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CollectionStats {
    collectionFloorPrice: {
        floorPriceSource: number
        coin: {
            name: string
            icon: string
        }
    }
    stats1D: {
        saleCount: number
        uniqueBuyer: number
        floorPriceRatio: number
        totalVolume: number
        volume: number
        volumeRatio: number
        coin: {
            name: string
            icon: string
        }
    }
}

interface Collection {
    name: string
    featuredImageUrl: string
    bannerImageUrl: string
    isVerified: boolean
    slug: string
    imageUrl: string
    stats: CollectionStats
}

const TRENDING_SLUGS = [
    "meta-legends",
    "fly-the-kite-3",
    "cambria-islands",
    "infinex-patrons",
    "checks",
    "dino-gotchis-2",
    "doodles-official",
    "good-vibes-club-193977",
    "art-blocks-c81456",
    "kaito-genesis-5",
    "element-pass-standard",
    "element-pass-genesis"
]

function SkeletonCard() {
    return (
        <div className="flex-[0_0_280px] sm:flex-[0_0_320px] rounded-2xl overflow-hidden bg-background border border-border shadow-sm">
            <div className="aspect-[4/3] bg-muted animate-pulse" />
            <div className="p-4">
                <div className="flex items-center gap-1 mb-4">
                    <div className="h-5 w-32 bg-muted animate-pulse rounded-md" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="h-3 w-10 bg-muted animate-pulse rounded-md mb-2" />
                        <div className="h-5 w-16 bg-muted animate-pulse rounded-md" />
                    </div>
                    <div>
                        <div className="h-3 w-16 bg-muted animate-pulse rounded-md mb-2" />
                        <div className="h-5 w-16 bg-muted animate-pulse rounded-md" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export function TrendingCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start", dragFree: true })
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(true)
    const [collections, setCollections] = React.useState<Collection[]>([])
    const [isLoading, setIsLoading] = React.useState(true)

    React.useEffect(() => {
        if (!emblaApi) return
        const onSelect = () => {
            setCanScrollPrev(emblaApi.canScrollPrev())
            setCanScrollNext(emblaApi.canScrollNext())
        }
        emblaApi.on("select", onSelect)
        emblaApi.on("reInit", onSelect)
        onSelect()
        return () => {
            emblaApi.off("select", onSelect)
            emblaApi.off("reInit", onSelect)
        }
    }, [emblaApi])

    // Reinitialize carousel when collections change
    React.useEffect(() => {
        if (emblaApi && collections.length > 0) {
            emblaApi.reInit()
        }
    }, [emblaApi, collections])

    React.useEffect(() => {
        const fetchCollections = async () => {
            setIsLoading(true)
            try {
                const response = await fetch("https://api.element.market/graphql?args=CollectionBatch", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                        "x-api-sign": "d744ba929d940fcb75fc9ebf2783d88fc6574592e6f6117d5570381f5671fb99.7075.1766434257"
                    },
                    body: JSON.stringify({
                        operationName: "CollectionBatch",
                        variables: {
                            collectionSlugs: TRENDING_SLUGS,
                            realtime: false
                        },
                        query: `query CollectionBatch($collectionSlugs: [String!], $realtime: Boolean) {
  collectionBatch(collectionSlugs: $collectionSlugs) {
    name
    featuredImageUrl
    bannerImageUrl
    isVerified
    slug
    imageUrl
    stats(realtime: $realtime) {
      collectionFloorPrice {
        floorPriceSource
        coin {
          name
          icon
        }
      }
      stats1D {
        saleCount
        uniqueBuyer
        floorPriceRatio
        totalVolume
        volume
        volumeRatio
        coin {
          name
          icon
        }
      }
    }
  }
}`
                    })
                })

                const json = await response.json()
                if (json.data?.collectionBatch) {
                    // Filter out duplicates by slug
                    const uniqueCollections = json.data.collectionBatch.filter(
                        (collection: Collection, index: number, self: Collection[]) =>
                            index === self.findIndex((c) => c.slug === collection.slug)
                    )
                    setCollections(uniqueCollections)
                }
            } catch (err) {
                console.error("Failed to fetch trending collections:", err)
            } finally {
                setIsLoading(false)
            }
        }

        fetchCollections()
    }, [])

    const formatNumber = (num: number) => {
        if (!num) return "0"
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
        if (num >= 1000) return (num / 1000).toFixed(1) + "K"
        if (num < 0.01) return num.toFixed(4)
        return num.toFixed(2)
    }

    return (
        <section className="mx-auto max-w-[1440px] px-6 py-12">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-[#1E1E1E]">Trending Now</h3>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full h-8 w-8 disabled:opacity-50"
                        disabled={!canScrollPrev}
                        onClick={() => emblaApi?.scrollPrev()}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full h-8 w-8 disabled:opacity-50"
                        disabled={!canScrollNext}
                        onClick={() => emblaApi?.scrollNext()}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="overflow-hidden -mx-6 px-6" ref={emblaRef}>
                <div className="flex gap-4">
                    {isLoading ? (
                        [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
                    ) : (
                        collections.map((collection) => (
                            <TrendingCard key={collection.slug} collection={collection} formatNumber={formatNumber} />
                        ))
                    )}
                </div>
            </div>
        </section>
    )
}

function TrendingCard({ collection, formatNumber }: { collection: Collection, formatNumber: (n: number) => string }) {
    const imageUrl = collection.featuredImageUrl || collection.bannerImageUrl || collection.imageUrl

    return (
        <Link href={`/collections/${collection.slug}`} className="flex-[0_0_280px] sm:flex-[0_0_320px] block">
            <div className="h-full rounded-2xl overflow-hidden bg-background border border-border shadow-sm hover:shadow-md transition-all cursor-pointer group">
                {/* Card Top / Image */}
                <div className="h-[210px] sm:h-[240px] relative bg-muted overflow-hidden">
                    <img
                        src={imageUrl || "/placeholder.png"}
                        alt={collection.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => (e.currentTarget.src = "https://i.nfte.ai/ia/l101/1475152/5685392529409554312_1204539939.avif")}
                    />
                </div>

                {/* Card Bottom / Info */}
                <div className="p-4">
                    <div className="flex items-center gap-1 mb-4 h-6">
                        <h4 className="font-bold text-[#1E1E1E] truncate flex-1">{collection.name}</h4>
                        {collection.isVerified && (
                            <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="Verified" className="w-4 h-4 flex-shrink-0" />
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Floor</p>
                            <div className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                                {collection.stats?.collectionFloorPrice?.coin?.icon && (
                                    <img src={collection.stats.collectionFloorPrice.coin.icon} alt="Coin" className="w-3 h-3" />
                                )}
                                <span>{collection.stats?.collectionFloorPrice?.floorPriceSource ? formatNumber(collection.stats.collectionFloorPrice.floorPriceSource) : "-"}</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">24h Volume</p>
                            <div className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                                {collection.stats?.stats1D?.coin?.icon && (
                                    <img src={collection.stats.stats1D.coin.icon} alt="Coin" className="w-3 h-3" />
                                )}
                                <span>{collection.stats?.stats1D?.volume ? formatNumber(collection.stats.stats1D.volume) : "-"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
