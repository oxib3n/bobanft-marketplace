"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"
import { Flame, Rocket, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

function Sparkline({ data }: { data?: number[] }) {
    if (!data || data.length === 0) return <div className="h-6" />
    const points = data.slice(-7)
    const max = Math.max(...points)
    return (
        <div className="flex items-end gap-[2px] h-6 justify-end mr-4">
            {points.map((val, i) => {
                const height = max > 0 ? (val / max) * 100 : 10
                return (
                    <div
                        key={i}
                        className="w-[3px] bg-foreground/20 rounded-t-[1px]"
                        style={{ height: `${Math.max(height, 5)}%` }}
                    />
                )
            })}
        </div>
    )
}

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

function SkeletonRow({ index }: { index: number }) {
    return (
        <tr className="border-b border-border/10 cursor-wait">
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="h-4 w-4 bg-muted animate-pulse rounded" />
            </td>
            <td className="px-3 md:px-4 py-4">
                <div className="flex items-center gap-2 md:gap-3">
                    <div className="h-9 w-9 md:h-10 md:w-10 bg-muted animate-pulse rounded-lg" />
                    <div className="h-4 w-24 md:w-32 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-16 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4">
                <div className="flex justify-end">
                    <div className="h-4 w-16 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end">
                    <div className="h-4 w-12 bg-muted animate-pulse rounded-md" />
                </div>
            </td>
            <td className="px-3 md:px-4 py-4 hidden md:table-cell">
                <div className="flex justify-end items-end gap-1 h-6">
                    {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <div key={i} className="w-[3px] bg-muted animate-pulse rounded-t-[1px]" style={{ height: `${20 + (i * 10) % 80}%` }} />
                    ))}
                </div>
            </td>
        </tr>
    )
}

function RankingTableSkeleton({ timeRange }: { timeRange: string }) {
    return (
        <table className="w-full text-left border-collapse min-w-[320px]">
            <thead>
                <tr className="border-b border-border/50 bg-muted/5">
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground w-10 md:w-12 hidden md:table-cell">#</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground min-w-[160px] md:min-w-[260px]">Collection</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Floor Price</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">{timeRange} %</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-foreground text-right md:border-l md:border-border/10">Volume</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">{timeRange} %</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Sales</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">Buyers</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Listed</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">Items</th>
                    <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right min-w-[100px] border-l border-border/10 hidden md:table-cell">History</th>
                </tr>
            </thead>
            <tbody>
                {[...Array(10)].map((_, i) => (
                    <SkeletonRow key={i} index={i} />
                ))}
            </tbody>
        </table>
    )
}

export default function RankingListPage() {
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
                        first: 100,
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
                setRankings(json.data.collectionHighRanking.edges.map((e: any) => e.node))
            } else {
                throw new Error("No data received")
            }
        } catch (err) {
            console.error("Fetch error:", err)
            setError("Failed to load rankings. Please try again later.")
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

    const formatPercent = (ratio: number) => {
        if (!ratio) return "0.00%"
        const val = ratio * 100
        const sign = val >= 0 ? "+" : ""
        return `${sign}${val.toFixed(2)}%`
    }

    return (
        <div className="min-h-screen bg-background font-sans text-foreground">
            <Header />

            <main className="mx-auto max-w-[1440px] px-4 md:px-6 py-8">
                {/* Hero Section */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1E1E1E] mb-1">Real Time Data Tracking</h1>
                    <p className="text-xs md:text-sm text-muted-foreground">Top NFTs ranked by volume, floor price and other statistics.</p>
                </div>

                {/* Filters Section */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
                    {/* Left Tabs */}
                    <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-2xl w-full md:w-fit overflow-x-auto no-scrollbar">
                        <button
                            onClick={() => setActiveTab("trending")}
                            className={cn(
                                "flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap flex-1 md:flex-none",
                                activeTab === "trending" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Rocket className={cn("w-4 h-4", activeTab === "trending" ? "text-blue-500" : "")} />
                            Trending
                        </button>
                        <button
                            onClick={() => setActiveTab("top")}
                            className={cn(
                                "flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap flex-1 md:flex-none",
                                activeTab === "top" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Flame className={cn("w-4 h-4", activeTab === "top" ? "text-orange-500" : "")} />
                            Top
                        </button>
                    </div>

                    {/* Right Controls - Time Range */}
                    <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-2xl overflow-x-auto no-scrollbar">
                        {["15m", "1h", "3h", "12h", "1d", "3d", "7d"].map((time) => (
                            <button
                                key={time}
                                onClick={() => setTimeRange(time)}
                                className={cn(
                                    "px-3 md:px-3.5 py-2 rounded-xl text-[10px] md:text-xs font-bold transition-all whitespace-nowrap",
                                    timeRange === time ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-background rounded-3xl">
                    <div className="overflow-x-auto no-scrollbar">
                        {isLoading ? (
                            <RankingTableSkeleton timeRange={timeRange} />
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-20 gap-4">
                                <p className="text-sm text-red-500 font-medium">{error}</p>
                                <Button onClick={fetchRankings} variant="outline" className="rounded-xl">Retry</Button>
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse min-w-[320px]">
                                <thead>
                                    <tr className="border-b border-border/50 bg-muted/5">
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground w-10 md:w-12 hidden md:table-cell">#</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground min-w-[160px] md:min-w-[260px]">Collection</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Floor Price</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">{timeRange} %</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-foreground text-right md:border-l md:border-border/10">Volume</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">{timeRange} %</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Sales</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">Buyers</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right border-l border-border/10 hidden md:table-cell">Listed</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right hidden md:table-cell">Items</th>
                                        <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-muted-foreground text-right min-w-[100px] border-l border-border/10 hidden md:table-cell">History</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/30">
                                    {rankings.map((node, index) => (
                                        <tr key={node.collection.slug} className="group hover:bg-muted/10 transition-colors cursor-pointer">
                                            <td className="px-3 md:px-4 py-3 text-xs md:text-sm font-bold text-[#1E1E1E] hidden md:table-cell">{index + 1}</td>
                                            <td className="px-3 md:px-4 py-3">
                                                <div className="flex items-center gap-2 md:gap-3">
                                                    <div className="relative h-9 w-9 md:h-10 md:w-10 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                                                        <img
                                                            src={node.collection.imageUrl || "/placeholder.png"}
                                                            alt={node.collection.name}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => (e.currentTarget.src = "https://i.nfte.ai/ia/l101/1475152/5685392529409554312_1204539939.avif")}
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-1.5 min-w-0">
                                                        <span className="text-xs md:text-sm font-bold text-[#1E1E1E] truncate max-w-[110px] md:max-w-[200px]">{node.collection.name}</span>
                                                        {node.collection.isVerified && (
                                                            <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="Verified" className="w-3 md:w-3.5 h-3 md:h-3.5 flex-shrink-0" />
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3 md:px-4 py-3 text-right hidden md:table-cell">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <div className="w-3.5 h-3.5 rounded-full bg-muted/50 flex items-center justify-center">
                                                        {node.collectionFloorPrice?.coin?.icon ? (
                                                            <img src={node.collectionFloorPrice.coin.icon} alt="Coin" className="w-2.5 h-2.5" />
                                                        ) : (
                                                            <div className="w-2.5 h-2.5 bg-muted rounded-full" />
                                                        )}
                                                    </div>
                                                    <span className="text-sm font-bold text-[#1E1E1E]">{node.collectionFloorPrice?.floorPriceSource ? formatNumber(node.collectionFloorPrice.floorPriceSource) : "-"}</span>
                                                </div>
                                            </td>
                                            <td className="px-3 md:px-4 py-3 text-right text-[10px] md:text-xs font-medium hidden md:table-cell">
                                                <span className={node.floorPriceRatio >= 0 ? "text-green-500" : "text-red-500"}>
                                                    {formatPercent(node.floorPriceRatio)}
                                                </span>
                                            </td>
                                            <td className="px-3 md:px-4 py-3 text-right">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <div className="w-3.5 h-3.5 rounded-full bg-muted/50 flex items-center justify-center">
                                                        <img src={node.coin.icon} alt={node.coin.symbol} className="w-2.5 h-2.5" />
                                                    </div>
                                                    <span className="text-xs md:text-sm font-bold text-[#1E1E1E]">{formatNumber(node.volume)}</span>
                                                </div>
                                            </td>
                                            <td className="px-3 md:px-4 py-3 text-right hidden md:table-cell">
                                                <span className={cn(
                                                    "text-xs font-bold",
                                                    node.volumeRatio >= 0 ? "text-green-500" : "text-red-500"
                                                )}>
                                                    {formatPercent(node.volumeRatio)}
                                                </span>
                                            </td>
                                            <td className="px-3 md:px-4 py-3 text-right text-xs md:text-sm font-bold text-[#1E1E1E] hidden md:table-cell">{node.saleCount}</td>
                                            <td className="px-3 md:px-4 py-3 text-right text-xs md:text-sm font-bold text-[#1E1E1E] hidden md:table-cell">{node.uniqueBuyer}</td>
                                            <td className="px-3 md:px-4 py-3 text-right text-xs md:text-sm font-bold text-[#1E1E1E] hidden md:table-cell">{node.totalListingCount}</td>
                                            <td className="px-3 md:px-4 py-3 text-right text-xs md:text-sm font-bold text-[#1E1E1E] hidden md:table-cell">{formatNumber(node.nftCount)}</td>
                                            <td className="px-3 md:px-4 py-3 text-right hidden md:table-cell">
                                                <Sparkline data={node.volumeHistory} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Pagination Section */}
                <div className="mt-8 flex items-center justify-center gap-4">
                    <Button variant="outline" disabled className="rounded-2xl h-10 md:h-12 px-4 md:px-6 text-xs md:text-sm font-bold border-border/50 bg-muted/20 text-muted-foreground">
                        1 - 100
                    </Button>
                    <Button variant="outline" disabled className="rounded-2xl h-10 md:h-12 px-4 md:px-6 text-xs md:text-sm font-bold border-border/50 bg-muted/20 text-muted-foreground group">
                        101 - 200
                        <ChevronUp className="w-4 h-4 ml-2 rotate-90" />
                    </Button>
                </div>
            </main>

            <Footer />
        </div>
    )
}
