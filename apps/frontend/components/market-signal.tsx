"use client"

import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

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

interface SignalCollection extends Collection {
    signalType: string
    signalValue: string
}

const SIGNAL_SLUGS = [
    "good-vibes-club-193977",
    "nakamigos",
    "azuki-elemental",
    "lilpudgys",
    "pudgypenguins",
    "doodles-official",
    "azuki",
    "mutant-ape-yacht-club"
]

function SkeletonCard() {
    return (
        <div className="flex-[0_0_calc((100%-64px)/5)] min-w-[240px] h-[200px] rounded-2xl overflow-hidden bg-background border border-border shadow-sm p-4 flex flex-col">
            <div className="h-6 w-24 bg-muted animate-pulse rounded-full" />
            <div className="flex-1 flex items-center justify-center">
                <div className="h-14 w-14 bg-muted animate-pulse rounded-full" />
            </div>
            <div className="h-5 w-24 bg-muted animate-pulse rounded-md mx-auto mb-3" />
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <div className="h-3 w-10 bg-muted animate-pulse rounded-md mb-1" />
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
                <div>
                    <div className="h-3 w-12 bg-muted animate-pulse rounded-md mb-1" />
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </div>
        </div>
    )
}

function getSignalInfo(collection: Collection): { type: string; value: string } {
    const stats = collection.stats?.stats1D
    if (!stats) return { type: "Trending", value: "" }

    const floorRatio = stats.floorPriceRatio || 0
    const volumeRatio = stats.volumeRatio || 0
    const saleCount = stats.saleCount || 0
    const uniqueBuyer = stats.uniqueBuyer || 0

    // Determine the most notable signal
    if (floorRatio > 0.03) {
        return { type: "Top Gainer", value: `${Math.round(floorRatio * 100)}%` }
    }
    if (floorRatio > 0.01) {
        return { type: "Floor Up", value: `${Math.round(floorRatio * 100)}%` }
    }
    if (volumeRatio > 0.5) {
        return { type: "Top Volume Up", value: `${Math.round(volumeRatio * 100)}%` }
    }
    if (volumeRatio > 0.2) {
        return { type: "Volume Up", value: `${Math.round(volumeRatio * 100)}%` }
    }
    if (saleCount > 20) {
        return { type: "Best Sales", value: `${Math.round(saleCount)}` }
    }
    if (saleCount > 10) {
        return { type: "Sales", value: `${Math.round(saleCount)}` }
    }
    if (uniqueBuyer > 10) {
        return { type: "Top Buyers", value: `${Math.round(uniqueBuyer)}` }
    }
    if (uniqueBuyer > 5) {
        return { type: "Buyers", value: `${Math.round(uniqueBuyer)}` }
    }

    return { type: "Trending", value: "" }
}

export function MarketSignal() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start", slidesToScroll: 1, dragFree: true })
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(true)
    const [collections, setCollections] = React.useState<SignalCollection[]>([])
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
                        "x-api-sign": "506a3889dd1366261a47909977ee2cde143d37ee1e8271c59319c326f83f1902.2083.1766434498"
                    },
                    body: JSON.stringify({
                        operationName: "CollectionBatch",
                        variables: {
                            collectionSlugs: SIGNAL_SLUGS,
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
                    // Filter out duplicates and add signal info
                    const uniqueCollections = json.data.collectionBatch
                        .filter(
                            (collection: Collection, index: number, self: Collection[]) =>
                                index === self.findIndex((c) => c.slug === collection.slug)
                        )
                        .map((collection: Collection) => {
                            const signal = getSignalInfo(collection)
                            return {
                                ...collection,
                                signalType: signal.type,
                                signalValue: signal.value
                            }
                        })
                    setCollections(uniqueCollections)
                }
            } catch (err) {
                console.error("Failed to fetch market signal collections:", err)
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
                <div>
                    <h3 className="text-2xl font-bold text-[#1E1E1E]">Market Signal</h3>
                    <p className="text-sm text-muted-foreground mt-1">Statistical Cycle: 24H</p>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full h-8 w-8 min-w-[32px] min-h-[32px] disabled:opacity-50"
                        disabled={!canScrollPrev}
                        onClick={() => emblaApi?.scrollPrev()}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full h-8 w-8 min-w-[32px] min-h-[32px] disabled:opacity-50"
                        disabled={!canScrollNext}
                        onClick={() => emblaApi?.scrollNext()}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-4 py-2">
                    {isLoading ? (
                        [...Array(5)].map((_, i) => <SkeletonCard key={i} />)
                    ) : (
                        collections.map((collection) => (
                            <SignalCard key={collection.slug} collection={collection} formatNumber={formatNumber} />
                        ))
                    )}
                </div>
            </div>
        </section>
    )
}

function SignalCard({ collection, formatNumber }: { collection: SignalCollection, formatNumber: (n: number) => string }) {
    const imageUrl = collection.imageUrl || collection.featuredImageUrl || collection.bannerImageUrl

    return (
        <Link href={`/collections/${collection.slug}`}>
            <div className="flex-[0_0_calc((100%-64px)/5)] min-w-[240px] h-[200px] rounded-2xl overflow-hidden bg-background border border-border shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer p-4 flex flex-col">
                {/* Signal Tag */}
                <div className="h-6 flex justify-center">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full truncate max-w-full">
                        {collection.signalType} {collection.signalValue}
                    </span>
                </div>

                {/* Collection Avatar */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="relative h-14 w-14 rounded-full overflow-hidden bg-muted ring-2 ring-border flex-shrink-0">
                        <img
                            src={imageUrl || "/placeholder.png"}
                            alt={collection.name}
                            className="w-full h-full object-cover"
                            onError={(e) => (e.currentTarget.src = "https://i.nfte.ai/ia/l101/1475152/5685392529409554312_1204539939.avif")}
                        />
                    </div>
                </div>

                {/* Collection Name */}
                <div className="text-center mb-3 h-5">
                    <h4 className="font-bold text-[#1E1E1E] text-sm truncate">{collection.name}</h4>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Floor</p>
                        <div className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                            {collection.stats?.collectionFloorPrice?.coin?.icon && (
                                <img src={collection.stats.collectionFloorPrice.coin.icon} alt="Coin" className="w-3 h-3 flex-shrink-0" />
                            )}
                            <span className="text-sm truncate">{collection.stats?.collectionFloorPrice?.floorPriceSource ? formatNumber(collection.stats.collectionFloorPrice.floorPriceSource) : "-"}</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Volume</p>
                        <div className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                            {collection.stats?.stats1D?.coin?.icon && (
                                <img src={collection.stats.stats1D.coin.icon} alt="Coin" className="w-3 h-3 flex-shrink-0" />
                            )}
                            <span className="text-sm truncate">{collection.stats?.stats1D?.volume ? formatNumber(collection.stats.stats1D.volume) : "-"}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
