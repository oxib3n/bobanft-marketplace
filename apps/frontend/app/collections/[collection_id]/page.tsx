"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { useParams } from "next/navigation"

// Types
interface CollectionData {
    id: string
    name: string
    slug: string
    imageUrl: string
    bannerImageUrl: string
    description: string
    externalUrl: string
    discordUrl: string
    isVerified: boolean
    createdDate: string
    royalty: number
    contracts: { address: string }[]
    stats: {
        nftCount: number
        ownerCount: number
        assetCount: number
        totalVolume: number
        totalListingCount: number
        collectionFloorPrice: { floorPriceSource: number; floorPriceUsd: number }
        stats1D: { avgPrice: number; saleCount: number; volume: number }
    }
}

interface NFTAsset {
    tokenId: string
    name: string
    imageUrl: string
    animationUrl: string | null
    price: number | null
    priceUsd: number | null
    lastSalePrice: number | null
    marketplace: string
    rarityRank: number
}

// Icons
const ChevronIcon = ({ className = "", rotate = false }: { className?: string; rotate?: boolean }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={`${className} transition-transform duration-200 ${rotate ? 'rotate-180' : ''}`}>
        <path d="M14.7201 12.2201L10 7.5L5.27995 12.2201" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const FilterIcon = ({ collapsed }: { collapsed: boolean }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={`transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}>
        <path d="M13.0711 2.92893L6 10L13.0711 17.0711" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const SearchIcon = ({ className = "" }: { className?: string }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="11.8265" cy="10.8265" r="7.0765" stroke="currentColor" strokeWidth="1.5" />
        <line x1="17.3595" y1="16.416" x2="20.2518" y2="19.3083" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
)

const GridIcons = {
    list: () => (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 1.5L14 1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 8.83325L14 8.83325" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 5.16675L14 5.16675" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 12.5L14 12.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 1.5H1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 5.16675H1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 8.83325H1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 12.5H1.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    grid5: () => (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1.54883" y="1.5498" width="12.9" height="12.9" rx="1.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0.798828 5.75977H14.7488" stroke="currentColor" strokeWidth="1.4" />
            <path d="M0.798828 10.2393H14.7488" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5.75 0.799805L5.75 14.7498" stroke="currentColor" strokeWidth="1.4" />
            <path d="M10.248 0.799805L10.248 14.7498" stroke="currentColor" strokeWidth="1.4" />
        </svg>
    ),
    grid4: () => (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1.54883" y="1.5498" width="12.9" height="12.9" rx="1.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0.798828 8H14.7488" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7.99805 0.799805L7.99805 14.7498" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
}

const AddCartIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle opacity="0.6" cx="12" cy="12" r="12" fill="#363C42" />
        <path d="M12 6V18" stroke="#F4F7F9" strokeWidth="2" />
        <path d="M18 12L6 12" stroke="#F4F7F9" strokeWidth="2" />
    </svg>
)

const MoreIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="9" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="9" y="9" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="14" y="9" width="2" height="2" rx="0.5" fill="currentColor" />
    </svg>
)

const CloseIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
)

// NFT Image with fallback
function NFTImage({
    src,
    alt,
    fallbackSrc,
    className = ""
}: {
    src: string | null
    alt: string
    fallbackSrc: string | null
    className?: string
}) {
    const [hasError, setHasError] = React.useState(false)
    const [fallbackError, setFallbackError] = React.useState(false)

    // Reset error state when src changes
    React.useEffect(() => {
        setHasError(false)
        setFallbackError(false)
    }, [src])

    const showFallback = !src || hasError
    const showPlaceholder = showFallback && (!fallbackSrc || fallbackError)

    if (showPlaceholder) {
        return <div className={`h-full w-full bg-secondary ${className}`} />
    }

    return (
        <div className="relative h-full w-full">
            <img
                src={showFallback ? fallbackSrc! : src}
                alt={alt}
                className={`h-full w-full object-cover ${className}`}
                onError={() => {
                    if (showFallback) {
                        setFallbackError(true)
                    } else {
                        setHasError(true)
                    }
                }}
            />
            {showFallback && !fallbackError && (
                <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/70 text-white text-[10px] font-medium">
                    Content not available yet
                </div>
            )}
        </div>
    )
}

// Skeletons
function HeaderSkeleton() {
    return (
        <div className="px-4 lg:px-8 py-4 sm:py-6">
            <div className="flex gap-3 sm:gap-5">
                <div className="h-16 w-16 rounded-xl bg-muted animate-pulse shrink-0 sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="h-5 w-32 sm:h-6 sm:w-40 bg-muted animate-pulse rounded-lg" />
                        <div className="h-4 w-4 bg-muted animate-pulse rounded-full" />
                    </div>
                    <div className="flex gap-2 mb-2">
                        <div className="h-4 w-28 bg-muted animate-pulse rounded" />
                        <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap gap-6 mt-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="space-y-1">
                        <div className="h-5 w-16 bg-muted animate-pulse rounded" />
                        <div className="h-3 w-12 bg-muted animate-pulse rounded" />
                    </div>
                ))}
            </div>
        </div>
    )
}

function CardSkeleton() {
    return (
        <div className="relative rounded-xl bg-card overflow-hidden">
            <div className="aspect-square w-full bg-muted animate-pulse" />
            <div className="p-3 space-y-2">
                <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                <div className="h-3 w-20 bg-muted animate-pulse rounded" />
            </div>
        </div>
    )
}

export default function CollectionPage() {
    const params = useParams()
    const collection_id = params.collection_id as string

    const [collection, setCollection] = React.useState<CollectionData | null>(null)
    const [assets, setAssets] = React.useState<NFTAsset[]>([])
    const [totalCount, setTotalCount] = React.useState(0)
    const [isLoading, setIsLoading] = React.useState(true)
    const [assetsLoading, setAssetsLoading] = React.useState(true)
    const [loadingMore, setLoadingMore] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const [endCursor, setEndCursor] = React.useState<string | null>(null)
    const [hasNextPage, setHasNextPage] = React.useState(false)
    const loadMoreRef = React.useRef<HTMLDivElement>(null)

    // UI State
    const [sidebarOpen, setSidebarOpen] = React.useState(true)
    const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false)
    const [gridSize, setGridSize] = React.useState(1)

    // Filters
    const [searchQuery, setSearchQuery] = React.useState("")
    const [sortBy, setSortBy] = React.useState<"price_asc" | "price_desc" | "recent">("price_asc")
    const [statusFilters, setStatusFilters] = React.useState({ buyNow: true, showAll: false })
    const [priceRange, setPriceRange] = React.useState({ min: "", max: "" })

    // Accordion
    const [openSections, setOpenSections] = React.useState({
        status: true,
        marketplaces: false,
        price: false,
        currency: false
    })

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
    }

    const sortOptions = [
        { value: "price_asc", label: "Price: Low to High" },
        { value: "price_desc", label: "Price: High to Low" },
        { value: "recent", label: "Recently Listed" }
    ]

    // Fetch collection
    const fetchCollection = React.useCallback(async () => {
        setIsLoading(true)
        setError(null)
        try {
            const response = await fetch("https://api.element.market/graphql?args=CollectionDetailStats", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "31c6df7324b8fa084d324b994fb031ac5ad2000c398c455af167e9c8c92391ea.6249.1766439745",
                    "x-query-args": "CollectionDetailStats"
                },
                body: JSON.stringify({
                    operationName: "CollectionDetailStats",
                    variables: { slug: collection_id, realtime: true },
                    query: `query CollectionDetailStats($slug: String!, $realtime: Boolean) {
                        collection(slug: $slug) {
                            id name slug imageUrl bannerImageUrl description externalUrl discordUrl isVerified createdDate royalty
                            contracts { address }
                            stats(realtime: $realtime) {
                                nftCount ownerCount assetCount totalVolume totalListingCount
                                collectionFloorPrice { floorPriceSource floorPriceUsd }
                                stats1D { avgPrice saleCount volume }
                            }
                        }
                    }`
                })
            })
            const json = await response.json()
            if (json.data?.collection) setCollection(json.data.collection)
            else throw new Error("Collection not found")
        } catch (err) {
            console.error("Fetch error:", err)
            setError("Failed to load collection")
        } finally {
            setIsLoading(false)
        }
    }, [collection_id])

    // Fetch assets
    const fetchAssets = React.useCallback(async () => {
        setAssetsLoading(true)
        try {
            // Determine sort options based on filter mode
            let apiSortBy: string
            let apiSortAscending: boolean

            if (statusFilters.showAll) {
                // For "Show All" - no listings filter
                switch (sortBy) {
                    case "price_desc":
                        apiSortBy = "RecentlyCreated"
                        apiSortAscending = false
                        break
                    case "price_asc":
                        apiSortBy = "RecentlyCreated"
                        apiSortAscending = false
                        break
                    case "recent":
                    default:
                        apiSortBy = "RecentlyCreated"
                        apiSortAscending = false
                        break
                }
            } else {
                // For "Buy Now" - only listed items
                switch (sortBy) {
                    case "price_desc":
                        apiSortBy = "PriceLowToHigh"
                        apiSortAscending = false
                        break
                    case "price_asc":
                        apiSortBy = "PriceLowToHigh"
                        apiSortAscending = true
                        break
                    case "recent":
                    default:
                        apiSortBy = "RecentListing"
                        apiSortAscending = false
                        break
                }
            }

            // Use different endpoints based on filter mode
            const isBuyNow = statusFilters.buyNow
            const operationName = isBuyNow ? "AssetsListForCollectionV2" : "AssetsListForCollection"
            const searchMethod = isBuyNow ? "searchV2" : "search"

            const response = await fetch(`https://api.element.market/graphql?args=${operationName}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "a940a035d911042d24e336d923ac41b6218541c3a3791d9ce20ad80ba21d1072.3050.1766526658",
                    "x-query-args": operationName
                },
                body: JSON.stringify({
                    operationName: operationName,
                    variables: {
                        realtime: false,
                        thirdStandards: [],
                        collectionSlugs: [collection_id],
                        sortAscending: apiSortAscending,
                        sortBy: apiSortBy,
                        first: 18,
                        isPendingTx: false,
                        isTraits: false,
                        isSupply: false,
                        noPending: true,
                        isUri: false,
                        isOwners: false,
                        isRarityRank: true,
                        ...(isBuyNow && { toggles: ["BUY_NOW"] })
                    },
                    query: `query ${operationName}($before: String, $after: String, $first: Int, $last: Int, $querystring: String, $categorySlugs: [String!], $collectionSlugs: [String!], $sortBy: SearchSortBy, $sortAscending: Boolean, $toggles: [SearchToggle!], $ownerAddress: Address, $creatorAddress: Address, $blockChains: [BlockChainInput!], $paymentTokens: [String!], $priceFilter: PriceFilterInput, $traitFilters: [AssetTraitFilterInput!], $contractAliases: [String!], $thirdStandards: [String!], $uiFlag: SearchUIFlag, $markets: [String!], $isTraits: Boolean!, $isPendingTx: Boolean!, $noPending: Boolean, $isSupply: Boolean!, $isUri: Boolean!, $isRarityRank: Boolean!, $isOwners: Boolean!) {
  search: ${searchMethod}(
    before: $before
    after: $after
    first: $first
    last: $last
    search: {querystring: $querystring, categorySlugs: $categorySlugs, collectionSlugs: $collectionSlugs, sortBy: $sortBy, sortAscending: $sortAscending, toggles: $toggles, ownerAddress: $ownerAddress, creatorAddress: $creatorAddress, blockChains: $blockChains, paymentTokens: $paymentTokens, priceFilter: $priceFilter, traitFilters: $traitFilters, contractAliases: $contractAliases, uiFlag: $uiFlag, markets: $markets, noPending: $noPending}
  ) {
    totalCount
    edges {
      cursor
      node {
        asset {
          chain
          chainId
          contractAddress
          tokenId
          tokenType
          name
          imagePreviewUrl
          animationUrl
          rarityRank @include(if: $isRarityRank)
          assetOwners(first: 1) @include(if: $isOwners) {
            edges {
              node {
                owner
                balance
              }
            }
          }
          orderData(standards: $thirdStandards) {
            bestAsk {
              orderId
              price
              priceUSD
              standard
            }
            bestBid {
              orderId
              price
              priceUSD
              standard
            }
          }
          assetEventData {
            lastSale {
              lastSalePrice
              lastSalePriceUSD
              lastSaleToken
            }
          }
          pendingTx @include(if: $isPendingTx) {
            time
            hash
            gasFeeMax
            gasFeePrio
            txFrom
            txTo
            market
          }
          traits @include(if: $isTraits) {
            trait
            numValue
          }
          collection {
            slug
          }
          uri @include(if: $isUri)
          supply @include(if: $isSupply)
        }
      }
    }
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
  }
}`
                })
            })
            const json = await response.json()
            if (json.data?.search?.edges) {
                setTotalCount(json.data.search.totalCount || json.data.search.edges.length)
                setAssets(json.data.search.edges.map((e: any) => ({
                    tokenId: e.node.asset.tokenId,
                    name: e.node.asset.name,
                    imageUrl: e.node.asset.imagePreviewUrl,
                    animationUrl: e.node.asset.animationUrl,
                    price: e.node.asset.orderData?.bestAsk?.price || null,
                    priceUsd: e.node.asset.orderData?.bestAsk?.priceUSD || null,
                    marketplace: e.node.asset.orderData?.bestAsk?.standard || "",
                    lastSalePrice: e.node.asset.assetEventData?.lastSale?.lastSalePrice || null,
                    rarityRank: e.node.asset.rarityRank || 0
                })))
                setEndCursor(json.data.search.pageInfo?.endCursor || null)
                setHasNextPage(json.data.search.pageInfo?.hasNextPage || false)
            }
        } catch (err) {
            console.error("Assets fetch error:", err)
        } finally {
            setAssetsLoading(false)
        }
    }, [collection_id, sortBy, statusFilters.buyNow, statusFilters.showAll])

    // Load more assets (pagination)
    const loadMoreAssets = React.useCallback(async () => {
        if (!hasNextPage || loadingMore || !endCursor) return

        setLoadingMore(true)
        try {
            // Determine sort options based on filter mode
            let apiSortBy: string
            let apiSortAscending: boolean

            if (statusFilters.showAll) {
                apiSortBy = "RecentlyCreated"
                apiSortAscending = false
            } else {
                switch (sortBy) {
                    case "price_desc":
                        apiSortBy = "PriceLowToHigh"
                        apiSortAscending = false
                        break
                    case "price_asc":
                        apiSortBy = "PriceLowToHigh"
                        apiSortAscending = true
                        break
                    case "recent":
                    default:
                        apiSortBy = "RecentListing"
                        apiSortAscending = false
                        break
                }
            }

            const isBuyNow = statusFilters.buyNow
            const operationName = isBuyNow ? "AssetsListForCollectionV2" : "AssetsListForCollection"
            const searchMethod = isBuyNow ? "searchV2" : "search"

            const response = await fetch(`https://api.element.market/graphql?args=${operationName}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "a940a035d911042d24e336d923ac41b6218541c3a3791d9ce20ad80ba21d1072.3050.1766526658",
                    "x-query-args": operationName
                },
                body: JSON.stringify({
                    operationName: operationName,
                    variables: {
                        realtime: false,
                        thirdStandards: [],
                        collectionSlugs: [collection_id],
                        sortAscending: apiSortAscending,
                        sortBy: apiSortBy,
                        first: 18,
                        after: endCursor,
                        isPendingTx: false,
                        isTraits: false,
                        isSupply: false,
                        noPending: true,
                        isUri: false,
                        isOwners: false,
                        isRarityRank: true,
                        ...(isBuyNow && { toggles: ["BUY_NOW"] })
                    },
                    query: `query ${operationName}($before: String, $after: String, $first: Int, $last: Int, $querystring: String, $categorySlugs: [String!], $collectionSlugs: [String!], $sortBy: SearchSortBy, $sortAscending: Boolean, $toggles: [SearchToggle!], $ownerAddress: Address, $creatorAddress: Address, $blockChains: [BlockChainInput!], $paymentTokens: [String!], $priceFilter: PriceFilterInput, $traitFilters: [AssetTraitFilterInput!], $contractAliases: [String!], $thirdStandards: [String!], $uiFlag: SearchUIFlag, $markets: [String!], $isTraits: Boolean!, $isPendingTx: Boolean!, $noPending: Boolean, $isSupply: Boolean!, $isUri: Boolean!, $isRarityRank: Boolean!, $isOwners: Boolean!) {
  search: ${searchMethod}(
    before: $before
    after: $after
    first: $first
    last: $last
    search: {querystring: $querystring, categorySlugs: $categorySlugs, collectionSlugs: $collectionSlugs, sortBy: $sortBy, sortAscending: $sortAscending, toggles: $toggles, ownerAddress: $ownerAddress, creatorAddress: $creatorAddress, blockChains: $blockChains, paymentTokens: $paymentTokens, priceFilter: $priceFilter, traitFilters: $traitFilters, contractAliases: $contractAliases, uiFlag: $uiFlag, markets: $markets, noPending: $noPending}
  ) {
    totalCount
    edges {
      cursor
      node {
        asset {
          chain
          chainId
          contractAddress
          tokenId
          tokenType
          name
          imagePreviewUrl
          animationUrl
          rarityRank @include(if: $isRarityRank)
          assetOwners(first: 1) @include(if: $isOwners) {
            edges {
              node {
                owner
                balance
              }
            }
          }
          orderData(standards: $thirdStandards) {
            bestAsk {
              orderId
              price
              priceUSD
              standard
            }
            bestBid {
              orderId
              price
              priceUSD
              standard
            }
          }
          assetEventData {
            lastSale {
              lastSalePrice
              lastSalePriceUSD
              lastSaleToken
            }
          }
          pendingTx @include(if: $isPendingTx) {
            time
            hash
            gasFeeMax
            gasFeePrio
            txFrom
            txTo
            market
          }
          traits @include(if: $isTraits) {
            trait
            numValue
          }
          collection {
            slug
          }
          uri @include(if: $isUri)
          supply @include(if: $isSupply)
        }
      }
    }
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
  }
}`
                })
            })
            const json = await response.json()
            if (json.data?.search?.edges) {
                const newAssets = json.data.search.edges.map((e: any) => ({
                    tokenId: e.node.asset.tokenId,
                    name: e.node.asset.name,
                    imageUrl: e.node.asset.imagePreviewUrl,
                    animationUrl: e.node.asset.animationUrl,
                    price: e.node.asset.orderData?.bestAsk?.price || null,
                    priceUsd: e.node.asset.orderData?.bestAsk?.priceUSD || null,
                    marketplace: e.node.asset.orderData?.bestAsk?.standard || "",
                    lastSalePrice: e.node.asset.assetEventData?.lastSale?.lastSalePrice || null,
                    rarityRank: e.node.asset.rarityRank || 0
                }))
                setAssets(prev => [...prev, ...newAssets])
                setEndCursor(json.data.search.pageInfo?.endCursor || null)
                setHasNextPage(json.data.search.pageInfo?.hasNextPage || false)
            }
        } catch (err) {
            console.error("Load more error:", err)
        } finally {
            setLoadingMore(false)
        }
    }, [collection_id, sortBy, statusFilters.buyNow, statusFilters.showAll, hasNextPage, loadingMore, endCursor])

    // Infinite scroll observer
    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !loadingMore) {
                    loadMoreAssets()
                }
            },
            { threshold: 0.1 }
        )

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current)
        }

        return () => observer.disconnect()
    }, [hasNextPage, loadingMore, loadMoreAssets])

    React.useEffect(() => { fetchCollection() }, [fetchCollection])
    React.useEffect(() => { fetchAssets() }, [fetchAssets])

    const formatNumber = (num: number) => {
        if (!num && num !== 0) return "-"
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
        if (num >= 1000) return (num / 1000).toFixed(1) + "K"
        if (num < 1) return num.toFixed(4)
        return num.toFixed(2)
    }

    const formatPrice = (num: number) => {
        if (!num && num !== 0) return "-"
        if (num < 0.0001) return num.toExponential(2)
        if (num < 1) return num.toFixed(4)
        return num.toFixed(2)
    }

    const getMarketplaceIcon = (standard: string) => {
        const s = standard?.toLowerCase() || ""
        if (s.includes("opensea") || s.includes("seaport")) return "https://static.element.bid/build/img/opensea-137e22eb.svg"
        if (s.includes("blur")) return "https://static.element.bid/build/img/blurswap-721513bd.svg"
        return "https://static.element.bid/build/img/opensea-137e22eb.svg"
    }

    const filteredAssets = assets.filter(a =>
        !searchQuery || a.name?.toLowerCase().includes(searchQuery.toLowerCase()) || a.tokenId?.includes(searchQuery)
    )

    const gridCols = gridSize === 0 ? "grid-cols-1" : gridSize === 1 ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"

    if (error) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="flex flex-col items-center justify-center py-32 gap-4">
                    <p className="text-lg font-medium text-muted-foreground">{error}</p>
                    <button onClick={fetchCollection} className="px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-colors">
                        Retry
                    </button>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Collection Header */}
            {isLoading ? <HeaderSkeleton /> : collection && (
                <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
                    <div className="flex gap-3 sm:gap-5">
                        <div className="h-16 w-16 overflow-hidden rounded-xl bg-secondary shrink-0 sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                            {collection.imageUrl ? (
                                <img src={collection.imageUrl} alt={collection.name} className="h-full w-full object-cover" />
                            ) : (
                                <span className="flex h-full w-full items-center justify-center text-2xl font-bold text-muted-foreground">
                                    {collection.name?.charAt(0) || "?"}
                                </span>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                                <h1 className="text-lg font-bold sm:text-xl lg:text-2xl truncate">{collection.name}</h1>
                                {collection.isVerified && (
                                    <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="Verified" className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                                )}
                            </div>
                            <div className="text-xs sm:text-sm text-muted-foreground">
                                <span>Items <span className="font-medium text-foreground">{formatNumber(collection.stats?.assetCount || 0)}</span></span>
                                <span className="mx-2">·</span>
                                <span>Created <span className="font-medium text-foreground">
                                    {collection.createdDate ? new Date(collection.createdDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '-'}
                                </span></span>
                            </div>
                            {/* Stats */}
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                                <div className="flex items-center gap-1">
                                    <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="h-3.5 w-3.5" />
                                    <span className="text-sm font-bold">{collection.stats?.collectionFloorPrice?.floorPriceSource ? formatPrice(collection.stats.collectionFloorPrice.floorPriceSource) : "-"}</span>
                                    <span className="text-xs text-muted-foreground">floor</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="h-3.5 w-3.5" />
                                    <span className="text-sm font-bold">{collection.stats?.totalVolume ? formatNumber(collection.stats.totalVolume) : "-"}</span>
                                    <span className="text-xs text-muted-foreground">volume</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-bold">{formatNumber(collection.stats?.ownerCount || 0)}</span>
                                    <span className="text-xs text-muted-foreground">owners</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-bold">{collection.stats?.assetCount && collection.stats?.totalListingCount ? ((collection.stats.totalListingCount / collection.stats.assetCount) * 100).toFixed(1) : 0}%</span>
                                    <span className="text-xs text-muted-foreground">listed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toolbar - Full Width */}
            <div className="px-3 py-3">
                <div className="flex items-center gap-2">
                    {/* Left Side - Filter Toggle & Search */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        {/* Filter Toggle - Desktop */}
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="hidden lg:flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
                        >
                            <FilterIcon collapsed={!sidebarOpen} />
                        </button>

                        {/* Filter Toggle - Mobile */}
                        <button
                            onClick={() => setMobileFiltersOpen(true)}
                            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
                        >
                            <FilterIcon collapsed={false} />
                        </button>

                        {/* Search */}
                        <div className="relative flex-1 min-w-[100px] max-w-[280px]">
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring transition-all"
                            />
                        </div>
                    </div>

                    {/* Right Side - Sort, Grid, Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                            className="h-10 px-3 rounded-lg bg-secondary text-sm font-medium cursor-pointer outline-none focus:ring-2 focus:ring-ring"
                        >
                            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>

                        {/* Grid Size */}
                        <div className="hidden sm:flex items-center gap-0.5 p-1 rounded-lg bg-secondary">
                            {[GridIcons.list, GridIcons.grid5, GridIcons.grid4].map((Icon, i) => (
                                <button
                                    key={i}
                                    onClick={() => setGridSize(i)}
                                    className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${gridSize === i ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    <Icon />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Layout */}
            <div className="flex flex-col w-full">

                {/* Mobile Filter Drawer */}
                {mobileFiltersOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/60" onClick={() => setMobileFiltersOpen(false)} />

                        {/* Drawer */}
                        <div className="absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-background overflow-y-auto">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 sticky top-0 bg-background z-10">
                                <span className="text-lg font-semibold">Filters</span>
                                <button
                                    onClick={() => setMobileFiltersOpen(false)}
                                    className="flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                                >
                                    <CloseIcon />
                                </button>
                            </div>

                            {/* Filter Content */}
                            <div className="p-4 pt-0 space-y-2">
                                {/* Status */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('status')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Status</span>
                                        <ChevronIcon rotate={openSections.status} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.status ? 'max-h-40' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-1">
                                            <button onClick={() => setStatusFilters({ buyNow: true, showAll: false })} className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors">
                                                <img src={statusFilters.buyNow ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg" : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"} alt="" className="w-5 h-5" />
                                                <span className="text-sm">Only Buy Now</span>
                                            </button>
                                            <button onClick={() => setStatusFilters({ buyNow: false, showAll: true })} className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors">
                                                <img src={statusFilters.showAll ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg" : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"} alt="" className="w-5 h-5" />
                                                <span className="text-sm">Show All</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Marketplaces */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('marketplaces')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Marketplaces</span>
                                        <ChevronIcon rotate={openSections.marketplaces} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.marketplaces ? 'max-h-40' : 'max-h-0'}`}>
                                        <div className="pb-2 text-sm text-muted-foreground">No marketplaces</div>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('price')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Price</span>
                                        <ChevronIcon rotate={openSections.price} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.price ? 'max-h-60' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-3">
                                            <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-secondary cursor-pointer">
                                                <div className="flex items-center gap-2">
                                                    <img src="https://static.element.bid/build/img/chain-ethereum-nav-347d583d.svg" alt="ETH" className="w-5 h-5" />
                                                    <span className="text-sm font-medium">ETH</span>
                                                </div>
                                                <ChevronIcon rotate={true} className="text-muted-foreground w-4 h-4" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="number" placeholder="Min" value={priceRange.min} onChange={(e) => setPriceRange(p => ({ ...p, min: e.target.value }))} className="flex-1 h-10 px-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                                <span className="text-sm text-muted-foreground">to</span>
                                                <input type="number" placeholder="Max" value={priceRange.max} onChange={(e) => setPriceRange(p => ({ ...p, max: e.target.value }))} className="flex-1 h-10 px-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                            </div>
                                            <button disabled={!priceRange.min && !priceRange.max} onClick={() => { fetchAssets(); setMobileFiltersOpen(false); }} className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity">
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Currency */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('currency')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Currency</span>
                                        <ChevronIcon rotate={openSections.currency} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.currency ? 'max-h-60' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-2">
                                            <div className="relative">
                                                <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                                <input type="text" placeholder="Search" className="w-full h-9 pl-8 pr-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                            </div>
                                            {[{ name: "WETH", icon: "weth" }, { name: "ETH", icon: "eth" }].map(c => (
                                                <button key={c.name} className="flex items-center gap-2.5 w-full py-2 px-3 rounded-lg hover:bg-secondary transition-colors">
                                                    <img src={`https://s.nfte.so/icon/currency/${c.icon}.svg`} alt={c.name} className="w-5 h-5" />
                                                    <span className="text-sm">{c.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="flex flex-1">
                    {/* Desktop Sidebar */}
                    <aside className={`hidden lg:block overflow-y-auto overflow-x-hidden transition-all duration-300 ${sidebarOpen ? 'w-[260px] min-w-[260px]' : 'w-0 min-w-0'}`}>
                        {sidebarOpen && (
                            <div className="p-4 space-y-2">
                                {/* Status */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('status')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Status</span>
                                        <ChevronIcon rotate={openSections.status} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.status ? 'max-h-40' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-1">
                                            <button onClick={() => setStatusFilters({ buyNow: true, showAll: false })} className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors">
                                                <img src={statusFilters.buyNow ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg" : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"} alt="" className="w-5 h-5" />
                                                <span className="text-sm">Only Buy Now</span>
                                            </button>
                                            <button onClick={() => setStatusFilters({ buyNow: false, showAll: true })} className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors">
                                                <img src={statusFilters.showAll ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg" : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"} alt="" className="w-5 h-5" />
                                                <span className="text-sm">Show All</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Marketplaces */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('marketplaces')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Marketplaces</span>
                                        <ChevronIcon rotate={openSections.marketplaces} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.marketplaces ? 'max-h-40' : 'max-h-0'}`}>
                                        <div className="pb-2 text-sm text-muted-foreground">No marketplaces</div>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('price')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Price</span>
                                        <ChevronIcon rotate={openSections.price} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.price ? 'max-h-60' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-3">
                                            <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-secondary cursor-pointer">
                                                <div className="flex items-center gap-2">
                                                    <img src="https://static.element.bid/build/img/chain-ethereum-nav-347d583d.svg" alt="ETH" className="w-5 h-5" />
                                                    <span className="text-sm font-medium">ETH</span>
                                                </div>
                                                <ChevronIcon rotate={true} className="text-muted-foreground w-4 h-4" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="number" placeholder="Min" value={priceRange.min} onChange={(e) => setPriceRange(p => ({ ...p, min: e.target.value }))} className="flex-1 h-10 px-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                                <span className="text-sm text-muted-foreground">to</span>
                                                <input type="number" placeholder="Max" value={priceRange.max} onChange={(e) => setPriceRange(p => ({ ...p, max: e.target.value }))} className="flex-1 h-10 px-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                            </div>
                                            <button disabled={!priceRange.min && !priceRange.max} onClick={fetchAssets} className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity">
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Currency */}
                                <div className="rounded-xl overflow-hidden">
                                    <button onClick={() => toggleSection('currency')} className="flex items-center justify-between w-full py-3 select-none">
                                        <span className="text-sm font-semibold">Currency</span>
                                        <ChevronIcon rotate={openSections.currency} className="text-muted-foreground" />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openSections.currency ? 'max-h-60' : 'max-h-0'}`}>
                                        <div className="pb-2 space-y-2">
                                            <div className="relative">
                                                <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                                <input type="text" placeholder="Search" className="w-full h-9 pl-8 pr-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring" />
                                            </div>
                                            {[{ name: "WETH", icon: "weth" }, { name: "ETH", icon: "eth" }].map(c => (
                                                <button key={c.name} className="flex items-center gap-2.5 w-full py-2 px-3 rounded-lg hover:bg-secondary transition-colors">
                                                    <img src={`https://s.nfte.so/icon/currency/${c.icon}.svg`} alt={c.name} className="w-5 h-5" />
                                                    <span className="text-sm">{c.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col min-w-0">
                        {/* Results Header */}
                        {statusFilters.buyNow && (
                            <div className="flex items-center gap-4 px-3 sm:px-4 py-3">
                                <div className="flex items-center gap-1.5">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    <span className="text-sm text-muted-foreground">Live</span>
                                </div>
                                <span className="text-sm text-muted-foreground">{totalCount} results</span>
                            </div>
                        )}

                        {/* Grid */}
                        <div className="flex-1 px-3 sm:px-4 py-4 overflow-y-auto">
                            {assetsLoading ? (
                                <div className={`grid gap-2 sm:gap-4 ${gridCols}`}>
                                    {[...Array(12)].map((_, i) => <CardSkeleton key={i} />)}
                                </div>
                            ) : filteredAssets.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-20 gap-4">
                                    <p className="text-lg font-medium text-muted-foreground">No items found</p>
                                    <button onClick={fetchAssets} className="px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-colors">
                                        Refresh
                                    </button>
                                </div>
                            ) : gridSize === 0 ? (
                                /* List View */
                                <>
                                    <div className="overflow-x-auto">
                                        {/* Table Header */}
                                        <div className="sticky top-0 z-10 bg-background border-b border-border min-w-[800px]">
                                            <div className="flex items-center py-3 px-2 text-xs font-medium text-muted-foreground">
                                                <div className="w-[350px] pl-2">Item</div>
                                                <div className="w-[100px]">Rarity</div>
                                                <div className="w-[130px]">Price</div>
                                                <div className="w-[110px]">Last Sale</div>
                                                <div className="w-[100px]">Owner</div>
                                            </div>
                                        </div>
                                        {/* Table Body */}
                                        <div className="min-w-[800px]">
                                            {filteredAssets.map((asset, index) => (
                                                <Link key={`${asset.tokenId}-${index}`} href={`/collections/${collection_id}/${asset.tokenId}`}>
                                                    <div className="flex items-center py-2 px-2 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/50">
                                                        {/* Item */}
                                                        <div className="w-[350px] flex items-center gap-3 pl-2">
                                                            <div className="h-10 w-10 rounded-lg overflow-hidden bg-secondary shrink-0">
                                                                <NFTImage
                                                                    src={asset.imageUrl}
                                                                    alt={asset.name || `#${asset.tokenId}`}
                                                                    fallbackSrc={collection?.imageUrl || null}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </div>
                                                            <span className="text-sm font-medium truncate">{asset.name || `#${asset.tokenId}`}</span>
                                                        </div>
                                                        {/* Rarity */}
                                                        <div className="w-[100px] text-sm text-muted-foreground">
                                                            {asset.rarityRank ? `#${asset.rarityRank}` : "-"}
                                                        </div>
                                                        {/* Price */}
                                                        <div className="w-[130px]">
                                                            {asset.price ? (
                                                                <div className="flex items-center gap-1">
                                                                    <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="w-3.5 h-3.5" />
                                                                    <span className="text-sm font-medium">{formatPrice(asset.price)}</span>
                                                                </div>
                                                            ) : (
                                                                <span className="text-sm text-muted-foreground">-</span>
                                                            )}
                                                        </div>
                                                        {/* Last Sale */}
                                                        <div className="w-[110px]">
                                                            {asset.lastSalePrice ? (
                                                                <div className="flex items-center gap-1">
                                                                    <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="w-3 h-3" />
                                                                    <span className="text-sm text-muted-foreground">{formatPrice(asset.lastSalePrice)}</span>
                                                                </div>
                                                            ) : (
                                                                <span className="text-sm text-muted-foreground">-</span>
                                                            )}
                                                        </div>
                                                        {/* Owner */}
                                                        <div className="w-[100px] text-sm text-muted-foreground font-mono">
                                                            -
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                            {/* Loading more rows */}
                                            {loadingMore && [...Array(6)].map((_, i) => (
                                                <div key={`loading-${i}`} className="flex items-center py-2 px-2 border-b border-border/50">
                                                    <div className="w-[350px] flex items-center gap-3 pl-2">
                                                        <div className="h-10 w-10 rounded-lg bg-muted animate-pulse" />
                                                        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                                                    </div>
                                                    <div className="w-[100px]"><div className="h-4 w-12 bg-muted animate-pulse rounded" /></div>
                                                    <div className="w-[130px]"><div className="h-4 w-16 bg-muted animate-pulse rounded" /></div>
                                                    <div className="w-[110px]"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                                    <div className="w-[100px]"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Infinite scroll trigger */}
                                    <div ref={loadMoreRef} className="h-10" />

                                    {/* End of list message - only show for Buy Now mode */}
                                    {!hasNextPage && assets.length > 0 && !loadingMore && statusFilters.buyNow && (
                                        <div className="flex justify-center py-8">
                                            <span className="text-sm text-muted-foreground">No more items</span>
                                        </div>
                                    )}
                                </>
                            ) : (
                                /* Card View */
                                <>
                                    <div className={`grid gap-2 sm:gap-4 ${gridCols}`}>
                                        {filteredAssets.map((asset, index) => (
                                            <Link key={`${asset.tokenId}-${index}`} href={`/collections/${collection_id}/${asset.tokenId}`} className="group">
                                                <div className="relative rounded-xl bg-card overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                                                    {/* Marketplace Icon */}
                                                    <div className="absolute top-2 left-2 z-10">
                                                        <img src={getMarketplaceIcon(asset.marketplace)} alt="" className="w-6 h-6 rounded-md" />
                                                    </div>

                                                    {/* Image */}
                                                    <div className="relative aspect-square overflow-hidden bg-secondary">
                                                        <NFTImage
                                                            src={asset.imageUrl}
                                                            alt={asset.name || `#${asset.tokenId}`}
                                                            fallbackSrc={collection?.imageUrl || null}
                                                            className="transition-transform duration-300 group-hover:scale-105"
                                                        />
                                                        {/* Add to Cart Overlay */}
                                                        <button className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <AddCartIcon />
                                                        </button>
                                                    </div>

                                                    {/* Info */}
                                                    <div className="p-3">
                                                        <p className="text-sm font-semibold truncate">{asset.name || `#${asset.tokenId}`}</p>
                                                        <div className="flex items-center gap-1 mt-1">
                                                            <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="w-3.5 h-3.5" />
                                                            <span className="text-sm font-bold">{asset.price ? formatPrice(asset.price) : "-"}</span>
                                                            <span className="ml-auto text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">DETAILS</span>
                                                        </div>
                                                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                                            <span>Last</span>
                                                            <img src="https://s.nfte.so/icon/currency/eth.svg" alt="ETH" className="w-3 h-3" />
                                                            <span>{asset.lastSalePrice ? formatPrice(asset.lastSalePrice) : "-"}</span>
                                                        </div>
                                                    </div>

                                                    {/* Action Bar */}
                                                    <div className="flex items-center gap-2 px-3 pb-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                                                            Buy Now
                                                        </button>
                                                        <button className="flex items-center justify-center w-9 h-9 rounded-lg bg-secondary hover:bg-accent transition-colors">
                                                            <MoreIcon />
                                                        </button>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                        {/* Loading more skeletons - inside the same grid to fill remaining spots */}
                                        {loadingMore && [...Array(6)].map((_, i) => (
                                            <CardSkeleton key={`loading-${i}`} />
                                        ))}
                                    </div>

                                    {/* Infinite scroll trigger */}
                                    <div ref={loadMoreRef} className="h-10" />

                                    {/* End of list message - only show for Buy Now mode */}
                                    {!hasNextPage && assets.length > 0 && !loadingMore && statusFilters.buyNow && (
                                        <div className="flex justify-center py-8">
                                            <span className="text-sm text-muted-foreground">No more items</span>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
