"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import jazzicon from "@metamask/jazzicon"
import { useAccount } from "wagmi"

// Jazzicon component for wallet avatar
function Jazzicon({ address, diameter = 64 }: { address: string; diameter?: number }) {
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        if (containerRef.current && address) {
            // Clear previous icon
            containerRef.current.innerHTML = ""
            // Generate seed from address (convert first 10 hex chars to int)
            const seed = parseInt(address.slice(2, 10), 16)
            const icon = jazzicon(diameter, seed)
            containerRef.current.appendChild(icon)
        }
    }, [address, diameter])

    return <div ref={containerRef} className="flex items-center justify-center" />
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

const CopyIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2.80005 13.6V5.45459H9.92732V13.6H6.36369H2.80005Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M4.83643 2.3999H12.9819V11.5635" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
)

const ShareIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M15.065 3.73535L4.43506 10.1133L15.065 16.4913" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.43504 11.5483C5.22759 11.5483 5.87008 10.9058 5.87008 10.1133C5.87008 9.32071 5.22759 8.67822 4.43504 8.67822C3.64249 8.67822 3 9.32071 3 10.1133C3 10.9058 3.64249 11.5483 4.43504 11.5483Z" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
        <path d="M15.0649 5.17013C15.8575 5.17013 16.5 4.52764 16.5 3.73509C16.5 2.94254 15.8575 2.30005 15.0649 2.30005C14.2724 2.30005 13.6299 2.94254 13.6299 3.73509C13.6299 4.52764 14.2724 5.17013 15.0649 5.17013Z" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
        <path d="M15.0649 17.926C15.8575 17.926 16.5 17.2835 16.5 16.4909C16.5 15.6984 15.8575 15.0559 15.0649 15.0559C14.2724 15.0559 13.6299 15.6984 13.6299 16.4909C13.6299 17.2835 14.2724 17.926 15.0649 17.926Z" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
    </svg>
)

const EditIcon = () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 18H19" stroke="currentColor" strokeWidth="2" />
        <path d="M6.95858 14.0001H4.1C4.04477 14.0001 4 13.9553 4 13.9001V11.0414C4 11.0149 4.01054 10.9895 4.02929 10.9707L11.9293 3.07071C11.9683 3.03166 12.0317 3.03166 12.0707 3.07071L14.9293 5.92929C14.9683 5.96834 14.9683 6.03166 14.9293 6.07071L7.02929 13.9708C7.01054 13.9896 6.9851 14.0001 6.95858 14.0001Z" stroke="currentColor" strokeWidth="2" />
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
    detailList: () => (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3.85938 1.58337L13.9973 1.58338" stroke="currentColor" strokeWidth="1.6" />
            <path d="M3.85938 7L13.9973 7" stroke="currentColor" strokeWidth="1.6" />
            <path d="M3.85938 12.4166L13.9973 12.4166" stroke="currentColor" strokeWidth="1.6" />
            <rect y="11.3334" width="2" height="2.16667" fill="currentColor" />
            <rect y="5.91663" width="2" height="2.16667" fill="currentColor" />
            <rect y="0.5" width="2" height="2.16667" fill="currentColor" />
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

// Types
interface NFTAsset {
    tokenId: string
    name: string
    imageUrl: string
    animationUrl: string | null
    collectionName: string
    collectionSlug: string
    collectionImage: string
    isVerified: boolean
    price: number | null
    priceUsd: number | null
    lastSalePrice: number | null
    lastSalePriceUsd: number | null
    marketplace: string
    rarityRank: number
    ownedQuantity: number
}

interface CollectionBucket {
    collectionId: string
    assetCount: number
    listed: number
    value: {
        amount: number
        coin: {
            name: string
            address: string
            icon: string
        }
    } | null
    collection: {
        id: string
        name: string
        slug: string
        isVerified: boolean
        imageUrl: string
        stats: {
            coin: {
                name: string
                icon: string
            }
            collectionFloorPrice: {
                floorPriceSource: number
            }
        }
    }
}

interface ActivityEvent {
    chain: string
    chainId: string
    eventName: string
    eventTime: string
    txHash: string
    fromAddress: string
    toAddress: string
    tokenId: string
    quantity: number
    price: number | null
    status: string
    fromAccount: {
        address: string
        profileImageUrl: string | null
        userName: string | null
    } | null
    toAccount: {
        address: string
        profileImageUrl: string | null
        userName: string | null
    } | null
    asset: {
        chain: string
        chainId: string
        contractAddress: string
        tokenId: string
        name: string
        imagePreviewUrl: string
        collection: {
            id: string
            name: string
            slug: string
            imageUrl: string
            isVerified: boolean
        } | null
    } | null
    paymentTokenContract: {
        name: string
        address: string
        icon: string
        decimal: number
        usdPrice: number
    } | null
}

// Collection Image with placeholder fallback (for sidebar)
function CollectionImage({
    src,
    alt,
    className = ""
}: {
    src: string | null
    alt: string
    className?: string
}) {
    const [hasError, setHasError] = React.useState(false)

    React.useEffect(() => {
        setHasError(false)
    }, [src])

    if (!src || hasError) {
        return (
            <img
                src="/placeholder.png"
                alt={alt}
                className={`h-full w-full object-cover ${className}`}
            />
        )
    }

    return (
        <img
            src={src}
            alt={alt}
            className={`h-full w-full object-cover ${className}`}
            onError={() => setHasError(true)}
        />
    )
}

// NFT Image with collection image fallback and "Content not available" tag
function NFTImage({
    src,
    alt,
    fallbackSrc,
    className = ""
}: {
    src: string | null
    alt: string
    fallbackSrc?: string | null
    className?: string
}) {
    const [hasError, setHasError] = React.useState(false)
    const [fallbackError, setFallbackError] = React.useState(false)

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

export default function AccountPage() {
    const { address, isConnected } = useAccount()

    // UI State
    const [sidebarOpen, setSidebarOpen] = React.useState(true)
    const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false)
    const [gridSize, setGridSize] = React.useState(2)
    const [activeTab, setActiveTab] = React.useState<"items" | "activity">("items")
    const [copied, setCopied] = React.useState(false)

    // Data State
    const [assets, setAssets] = React.useState<NFTAsset[]>([])
    const [collections, setCollections] = React.useState<CollectionBucket[]>([])
    const [totalCount, setTotalCount] = React.useState(0)
    const [isLoading, setIsLoading] = React.useState(true)
    const [collectionsLoading, setCollectionsLoading] = React.useState(true)
    const [loadingMore, setLoadingMore] = React.useState(false)
    const [endCursor, setEndCursor] = React.useState<string | null>(null)
    const [hasNextPage, setHasNextPage] = React.useState(false)
    const loadMoreRef = React.useRef<HTMLDivElement>(null)

    // Activity State
    const [activities, setActivities] = React.useState<ActivityEvent[]>([])
    const [activitiesLoading, setActivitiesLoading] = React.useState(true)
    const [activitiesLoadingMore, setActivitiesLoadingMore] = React.useState(false)
    const [activitiesEndCursor, setActivitiesEndCursor] = React.useState<string | null>(null)
    const [activitiesHasNextPage, setActivitiesHasNextPage] = React.useState(false)
    const activitiesLoadMoreRef = React.useRef<HTMLDivElement>(null)

    // Filters
    const [searchQuery, setSearchQuery] = React.useState("")
    const [sortBy, setSortBy] = React.useState<"RecentlyTransferred" | "PriceLowToHigh" | "PriceHighToLow">("RecentlyTransferred")
    const [statusFilter, setStatusFilter] = React.useState<"all" | "on_sale" | "not_on_sale">("all")
    const [collectionSearch, setCollectionSearch] = React.useState("")
    const [selectedCollection, setSelectedCollection] = React.useState<string | null>(null)

    // Accordion
    const [openSections, setOpenSections] = React.useState({
        status: true,
        collections: true
    })

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
    }

    const sortOptions = [
        { value: "RecentlyTransferred", label: "Recently Acquired" },
        { value: "PriceLowToHigh", label: "Price: Low to High" },
        { value: "PriceHighToLow", label: "Price: High to Low" }
    ]

    const tabs = [
        { id: "items" as const, label: "Items" },
        { id: "activity" as const, label: "Activity" }
    ]

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`
    }

    const copyAddress = async () => {
        if (address) {
            await navigator.clipboard.writeText(address)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    const formatPrice = (num: number | string | null | undefined) => {
        if (num === null || num === undefined) return "-"
        const n = typeof num === 'string' ? parseFloat(num) : num
        if (isNaN(n)) return "-"
        if (n === 0) return "0"
        if (n < 0.0001) return n.toExponential(2)
        if (n < 1) return n.toFixed(4)
        return n.toFixed(2)
    }

    // Convert wei to ether (or other token units based on decimal)
    const weiToEther = (wei: number | string | null | undefined, decimal: number = 18) => {
        if (wei === null || wei === undefined) return null
        const w = typeof wei === 'string' ? parseFloat(wei) : wei
        if (isNaN(w)) return null
        return w / Math.pow(10, decimal)
    }

    const formatNumber = (num: number) => {
        if (!num && num !== 0) return "0"
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
        if (num >= 1000) return (num / 1000).toFixed(1) + "K"
        return num.toString()
    }

    // Fetch user's collections (for sidebar filter)
    const fetchCollections = React.useCallback(async () => {
        if (!address) return
        setCollectionsLoading(true)
        try {
            const response = await fetch("https://api.element.market/graphql?args=AssetBucketCollection", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "23314d825f2ffd4e96ef57b046730c6745d4249d88d5a8ec51099f4d92e02300.8646.1766537899",
                    "x-query-args": "AssetBucketCollection",
                    "x-viewer-addr": address
                },
                body: JSON.stringify({
                    operationName: "AssetBucketCollection",
                    variables: {
                        address: address,
                        blockChain: { chain: "polygon", chainId: "0x89" },
                        uiFlag: "COLLECTED"
                    },
                    query: `query AssetBucketCollection($address: Address!, $blockChain: BlockChainInput!, $uiFlag: SearchUIFlag) {
                        assetBucketCollection(owner: {address: $address, blockChain: $blockChain}, uiFlag: $uiFlag) {
                            collectionId
                            assetCount
                            value {
                                amount
                                coin {
                                    name
                                    address
                                    icon
                                }
                            }
                            listed
                            collection {
                                id
                                name
                                slug
                                isVerified
                                imageUrl
                                stats {
                                    coin {
                                        name
                                        icon
                                    }
                                    collectionFloorPrice {
                                        floorPriceSource
                                    }
                                }
                            }
                        }
                    }`
                })
            })
            const json = await response.json()
            if (json.data?.assetBucketCollection) {
                setCollections(json.data.assetBucketCollection)
            }
        } catch (err) {
            console.error("Collections fetch error:", err)
        } finally {
            setCollectionsLoading(false)
        }
    }, [address])

    // Fetch user's assets
    const fetchAssets = React.useCallback(async (loadMore = false) => {
        if (!address) return
        if (loadMore) {
            setLoadingMore(true)
        } else {
            setIsLoading(true)
            setAssets([])
        }

        try {
            // Determine toggles based on status filter
            const toggles: string[] = []
            if (statusFilter === "on_sale") {
                toggles.push("BUY_NOW")
            }

            const response = await fetch("https://api.element.market/graphql?args=AssetsListFromUser", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "5f505c1510017eb8dc87093436a08b2416d2f32f1b975ba7b106ada1662a4886.1729.1766537898",
                    "x-query-args": "AssetsListFromUser",
                    "x-viewer-addr": address
                },
                body: JSON.stringify({
                    operationName: "AssetsListFromUser",
                    variables: {
                        realtime: true,
                        thirdStandards: [],
                        sortAscending: sortBy === "PriceLowToHigh",
                        sortBy: sortBy === "PriceHighToLow" ? "PriceLowToHigh" : sortBy,
                        ownerAddress: address,
                        first: 18,
                        ...(loadMore && endCursor ? { after: endCursor } : {}),
                        uiFlag: "COLLECTED",
                        blockChains: [{ chain: "polygon", chainId: "0x89" }],
                        account: {
                            address: address,
                            blockChain: { chain: "polygon", chainId: "0x89" }
                        },
                        constantWhenERC721: 1,
                        ...(toggles.length > 0 ? { toggles } : {}),
                        ...(selectedCollection ? { collectionSlugs: [selectedCollection] } : {})
                    },
                    query: `query AssetsListFromUser($before: String, $after: String, $first: Int, $last: Int, $querystring: String, $categorySlugs: [String!], $collectionSlugs: [String!], $sortBy: SearchSortBy, $sortAscending: Boolean, $toggles: [SearchToggle!], $ownerAddress: Address, $creatorAddress: Address, $blockChains: [BlockChainInput!], $paymentTokens: [String!], $priceFilter: PriceFilterInput, $stringTraits: [StringTraitInput!], $contractAliases: [String!], $thirdStandards: [String!], $uiFlag: SearchUIFlag, $account: IdentityInput, $constantWhenERC721: Int) {
                        search(
                            before: $before
                            after: $after
                            first: $first
                            last: $last
                            search: {querystring: $querystring, categorySlugs: $categorySlugs, collectionSlugs: $collectionSlugs, sortBy: $sortBy, sortAscending: $sortAscending, toggles: $toggles, ownerAddress: $ownerAddress, creatorAddress: $creatorAddress, blockChains: $blockChains, paymentTokens: $paymentTokens, priceFilter: $priceFilter, stringTraits: $stringTraits, contractAliases: $contractAliases, uiFlag: $uiFlag}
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
                                        rarityRank
                                        ownedQuantity(viewer: $account, constantWhenERC721: $constantWhenERC721)
                                        orderData(standards: $thirdStandards, account: $account) {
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
                                                lastSaleDate
                                                lastSalePrice
                                                lastSalePriceUSD
                                                lastSaleToken
                                            }
                                        }
                                        collection {
                                            name
                                            isVerified
                                            slug
                                            imageUrl
                                        }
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
                const newAssets: NFTAsset[] = json.data.search.edges.map((e: any) => ({
                    tokenId: e.node.asset.tokenId,
                    name: e.node.asset.name,
                    imageUrl: e.node.asset.imagePreviewUrl,
                    animationUrl: e.node.asset.animationUrl,
                    collectionName: e.node.asset.collection?.name || "",
                    collectionSlug: e.node.asset.collection?.slug || "",
                    collectionImage: e.node.asset.collection?.imageUrl || "",
                    isVerified: e.node.asset.collection?.isVerified || false,
                    price: e.node.asset.orderData?.bestAsk?.price || null,
                    priceUsd: e.node.asset.orderData?.bestAsk?.priceUSD || null,
                    lastSalePrice: e.node.asset.assetEventData?.lastSale?.lastSalePrice || null,
                    lastSalePriceUsd: e.node.asset.assetEventData?.lastSale?.lastSalePriceUSD || null,
                    marketplace: e.node.asset.orderData?.bestAsk?.standard || "",
                    rarityRank: e.node.asset.rarityRank || 0,
                    ownedQuantity: e.node.asset.ownedQuantity || 1
                }))

                if (loadMore) {
                    setAssets(prev => [...prev, ...newAssets])
                } else {
                    setAssets(newAssets)
                    setTotalCount(json.data.search.totalCount || 0)
                }
                setEndCursor(json.data.search.pageInfo?.endCursor || null)
                setHasNextPage(json.data.search.pageInfo?.hasNextPage || false)
            }
        } catch (err) {
            console.error("Assets fetch error:", err)
        } finally {
            setIsLoading(false)
            setLoadingMore(false)
        }
    }, [address, sortBy, statusFilter, selectedCollection, endCursor])

    // Fetch user's activities
    const fetchActivities = React.useCallback(async (loadMore = false) => {
        if (!address) return
        if (loadMore) {
            setActivitiesLoadingMore(true)
        } else {
            setActivitiesLoading(true)
            setActivities([])
        }

        try {
            const response = await fetch("https://api.element.market/graphql?args=AssetsEventsList", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "147f0dc3785f9129d69804198c70355dbaf29e7a20cb5f6be56aca8a21234bd1.2622.1766543170",
                    "x-query-args": "AssetsEventsList",
                    "x-viewer-addr": address
                },
                body: JSON.stringify({
                    operationName: "AssetsEventsList",
                    variables: {
                        first: 12,
                        ...(loadMore && activitiesEndCursor ? { after: activitiesEndCursor } : {}),
                        account: {
                            address: address,
                            blockChain: { chain: "polygon", chainId: "0x89" }
                        },
                        blockChain: { chain: "polygon", chainId: "0x89" },
                        blockChains: [{ chain: "polygon", chainId: "0x89" }]
                    },
                    query: `query AssetsEventsList($before: String, $after: String, $first: Int, $last: Int, $asset: AssetIdentityInput, $account: IdentityInput, $eventNames: [AssetEventName!], $collectionSlugs: [String!], $blockChains: [BlockChainInput!]) {
                        assetEvents(
                            before: $before
                            after: $after
                            first: $first
                            last: $last
                            input: {asset: $asset, account: $account, eventNames: $eventNames, collectionSlugs: $collectionSlugs, blockChains: $blockChains}
                        ) {
                            edges {
                                cursor
                                node {
                                    chain
                                    chainId
                                    eventName
                                    eventTime
                                    txHash
                                    fromAddress
                                    toAddress
                                    tokenId
                                    quantity
                                    price
                                    status
                                    fromAccount {
                                        address
                                        profileImageUrl
                                        userName
                                    }
                                    toAccount {
                                        address
                                        profileImageUrl
                                        userName
                                    }
                                    asset {
                                        chain
                                        chainId
                                        contractAddress
                                        tokenId
                                        name
                                        imagePreviewUrl
                                        collection {
                                            id
                                            name
                                            slug
                                            imageUrl
                                            isVerified
                                        }
                                    }
                                    paymentTokenContract {
                                        name
                                        address
                                        icon
                                        decimal
                                        usdPrice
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
            if (json.data?.assetEvents?.edges) {
                const newActivities: ActivityEvent[] = json.data.assetEvents.edges.map((e: any) => e.node)

                if (loadMore) {
                    setActivities(prev => [...prev, ...newActivities])
                } else {
                    setActivities(newActivities)
                }
                setActivitiesEndCursor(json.data.assetEvents.pageInfo?.endCursor || null)
                setActivitiesHasNextPage(json.data.assetEvents.pageInfo?.hasNextPage || false)
            }
        } catch (err) {
            console.error("Activities fetch error:", err)
        } finally {
            setActivitiesLoading(false)
            setActivitiesLoadingMore(false)
        }
    }, [address, activitiesEndCursor])

    // Infinite scroll observer for assets
    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !loadingMore && !isLoading) {
                    fetchAssets(true)
                }
            },
            { threshold: 0.1 }
        )

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current)
        }

        return () => observer.disconnect()
    }, [hasNextPage, loadingMore, isLoading, fetchAssets])

    // Infinite scroll observer for activities
    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && activitiesHasNextPage && !activitiesLoadingMore && !activitiesLoading) {
                    fetchActivities(true)
                }
            },
            { threshold: 0.1 }
        )

        if (activitiesLoadMoreRef.current) {
            observer.observe(activitiesLoadMoreRef.current)
        }

        return () => observer.disconnect()
    }, [activitiesHasNextPage, activitiesLoadingMore, activitiesLoading, fetchActivities])

    // Initial fetch
    React.useEffect(() => {
        fetchCollections()
    }, [fetchCollections])

    React.useEffect(() => {
        if (address) {
            fetchAssets()
        }
    }, [address, sortBy, statusFilter, selectedCollection])

    // Fetch activities when switching to activity tab
    React.useEffect(() => {
        if (activeTab === "activity" && activities.length === 0) {
            fetchActivities()
        }
    }, [activeTab, activities.length, fetchActivities])

    const filteredAssets = assets.filter(a => {
        const matchesSearch = !searchQuery ||
            a.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.tokenId?.includes(searchQuery) ||
            a.collectionName?.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = statusFilter === "all" ||
            (statusFilter === "on_sale" && a.price !== null) ||
            (statusFilter === "not_on_sale" && a.price === null)
        return matchesSearch && matchesStatus
    })

    const filteredCollections = collections.filter(c =>
        !collectionSearch || c.collection.name?.toLowerCase().includes(collectionSearch.toLowerCase())
    )

    const gridCols = gridSize === 0 ? "grid-cols-1" :
        gridSize === 1 ? "grid-cols-1" :
            gridSize === 2 ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" :
                "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"

    if (!isConnected || !address) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Header />
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold mb-2">Connect Your Wallet</h1>
                        <p className="text-muted-foreground">Please connect your wallet to view your account</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* User Profile Header */}
            <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
                <div className="flex gap-3 sm:gap-5">
                    {/* Avatar */}
                    <div className="h-16 w-16 overflow-hidden rounded-xl shrink-0 sm:h-20 sm:w-20 lg:h-24 lg:w-24 flex items-center justify-center [&>div>div]:rounded-xl">
                        <Jazzicon address={address} diameter={96} />
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h1 className="text-lg font-bold sm:text-xl lg:text-2xl truncate">
                                {formatAddress(address)}
                            </h1>
                        </div>

                        {/* Address with copy */}
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-muted-foreground font-mono">
                                {formatAddress(address)}
                            </span>
                            <button
                                onClick={copyAddress}
                                className="p-1 rounded hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                                title={copied ? "Copied!" : "Copy address"}
                            >
                                <CopyIcon />
                            </button>
                            {copied && (
                                <span className="text-xs text-green-500">Copied!</span>
                            )}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 text-sm">
                            <div>
                                <span className="font-semibold">{formatNumber(totalCount)}</span>
                                <span className="text-muted-foreground ml-1">items</span>
                            </div>
                            <div>
                                <span className="font-semibold">{collections.length}</span>
                                <span className="text-muted-foreground ml-1">collections</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-start gap-2">
                        <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                            <ShareIcon />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                            <EditIcon />
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="px-3 sm:px-4 lg:px-8 border-b border-border">
                <div className="flex items-center gap-1">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === tab.id
                                ? 'text-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {activeTab === "items" ? (
                <>
                    {/* Toolbar */}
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

                            {/* Right Side - Sort, Grid */}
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
                                    {[GridIcons.list, GridIcons.detailList, GridIcons.grid5, GridIcons.grid4].map((Icon, i) => (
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
                                <div className="absolute inset-0 bg-black/60" onClick={() => setMobileFiltersOpen(false)} />
                                <div className="absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-background overflow-y-auto">
                                    <div className="flex items-center justify-between p-4 sticky top-0 bg-background z-10">
                                        <span className="text-lg font-semibold">Filters</span>
                                        <button
                                            onClick={() => setMobileFiltersOpen(false)}
                                            className="flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                                        >
                                            <CloseIcon />
                                        </button>
                                    </div>

                                    <div className="p-4 pt-0 space-y-2">
                                        {/* Status */}
                                        <div className="rounded-xl overflow-hidden">
                                            <button onClick={() => toggleSection('status')} className="flex items-center justify-between w-full py-3 select-none">
                                                <span className="text-sm font-semibold">Status</span>
                                                <ChevronIcon rotate={openSections.status} className="text-muted-foreground" />
                                            </button>
                                            <div className={`overflow-hidden transition-all duration-300 ${openSections.status ? 'max-h-40' : 'max-h-0'}`}>
                                                <div className="pb-2 space-y-1">
                                                    {[
                                                        { id: "all" as const, label: "All" },
                                                        { id: "on_sale" as const, label: "On Sale" },
                                                        { id: "not_on_sale" as const, label: "Not On Sale" }
                                                    ].map(status => (
                                                        <button
                                                            key={status.id}
                                                            onClick={() => setStatusFilter(status.id)}
                                                            className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors"
                                                        >
                                                            <img
                                                                src={statusFilter === status.id
                                                                    ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg"
                                                                    : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"
                                                                }
                                                                alt=""
                                                                className="w-5 h-5"
                                                            />
                                                            <span className="text-sm">{status.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Collections */}
                                        <div className="rounded-xl overflow-hidden">
                                            <button onClick={() => toggleSection('collections')} className="flex items-center justify-between w-full py-3 select-none">
                                                <span className="text-sm font-semibold">Collections</span>
                                                <ChevronIcon rotate={openSections.collections} className="text-muted-foreground" />
                                            </button>
                                            <div className={`overflow-hidden transition-all duration-300 ${openSections.collections ? 'max-h-96' : 'max-h-0'}`}>
                                                <div className="pb-2 space-y-2">
                                                    <div className="relative">
                                                        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                                        <input
                                                            type="text"
                                                            placeholder="Search"
                                                            value={collectionSearch}
                                                            onChange={(e) => setCollectionSearch(e.target.value)}
                                                            className="w-full h-9 pl-8 pr-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                                                        <span>Collection</span>
                                                        <span>Value</span>
                                                    </div>
                                                    {collectionsLoading ? (
                                                        <div className="space-y-2">
                                                            {[...Array(3)].map((_, i) => (
                                                                <div key={i} className="flex items-center gap-2 p-2">
                                                                    <div className="w-8 h-8 rounded-lg bg-muted animate-pulse" />
                                                                    <div className="flex-1">
                                                                        <div className="h-3 w-20 bg-muted animate-pulse rounded" />
                                                                    </div>
                                                                    <div className="h-3 w-12 bg-muted animate-pulse rounded" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : filteredCollections.length === 0 ? (
                                                        <div className="text-sm text-muted-foreground text-center py-4">
                                                            No collections
                                                        </div>
                                                    ) : (
                                                        <div className="space-y-1 max-h-60 overflow-y-auto">
                                                            {/* All Collections option */}
                                                            {filteredCollections.map(c => (
                                                                <button
                                                                    key={c.collectionId}
                                                                    onClick={() => { setSelectedCollection(c.collection.slug); setMobileFiltersOpen(false); }}
                                                                    className={`flex items-center gap-2 w-full p-2 rounded-lg transition-colors ${selectedCollection === c.collection.slug ? 'bg-secondary' : 'hover:bg-secondary'}`}
                                                                >
                                                                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-muted shrink-0">
                                                                        <CollectionImage src={c.collection.imageUrl} alt={c.collection.name} />
                                                                    </div>
                                                                    <div className="flex-1 text-left min-w-0">
                                                                        <div className="flex items-center gap-1">
                                                                            <p className="text-sm font-medium truncate">{c.collection.name}</p>
                                                                            {c.collection.isVerified && (
                                                                                <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                                                                            )}
                                                                        </div>
                                                                        <p className="text-xs text-muted-foreground">{c.assetCount} items</p>
                                                                    </div>
                                                                    {c.value && (
                                                                        <div className="text-right shrink-0">
                                                                            <p className="text-sm font-medium">{formatPrice(c.value.amount)}</p>
                                                                        </div>
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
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
                                                    {[
                                                        { id: "all" as const, label: "All" },
                                                        { id: "on_sale" as const, label: "On Sale" },
                                                        { id: "not_on_sale" as const, label: "Not On Sale" }
                                                    ].map(status => (
                                                        <button
                                                            key={status.id}
                                                            onClick={() => setStatusFilter(status.id)}
                                                            className="flex items-center gap-2.5 w-full py-2 px-1 rounded-lg hover:bg-secondary transition-colors"
                                                        >
                                                            <img
                                                                src={statusFilter === status.id
                                                                    ? "https://static.element.bid/build/img/tools-check-circle-on-c0f14ff6.svg"
                                                                    : "https://static.element.bid/build/img/tools-check-circle-off-3b18afd7.svg"
                                                                }
                                                                alt=""
                                                                className="w-5 h-5"
                                                            />
                                                            <span className="text-sm">{status.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Collections */}
                                        <div className="rounded-xl overflow-hidden">
                                            <button onClick={() => toggleSection('collections')} className="flex items-center justify-between w-full py-3 select-none">
                                                <span className="text-sm font-semibold">Collections</span>
                                                <ChevronIcon rotate={openSections.collections} className="text-muted-foreground" />
                                            </button>
                                            <div className={`overflow-hidden transition-all duration-300 ${openSections.collections ? 'max-h-[500px]' : 'max-h-0'}`}>
                                                <div className="pb-2 space-y-2">
                                                    <div className="relative">
                                                        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                                        <input
                                                            type="text"
                                                            placeholder="Search"
                                                            value={collectionSearch}
                                                            onChange={(e) => setCollectionSearch(e.target.value)}
                                                            className="w-full h-9 pl-8 pr-3 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-ring"
                                                        />
                                                    </div>
                                                    {collectionsLoading ? (
                                                        <div className="space-y-2">
                                                            {[...Array(3)].map((_, i) => (
                                                                <div key={i} className="flex items-center gap-2 p-2">
                                                                    <div className="w-8 h-8 rounded-lg bg-muted animate-pulse" />
                                                                    <div className="flex-1">
                                                                        <div className="h-3 w-20 bg-muted animate-pulse rounded" />
                                                                    </div>
                                                                    <div className="h-3 w-12 bg-muted animate-pulse rounded" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : filteredCollections.length === 0 ? (
                                                        <div className="text-sm text-muted-foreground text-center py-4">
                                                            No collections
                                                        </div>
                                                    ) : (
                                                        <div className="space-y-1 max-h-80 overflow-y-auto">
                                                            {/* All Collections option */}
                                                            {filteredCollections.map(c => (
                                                                <button
                                                                    key={c.collectionId}
                                                                    onClick={() => setSelectedCollection(c.collection.slug)}
                                                                    className={`flex items-center gap-2 w-full p-2 rounded-lg transition-colors ${selectedCollection === c.collection.slug ? 'bg-secondary' : 'hover:bg-secondary'}`}
                                                                >
                                                                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-muted shrink-0">
                                                                        <CollectionImage src={c.collection.imageUrl} alt={c.collection.name} />
                                                                    </div>
                                                                    <div className="flex-1 text-left min-w-0">
                                                                        <div className="flex items-center gap-1">
                                                                            <p className="text-sm font-medium truncate">{c.collection.name}</p>
                                                                            {c.collection.isVerified && (
                                                                                <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                                                                            )}
                                                                        </div>
                                                                        <p className="text-xs text-muted-foreground">{c.assetCount} items</p>
                                                                    </div>
                                                                    {c.value && (
                                                                        <div className="text-right shrink-0">
                                                                            <p className="text-sm font-medium">{formatPrice(c.value.amount)}</p>
                                                                        </div>
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </aside>

                            {/* Main Content */}
                            <div className="flex-1 flex flex-col min-w-0">
                                {/* Results count */}
                                <div className="px-3 sm:px-4 py-2">
                                    <span className="text-sm text-muted-foreground">{totalCount} items</span>
                                </div>

                                {/* Grid */}
                                <div className="flex-1 px-3 sm:px-4 py-4 overflow-y-auto">
                                    {isLoading ? (
                                        <div className={`grid gap-2 sm:gap-4 ${gridCols}`}>
                                            {[...Array(12)].map((_, i) => <CardSkeleton key={i} />)}
                                        </div>
                                    ) : filteredAssets.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
                                            {/* Table Header for empty state in list view */}
                                            {gridSize === 0 && (
                                                <div className="w-full overflow-x-auto mb-4">
                                                    <div className="sticky top-0 z-10 bg-background border-b border-border min-w-[800px]">
                                                        <div className="flex items-center py-3 px-2 text-xs font-medium text-muted-foreground">
                                                            <div className="w-[46px] flex items-center justify-center">
                                                                <input type="checkbox" className="w-4 h-4 rounded" disabled />
                                                            </div>
                                                            <div className="flex-1 pl-2">Item</div>
                                                            <div className="w-[103px]">Rarity</div>
                                                            <div className="w-[80px]">List Price</div>
                                                            <div className="w-[80px]">Best Offer</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            <p className="text-lg font-medium text-muted-foreground">You don't have any NFTs yet</p>
                                        </div>
                                    ) : gridSize === 0 || gridSize === 1 ? (
                                        /* List View */
                                        <>
                                            <div className="overflow-x-auto">
                                                <div className="sticky top-0 z-10 bg-background border-b border-border min-w-[800px]">
                                                    <div className="flex items-center py-3 px-2 text-xs font-medium text-muted-foreground">
                                                        <div className="w-[46px] flex items-center justify-center">
                                                            <input type="checkbox" className="w-4 h-4 rounded" />
                                                        </div>
                                                        <div className="flex-1 pl-2">Item</div>
                                                        <div className="w-[103px]">Rarity</div>
                                                        <div className="w-[80px]">List Price</div>
                                                        <div className="w-[80px]">Best Offer</div>
                                                    </div>
                                                </div>
                                                <div className="min-w-[800px]">
                                                    {filteredAssets.map((asset, index) => (
                                                        <Link key={`${asset.tokenId}-${index}`} href={`/collections/${asset.collectionSlug}/${asset.tokenId}`}>
                                                            <div className="flex items-center py-2 px-2 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/50">
                                                                <div className="w-[46px] flex items-center justify-center">
                                                                    <input type="checkbox" className="w-4 h-4 rounded" onClick={(e) => e.stopPropagation()} />
                                                                </div>
                                                                <div className="flex-1 flex items-center gap-3 pl-2">
                                                                    <div className="h-10 w-10 rounded-lg overflow-hidden bg-secondary shrink-0">
                                                                        <NFTImage
                                                                            src={asset.imageUrl}
                                                                            alt={asset.name || `#${asset.tokenId}`}
                                                                            fallbackSrc={asset.collectionImage}
                                                                            className="h-full w-full object-cover"
                                                                        />
                                                                    </div>
                                                                    <div className="min-w-0">
                                                                        <p className="text-sm font-medium truncate">{asset.name || `#${asset.tokenId}`}</p>
                                                                        <p className="text-xs text-muted-foreground truncate">{asset.collectionName}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="w-[103px] text-sm text-muted-foreground">
                                                                    {asset.rarityRank ? `#${asset.rarityRank}` : "-"}
                                                                </div>
                                                                <div className="w-[80px]">
                                                                    {asset.price ? (
                                                                        <div className="flex items-center gap-1">
                                                                            <img src="https://s.nfte.so/icon/currency/matic.svg" alt="MATIC" className="w-3.5 h-3.5" />
                                                                            <span className="text-sm font-medium">{formatPrice(asset.price)}</span>
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-sm text-muted-foreground">-</span>
                                                                    )}
                                                                </div>
                                                                <div className="w-[80px]">
                                                                    <span className="text-sm text-muted-foreground">-</span>
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                    {/* Loading more rows */}
                                                    {loadingMore && [...Array(6)].map((_, i) => (
                                                        <div key={`loading-${i}`} className="flex items-center py-2 px-2 border-b border-border/50">
                                                            <div className="w-[46px]" />
                                                            <div className="flex-1 flex items-center gap-3 pl-2">
                                                                <div className="h-10 w-10 rounded-lg bg-muted animate-pulse" />
                                                                <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                                                            </div>
                                                            <div className="w-[103px]"><div className="h-4 w-12 bg-muted animate-pulse rounded" /></div>
                                                            <div className="w-[80px]"><div className="h-4 w-16 bg-muted animate-pulse rounded" /></div>
                                                            <div className="w-[80px]"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Infinite scroll trigger */}
                                            <div ref={loadMoreRef} className="h-10" />

                                            {/* End of list message */}
                                            {!hasNextPage && assets.length > 0 && !loadingMore && (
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
                                                    <Link key={`${asset.tokenId}-${index}`} href={`/collections/${asset.collectionSlug}/${asset.tokenId}`} className="group">
                                                        <div className="relative rounded-xl bg-card overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                                                            {/* Collection badge */}
                                                            <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm">
                                                                <div className="w-4 h-4 rounded overflow-hidden">
                                                                    <CollectionImage src={asset.collectionImage} alt={asset.collectionName} />
                                                                </div>
                                                                <span className="text-xs text-white font-medium truncate max-w-[80px]">{asset.collectionName}</span>
                                                                {asset.isVerified && (
                                                                    <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="" className="w-3 h-3" />
                                                                )}
                                                            </div>

                                                            <div className="relative aspect-square overflow-hidden bg-secondary">
                                                                <NFTImage
                                                                    src={asset.imageUrl}
                                                                    alt={asset.name || `#${asset.tokenId}`}
                                                                    fallbackSrc={asset.collectionImage}
                                                                    className="transition-transform duration-300 group-hover:scale-105"
                                                                />
                                                            </div>

                                                            <div className="p-3">
                                                                <p className="text-sm font-semibold truncate">{asset.name || `#${asset.tokenId}`}</p>
                                                                <div className="flex items-center gap-1 mt-1">
                                                                    <img src="https://s.nfte.so/icon/currency/matic.svg" alt="MATIC" className="w-3.5 h-3.5" />
                                                                    <span className="text-sm font-bold">{asset.price ? formatPrice(asset.price) : "-"}</span>
                                                                </div>
                                                                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                                                    <span>Last</span>
                                                                    <img src="https://s.nfte.so/icon/currency/matic.svg" alt="MATIC" className="w-3 h-3" />
                                                                    <span>{asset.lastSalePrice ? formatPrice(asset.lastSalePrice) : "-"}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                ))}
                                                {/* Loading more skeletons */}
                                                {loadingMore && [...Array(6)].map((_, i) => (
                                                    <CardSkeleton key={`loading-${i}`} />
                                                ))}
                                            </div>

                                            {/* Infinite scroll trigger */}
                                            <div ref={loadMoreRef} className="h-10" />

                                            {/* End of list message */}
                                            {!hasNextPage && assets.length > 0 && !loadingMore && (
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
                </>
            ) : (
                /* Activity Tab */
                <div className="flex-1 px-3 sm:px-4 lg:px-8 py-4">
                    {activitiesLoading ? (
                        /* Loading Skeleton */
                        <div className="overflow-x-auto">
                            <div className="min-w-[800px]">
                                {/* Header */}
                                <div className="sticky top-0 z-10 bg-background border-b border-border">
                                    <div className="flex items-center py-3 px-2 text-xs font-medium text-muted-foreground">
                                        <div className="w-[80px]">Event</div>
                                        <div className="flex-1 pl-2">Item</div>
                                        <div className="w-[100px]">Price</div>
                                        <div className="w-[120px]">From</div>
                                        <div className="w-[120px]">To</div>
                                        <div className="w-[80px] text-right">Time</div>
                                    </div>
                                </div>
                                {/* Skeleton rows */}
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className="flex items-center py-3 px-2 border-b border-border/50">
                                        <div className="w-[80px]"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                        <div className="flex-1 flex items-center gap-3 pl-2">
                                            <div className="h-10 w-10 rounded-lg bg-muted animate-pulse shrink-0" />
                                            <div className="space-y-1">
                                                <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                                                <div className="h-3 w-16 bg-muted animate-pulse rounded" />
                                            </div>
                                        </div>
                                        <div className="w-[100px]"><div className="h-4 w-16 bg-muted animate-pulse rounded" /></div>
                                        <div className="w-[120px]"><div className="h-4 w-20 bg-muted animate-pulse rounded" /></div>
                                        <div className="w-[120px]"><div className="h-4 w-20 bg-muted animate-pulse rounded" /></div>
                                        <div className="w-[80px] flex justify-end"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : activities.length === 0 ? (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
                            <p className="text-lg font-medium text-muted-foreground">You don't have any activity yet</p>
                        </div>
                    ) : (
                        /* Activity Table */
                        <>
                            <div className="overflow-x-auto">
                                <div className="min-w-[800px]">
                                    {/* Header */}
                                    <div className="sticky top-0 z-10 bg-background border-b border-border">
                                        <div className="flex items-center py-3 px-2 text-xs font-medium text-muted-foreground">
                                            <div className="w-[80px]">Event</div>
                                            <div className="flex-1 pl-2">Item</div>
                                            <div className="w-[100px]">Price</div>
                                            <div className="w-[120px]">From</div>
                                            <div className="w-[120px]">To</div>
                                            <div className="w-[80px] text-right">Time</div>
                                        </div>
                                    </div>
                                    {/* Activity rows */}
                                    {activities.map((activity, index) => {
                                        const eventLabels: Record<string, { label: string; color: string }> = {
                                            'Sale': { label: 'Sale', color: 'text-green-500' },
                                            'Transfer': { label: 'Transfer', color: 'text-blue-500' },
                                            'Mint': { label: 'Mint', color: 'text-purple-500' },
                                            'List': { label: 'List', color: 'text-orange-500' },
                                            'Cancel': { label: 'Cancel', color: 'text-red-500' },
                                            'Offer': { label: 'Offer', color: 'text-cyan-500' },
                                        }
                                        const eventInfo = eventLabels[activity.eventName] || { label: activity.eventName, color: 'text-foreground' }

                                        const formatTime = (dateStr: string) => {
                                            const date = new Date(dateStr)
                                            const now = new Date()
                                            const diffMs = now.getTime() - date.getTime()
                                            const diffMins = Math.floor(diffMs / 60000)
                                            const diffHours = Math.floor(diffMs / 3600000)
                                            const diffDays = Math.floor(diffMs / 86400000)

                                            if (diffMins < 1) return 'Just now'
                                            if (diffMins < 60) return `${diffMins}m ago`
                                            if (diffHours < 24) return `${diffHours}h ago`
                                            if (diffDays < 7) return `${diffDays}d ago`
                                            return date.toLocaleDateString()
                                        }

                                        const formatAddr = (addr: string | null | undefined) => {
                                            if (!addr) return '-'
                                            return `${addr.slice(0, 6)}...${addr.slice(-4)}`
                                        }

                                        return (
                                            <div key={`${activity.txHash}-${index}`} className="flex items-center py-3 px-2 hover:bg-muted/50 transition-colors border-b border-border/50">
                                                {/* Event */}
                                                <div className="w-[80px]">
                                                    <span className={`text-sm font-medium ${eventInfo.color}`}>{eventInfo.label}</span>
                                                </div>

                                                {/* Item */}
                                                <div className="flex-1 flex items-center gap-3 pl-2">
                                                    {activity.asset ? (
                                                        <Link href={`/collections/${activity.asset.collection?.slug || ''}/${activity.asset.tokenId}`} className="flex items-center gap-3 min-w-0">
                                                            <div className="h-10 w-10 rounded-lg overflow-hidden bg-secondary shrink-0">
                                                                <NFTImage
                                                                    src={activity.asset.imagePreviewUrl}
                                                                    alt={activity.asset.name || `#${activity.asset.tokenId}`}
                                                                    fallbackSrc={activity.asset.collection?.imageUrl}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="text-sm font-medium truncate hover:text-primary transition-colors">
                                                                    {activity.asset.name || `#${activity.asset.tokenId}`}
                                                                </p>
                                                                <div className="flex items-center gap-1">
                                                                    <p className="text-xs text-muted-foreground truncate">
                                                                        {activity.asset.collection?.name || 'Unknown'}
                                                                    </p>
                                                                    {activity.asset.collection?.isVerified && (
                                                                        <img src="https://static.element.bid/build/img/verify-collection-b70c56f5.svg" alt="" className="w-3 h-3 shrink-0" />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    ) : (
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-lg bg-secondary shrink-0" />
                                                            <p className="text-sm text-muted-foreground">Unknown item</p>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Price */}
                                                <div className="w-[100px]">
                                                    {activity.price ? (
                                                        <div className="flex items-center gap-1">
                                                            <img
                                                                src={activity.paymentTokenContract?.icon || "https://s.nfte.so/icon/currency/matic.svg"}
                                                                alt={activity.paymentTokenContract?.name || "MATIC"}
                                                                className="w-3.5 h-3.5"
                                                            />
                                                            <span className="text-sm font-medium">
                                                                {formatPrice(weiToEther(activity.price, activity.paymentTokenContract?.decimal || 18))}
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-sm text-muted-foreground">-</span>
                                                    )}
                                                </div>

                                                {/* From */}
                                                <div className="w-[120px]">
                                                    <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                                                        {activity.fromAccount?.userName || formatAddr(activity.fromAddress)}
                                                    </span>
                                                </div>

                                                {/* To */}
                                                <div className="w-[120px]">
                                                    <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                                                        {activity.toAccount?.userName || formatAddr(activity.toAddress)}
                                                    </span>
                                                </div>

                                                {/* Time */}
                                                <div className="w-[80px] text-right">
                                                    <a
                                                        href={`https://polygonscan.com/tx/${activity.txHash}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                                    >
                                                        {formatTime(activity.eventTime)}
                                                    </a>
                                                </div>
                                            </div>
                                        )
                                    })}

                                    {/* Loading more rows */}
                                    {activitiesLoadingMore && [...Array(4)].map((_, i) => (
                                        <div key={`loading-${i}`} className="flex items-center py-3 px-2 border-b border-border/50">
                                            <div className="w-[80px]"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                            <div className="flex-1 flex items-center gap-3 pl-2">
                                                <div className="h-10 w-10 rounded-lg bg-muted animate-pulse shrink-0" />
                                                <div className="space-y-1">
                                                    <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                                                    <div className="h-3 w-16 bg-muted animate-pulse rounded" />
                                                </div>
                                            </div>
                                            <div className="w-[100px]"><div className="h-4 w-16 bg-muted animate-pulse rounded" /></div>
                                            <div className="w-[120px]"><div className="h-4 w-20 bg-muted animate-pulse rounded" /></div>
                                            <div className="w-[120px]"><div className="h-4 w-20 bg-muted animate-pulse rounded" /></div>
                                            <div className="w-[80px] flex justify-end"><div className="h-4 w-14 bg-muted animate-pulse rounded" /></div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Infinite scroll trigger */}
                            <div ref={activitiesLoadMoreRef} className="h-10" />

                            {/* End of list message */}
                            {!activitiesHasNextPage && activities.length > 0 && !activitiesLoadingMore && (
                                <div className="flex justify-center py-8">
                                    <span className="text-sm text-muted-foreground">No more activity</span>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}

            <Footer />
        </div>
    )
}
