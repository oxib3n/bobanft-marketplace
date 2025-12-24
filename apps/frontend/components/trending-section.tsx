"use client"
import { useState } from "react"
import { ChevronDown, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Mock Data
const COLLECTIONS = [
    {
        rank: 1,
        name: "Azuki",
        avatar: "https://framerusercontent.com/images/8rFp8sA4Bwa1QY0G5O0qQ.jpg",
        floorPrice: "4.85",
        volume: "1,245",
        change: "+12.5%",
        isPositive: true,
    },
    {
        rank: 2,
        name: "Bored Ape Yacht Club",
        avatar: "https://framerusercontent.com/images/8rFp8sA4Bwa1QY0G5O0qQ.jpg", // Using placeholder for now
        floorPrice: "12.50",
        volume: "980",
        change: "-2.4%",
        isPositive: false,
    },
    {
        rank: 3,
        name: "Mutant Ape Yacht Club",
        avatar: "https://framerusercontent.com/images/8rFp8sA4Bwa1QY0G5O0qQ.jpg",
        floorPrice: "2.15",
        volume: "850",
        change: "+5.2%",
        isPositive: true,
    },
    {
        rank: 4,
        name: "DeGods",
        avatar: "https://framerusercontent.com/images/8rFp8sA4Bwa1QY0G5O0qQ.jpg",
        floorPrice: "1.45",
        volume: "620",
        change: "+1.1%",
        isPositive: true,
    },
    {
        rank: 5,
        name: "Pudgy Penguins",
        avatar: "https://framerusercontent.com/images/8rFp8sA4Bwa1QY0G5O0qQ.jpg",
        floorPrice: "8.90",
        volume: "540",
        change: "-0.5%",
        isPositive: false,
    },
]

export function TrendingSection() {
    const [activeTab, setActiveTab] = useState<"trending" | "top">("trending")
    const [timeRange, setTimeRange] = useState("24h")

    return (
        <section className="bg-background py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Helper Header */}
                <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-1 rounded-xl bg-secondary p-1">
                        <button
                            onClick={() => setActiveTab("trending")}
                            className={cn(
                                "rounded-lg px-6 py-2 text-sm font-semibold transition-all",
                                activeTab === "trending"
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Trending
                        </button>
                        <button
                            onClick={() => setActiveTab("top")}
                            className={cn(
                                "rounded-lg px-6 py-2 text-sm font-semibold transition-all",
                                activeTab === "top"
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Top
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        {["1h", "6h", "24h", "7d"].map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={cn(
                                    "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                                    timeRange === range
                                        ? "border-foreground bg-foreground text-background"
                                        : "border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
                                )}
                            >
                                {range}
                            </button>
                        ))}
                        <div className="hidden sm:block">
                            <Button variant="outline" size="sm" className="ml-2 gap-2 border-border text-muted-foreground hover:text-foreground">
                                All Chains <ChevronDown className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Collections Table */}
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-secondary/50 text-muted-foreground">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Rank</th>
                                    <th className="px-6 py-4 font-medium">Collection</th>
                                    <th className="px-6 py-4 font-medium text-right">Floor Price</th>
                                    <th className="px-6 py-4 font-medium text-right">Volume</th>
                                    <th className="px-6 py-4 font-medium text-right">Change</th>
                                    <th className="px-6 py-4 font-medium text-right">Sales</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                                {COLLECTIONS.map((collection) => (
                                    <tr key={collection.rank} className="group cursor-pointer bg-background transition-colors hover:bg-secondary/30">
                                        <td className="px-6 py-4 font-semibold text-muted-foreground">
                                            {collection.rank}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-secondary">
                                                    <img src={collection.avatar} alt={collection.name} className="h-full w-full object-cover" />
                                                    <div className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-background ring-2 ring-background">
                                                        <CheckCircle2 className="h-3 w-3 fill-blue-500 text-white" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-foreground group-hover:underline">
                                                        {collection.name}
                                                    </p>
                                                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500"></span>
                                                        Vol: {collection.volume} ETH
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium">
                                            {collection.floorPrice} ETH
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium">
                                            {collection.volume} ETH
                                        </td>
                                        <td className={cn("px-6 py-4 text-right font-medium", collection.isPositive ? "text-green-500" : "text-red-500")}>
                                            {collection.change}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="text-muted-foreground">125</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t border-border bg-secondary/20 p-4 text-center">
                        <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                            View All Rankings <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
