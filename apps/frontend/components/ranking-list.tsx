"use client"

import * as React from "react"
import Link from "next/link"
import { Flame, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RankingNode {
    ownerCount: number
    assetCount: number
    nftCount: number
    totalVolume: number
    floorPriceRatio: number
    saleCount: number
    uniqueBuyer: number
    totalListingCount: number
    volume: number
    volumeRatio: number
    coin: {
        icon: string
        symbol: string
    }
    collection: {
        name: string
        imageUrl: string
        isVerified: boolean
        slug: string
    }
    volumeHistory: number[]
    collectionFloorPrice: {
        floorPriceSource: number
        coin: {
            name: string
            icon: string
        }
    }
}

function SkeletonItem({ index }: { index: number }) {
    return (
        <div className="group flex items-center rounded-xl p-3">
            <div className="w-12">
                <div className="h-5 w-5 bg-muted animate-pulse rounded" />
            </div>
            <div className="flex-1 flex items-center gap-3">
                <div className="h-12 w-12 bg-muted animate-pulse rounded-xl" />
                <div className="h-4 w-24 bg-muted animate-pulse rounded-md" />
            </div>
            <div className="text-right w-24 sm:w-32">
                <div className="h-4 w-16 bg-muted animate-pulse rounded-md ml-auto" />
            </div>
            <div className="text-right w-24 sm:w-32">
                <div className="h-4 w-16 bg-muted animate-pulse rounded-md ml-auto" />
            </div>
        </div>
    )
}

export function RankingList() {
    const [activeTab, setActiveTab] = React.useState<"top" | "trending">("top")
    const [timeRange, setTimeRange] = React.useState("1d")
    const [rankings, setRankings] = React.useState<RankingNode[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)

    const fetchRankings = React.useCallback(async () => {
        setIsLoading(true)
        setError(null)

        const levelMap: Record<string, string> = {
            "15m": "M15",
            "1h": "L1H",
            "3h": "L3H",
            "12h": "L12H",
            "1d": "L1D",
            "3d": "L3D",
            "7d": "L7D"
        }

        try {
            const response = await fetch("https://api.element.market/graphql?args=CollectionHighRanking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "d6b356907a9339381c9d89c3b7a194a12cdf4f16f5f9de6e78ecc5ca711d5fbe.4531.1766406348"
                },
                body: JSON.stringify({
                    operationName: "CollectionHighRanking",
                    variables: {
                        first: 10,
                        levelType: levelMap[timeRange] || "L1D",
                        sortByType: activeTab === "top" ? "Volume" : "Trades",
                        blockChain: {
                            chain: "polygon",
                            chainId: "0x89"
                        },
                        isAsc: false
                    },
                    query: `query CollectionHighRanking($before: String, $after: String, $first: Int, $last: Int, $category: String, $sortByType: String, $levelType: String, $blockChain: BlockChainInput, $isAsc: Boolean) {
  collectionHighRanking(
    before: $before
    after: $after
    first: $first
    last: $last
    category: $category
    sortByType: $sortByType
    levelType: $levelType
    blockChain: $blockChain
    isAsc: $isAsc
  ) {
    edges {
      node {
        ownerCount
        assetCount
        nftCount
        totalVolume
        floorPriceRatio
        saleCount
        uniqueBuyer
        totalListingCount
        volume
        volumeRatio
        coin {
          icon
          symbol
        }
        collection {
          name
          imageUrl
          isVerified
          slug
        }
        volumeHistory
        collectionFloorPrice {
          floorPriceSource
          coin {
            name
            icon
          }
        }
      }
    }
  }
}`
                })
            })

            const json = await response.json()
            if (json.data?.collectionHighRanking?.edges) {
                setRankings(json.data.collectionHighRanking.edges.map((e: { node: RankingNode }) => e.node))
            } else {
                throw new Error("No data received")
            }
        } catch (err) {
            console.error("Fetch error:", err)
            setError("Failed to load rankings")
        } finally {
            setIsLoading(false)
        }
    }, [activeTab, timeRange])

    React.useEffect(() => {
        fetchRankings()
    }, [fetchRankings])

    const formatNumber = (num: number) => {
        if (!num) return "0"
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
        if (num >= 1000) return (num / 1000).toFixed(1) + "K"
        return num.toFixed(2)
    }

    return (
        <section className="mx-auto max-w-[1440px] px-6 py-12">
            <div className="flex flex-col gap-6">
                {/* Header Section */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <h3 className="text-2xl font-bold text-[#1E1E1E]">Real Time Data Tracking</h3>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        {/* Top/Trending Toggle */}
                        <div className="flex items-center justify-center rounded-xl bg-muted/50 p-1 w-full sm:w-auto">
                            <button
                                onClick={() => setActiveTab("top")}
                                className={cn(
                                    "flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all flex-1 sm:flex-none",
                                    activeTab === "top" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <Flame className={cn("w-4 h-4", activeTab === "top" ? "text-orange-500" : "")} />
                                Top
                            </button>
                            <button
                                onClick={() => setActiveTab("trending")}
                                className={cn(
                                    "flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all flex-1 sm:flex-none",
                                    activeTab === "trending" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <Rocket className={cn("w-4 h-4", activeTab === "trending" ? "text-blue-500" : "")} />
                                Trending
                            </button>
                        </div>

                        {/* Time Filter and View All */}
                        <div className="flex items-center gap-2">
                            <div className="flex items-center rounded-xl bg-muted/50 p-1 flex-1 sm:flex-none">
                                {["15m", "1h", "3h", "1d", "7d"].map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => setTimeRange(time)}
                                        className={cn(
                                            "rounded-lg px-3 py-2 text-sm font-medium transition-all",
                                            timeRange === time ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>

                            <Link href="/rankinglist">
                                <Button variant="outline" className="text-muted-foreground hover:text-foreground h-10">
                                    View All
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                {error ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-4">
                        <p className="text-sm text-red-500 font-medium">{error}</p>
                        <Button onClick={fetchRankings} variant="outline" className="rounded-xl">Retry</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center px-4 py-2 text-sm font-medium text-muted-foreground">
                                <div className="w-12">#</div>
                                <div className="flex-1">Collection</div>
                                <div className="text-right w-24 sm:w-32">Floor Price</div>
                                <div className="text-right w-24 sm:w-32">Volume</div>
                            </div>
                            {isLoading ? (
                                [...Array(5)].map((_, i) => <SkeletonItem key={i} index={i + 1} />)
                            ) : (
                                rankings.slice(0, 5).map((node, index) => (
                                    <RankingItem key={node.collection.slug} node={node} index={index + 1} formatNumber={formatNumber} />
                                ))
                            )}
                        </div>

                        <div className="hidden md:flex flex-col gap-2">
                            <div className="flex items-center px-4 py-2 text-sm font-medium text-muted-foreground">
                                <div className="w-12">#</div>
                                <div className="flex-1">Collection</div>
                                <div className="text-right w-32">Floor Price</div>
                                <div className="text-right w-32">Volume</div>
                            </div>
                            {isLoading ? (
                                [...Array(5)].map((_, i) => <SkeletonItem key={i} index={i + 6} />)
                            ) : (
                                rankings.slice(5, 10).map((node, index) => (
                                    <RankingItem key={node.collection.slug} node={node} index={index + 6} formatNumber={formatNumber} />
                                ))
                            )}
                        </div>
                    </div>
                )}

            </div>
        </section>
    )
}

function RankingItem({ node, index, formatNumber }: { node: RankingNode, index: number, formatNumber: (n: number) => string }) {
    return (
        <Link href={`/collections/${node.collection.slug}`}>
            <div className="group flex items-center rounded-xl p-3 hover:bg-muted/40 transition-colors cursor-pointer">
                <div className="w-12 font-bold text-lg text-[#1E1E1E]">{index}</div>
                <div className="flex-1 flex items-center gap-3">
                    <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-muted">
                        <img
                            src={node.collection.imageUrl || "/placeholder.png"}
                            alt={node.collection.name}
                            className="w-full h-full object-cover"
                            onError={(e) => (e.currentTarget.src = "https://i.nfte.ai/ia/l101/1475152/5685392529409554312_1204539939.avif")}
                        />
                    </div>
                    <div className="font-bold text-[#1E1E1E] flex items-center gap-1">
                        <span className="truncate max-w-[120px] sm:max-w-xs">{node.collection.name}</span>
                        {node.collection.isVerified && (
                            <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="Verified" className="w-4 h-4" />
                        )}
                    </div>
                </div>
                <div className="text-right w-24 sm:w-32">
                    <div className="flex items-center justify-end gap-1">
                        {node.collectionFloorPrice?.coin?.icon && (
                            <img src={node.collectionFloorPrice.coin.icon} alt="Coin" className="w-3 h-3" />
                        )}
                        <span className="font-bold text-[#1E1E1E]">
                            {node.collectionFloorPrice?.floorPriceSource ? formatNumber(node.collectionFloorPrice.floorPriceSource) : "-"}
                        </span>
                    </div>
                </div>
                <div className="text-right w-24 sm:w-32">
                    <div className="flex items-center justify-end gap-1">
                        {node.coin?.icon && (
                            <img src={node.coin.icon} alt={node.coin.symbol} className="w-3 h-3" />
                        )}
                        <span className="font-bold text-[#1E1E1E]">{formatNumber(node.volume)}</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}
