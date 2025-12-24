"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useAccount } from "wagmi"
import { useConnectModal } from "@/hooks/use-connect-modal"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useBuyNFT } from "@/hooks/use-buy-nft"
import { toast } from "@/hooks/use-toast"

// Types
interface NFTData {
    tokenId: string
    name: string
    imageUrl: string
    animationUrl: string | null
    price: number | null
    priceUsd: number | null
    owner: string | null
    ownerUsername: string | null
    collection: {
        name: string
        slug: string
        imageUrl: string
    }
    orderData: {
        bestAsk: {
            orderId: string
            price: number
            priceBase: number
            priceUSD: number
            standard: string
            expirationTime: number | null
            paymentToken: string
            maker: string
        } | null
        bestBid: {
            orderId: string
            price: number
            priceBase: number
            priceUSD: number
            standard: string
            expirationTime: number | null
        } | null
    } | null
    lastSale: {
        price: number
        priceUsd: number
    } | null
    traits: { trait: string; value: string; rarity: number | null }[]
    description: string | null
    contractAddress: string
    floorPrice: number | null
    floorPriceCoin: {
        name: string
        icon: string
    } | null
}

interface Listing {
    orderId: string
    market: string
    price: number
    priceBase: number
    priceUsd: number
    expiration: string
    expirationTime: number
    from: string
    fromUsername: string | null
    paymentToken: string
    currencyIcon: string
    currencyName: string
}

interface ActivityEvent {
    market: string
    eventType: string
    price: number | null
    priceUsd: number | null
    currency: string
    currencyIcon: string
    quantity: number
    from: string
    to: string | null
    date: string
    txHash: string | null
}

// Icons
const ShareIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M15.065 3.73535L4.43506 10.1133L15.065 16.4913" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="4.43504" cy="10.1133" r="1.435" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="15.0649" cy="3.73509" r="1.435" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="15.0649" cy="16.4909" r="1.435" fill="currentColor" stroke="currentColor" strokeWidth="0.8" />
    </svg>
)

const RefreshIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M9.13086 7.01709L12.0166 4.48589L9.4854 1.60015" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11.7316 4.49215C11.1352 4.33235 10.5361 4.25582 9.94671 4.25545C6.90002 4.25351 4.11118 6.28605 3.28518 9.36871C2.29939 13.0478 4.48269 16.8294 8.16174 17.8152C11.8408 18.801 15.6224 16.6176 16.6082 12.9386C16.7251 12.5022 16.7975 12.0644 16.828 11.63C16.8428 11.419 16.8478 11.2088 16.8433 11C16.8264 10.2291 16.6796 9.47659 16.4189 8.77045" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const HeartIcon = () => (
    <svg width="24" height="24" viewBox="0 0 1024 1024" fill="currentColor">
        <path d="M923 283.6c-13.4-31.1-32.6-58.9-56.9-82.8-24.3-23.8-52.5-42.4-84-55.5-32.5-13.5-66.9-20.3-102.4-20.3-49.3 0-97.4 13.5-139.2 39-10 6.1-19.5 12.8-28.5 20.1-9-7.3-18.5-14-28.5-20.1-41.8-25.5-89.9-39-139.2-39-35.5 0-69.9 6.8-102.4 20.3-31.4 13-59.7 31.7-84 55.5-24.4 23.9-43.5 51.7-56.9 82.8-13.9 32.3-21 66.6-21 101.9 0 33.3 6.8 68 20.3 103.3 11.3 29.5 27.5 60.1 48.2 91 32.8 48.9 77.9 99.9 133.9 151.6 92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3 56-51.7 101.1-102.7 133.9-151.6 20.7-30.9 37-61.5 48.2-91 13.5-35.3 20.3-70 20.3-103.3 0.1-35.3-7-69.6-20.9-101.9zM512 814.8S156 586.7 156 385.5C156 283.6 240.3 201 344.3 201c73.1 0 136.5 40.8 167.7 100.4C543.2 241.8 606.6 201 679.7 201c104 0 188.3 82.6 188.3 184.5 0 201.2-356 429.3-356 429.3z" />
    </svg>
)

const MoreIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="9" width="2" height="2" fill="currentColor" />
        <rect x="9" y="9" width="2" height="2" fill="currentColor" />
        <rect x="14" y="9" width="2" height="2" fill="currentColor" />
    </svg>
)

const ClockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" />
        <path d="M12 7.33325V11.9999H16.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const CartIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="15.4396" cy="16.3" r="1.3" fill="currentColor" />
        <circle cx="6.28291" cy="16.3" r="1.3" fill="currentColor" />
        <path d="M2.36523 3.5L4.76272 3.5C4.81071 3.5 4.85193 3.53409 4.86094 3.58123L6.6294 12.8347C6.63841 12.8818 6.67963 12.9159 6.72762 12.9159H15.5598C15.6078 12.9159 15.649 12.8818 15.658 12.8347L16.8194 6.76794C16.8312 6.70629 16.7839 6.64914 16.7212 6.64914H5.44525" stroke="currentColor" strokeWidth="1.6" />
    </svg>
)

const ListingIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M8 1L15 8L8 15H1V8L8 1ZM6.13333 11.2667C6.13333 12.0399 5.50651 12.6667 4.73332 12.6667C3.96012 12.6667 3.33332 12.0399 3.33332 11.2667C3.33332 10.4934 3.96012 9.86667 4.73332 9.86667C5.50651 9.86667 6.13333 10.4934 6.13333 11.2667Z" />
    </svg>
)

const CancelListingIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M8.40723 0.800049L15.4072 7.80005L12.6143 10.5929L5.61433 3.59294L8.40723 0.800049ZM10.2001 13.0072L12.2002 15.0072L13.6144 13.593L2.11441 2.09302L0.700195 3.50723L3.20012 6.00716L1.40723 7.80005V14.8H8.40723L10.2001 13.0072ZM6.54056 11.0667C6.54056 11.8399 5.91374 12.4667 5.14055 12.4667C4.36735 12.4667 3.74055 11.8399 3.74055 11.0667C3.74055 10.2934 4.36735 9.66672 5.14055 9.66672C5.91374 9.66672 6.54056 10.2934 6.54056 11.0667Z" />
    </svg>
)

const SaleIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1L15 8L8 15H1V8L8 1ZM6.13333 11.2667C6.13333 12.0399 5.50651 12.6667 4.73332 12.6667C3.96012 12.6667 3.33332 12.0399 3.33332 11.2667C3.33332 10.4934 3.96012 9.86667 4.73332 9.86667C5.50651 9.86667 6.13333 10.4934 6.13333 11.2667Z" />
        <path d="M9 6L12 9M12 6L9 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
)

const ExternalLinkIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M5.33333 2C5.70152 2 6 2.29848 6 2.66667C6 3.00856 5.74264 3.29034 5.41108 3.32885L5.33333 3.33333H3.33333V12.6667H12.6667V10.6667C12.6667 10.2985 12.9651 10 13.3333 10C13.6752 10 13.957 10.2574 13.9955 10.5889L14 10.6667V12.6667C14 13.3696 13.4561 13.9454 12.7662 13.9963L12.6667 14H3.33333C2.63043 14 2.05456 13.4561 2.00366 12.7662L2 12.6667V3.33333C2 2.63043 2.54392 2.05456 3.23383 2.00366L3.33333 2H5.33333Z" fill="#20a886" />
        <path d="M12.8613 2.19526C13.1216 1.93491 13.5437 1.93491 13.8041 2.19526C14.0444 2.43558 14.0629 2.81374 13.8595 3.07527L13.8041 3.13807L7.80409 9.13807C7.54374 9.39842 7.12163 9.39842 6.86128 9.13807C6.62096 8.89775 6.60247 8.51959 6.80582 8.25807L6.86128 8.19526L12.8613 2.19526Z" fill="#20a886" />
        <path d="M13.3327 2C13.6746 2 13.9564 2.25736 13.9949 2.58892L13.9993 2.66667V6.66667C13.9993 7.03486 13.7009 7.33333 13.3327 7.33333C12.9908 7.33333 12.709 7.07597 12.6705 6.74441L12.666 6.66667V3.33333H9.33268C8.99079 3.33333 8.70901 3.07597 8.6705 2.74441L8.66602 2.66667C8.66602 2.32478 8.92338 2.043 9.25493 2.00449L9.33268 2H13.3327Z" fill="#20a886" />
    </svg>
)

// NFT Media component - handles images, videos, and gifs with fallback to collection image
function NFTMedia({
    src,
    animationUrl,
    fallbackSrc,
    alt,
    className = ""
}: {
    src: string | null
    animationUrl?: string | null
    fallbackSrc?: string | null
    alt: string
    className?: string
}) {
    const [hasError, setHasError] = React.useState(false)
    const [videoError, setVideoError] = React.useState(false)
    const [fallbackError, setFallbackError] = React.useState(false)

    React.useEffect(() => {
        setHasError(false)
        setVideoError(false)
        setFallbackError(false)
    }, [src, animationUrl, fallbackSrc])

    // Check if animationUrl is a video
    const isVideo = animationUrl && (
        animationUrl.endsWith('.mp4') ||
        animationUrl.endsWith('.webm') ||
        animationUrl.endsWith('.mov') ||
        animationUrl.includes('video') ||
        animationUrl.includes('.mp4') ||
        animationUrl.includes('.webm')
    )

    // Check if animationUrl is a gif
    const isGif = animationUrl && animationUrl.endsWith('.gif')

    // Determine if we should show fallback
    const showFallback = (!src && !animationUrl) || (hasError && videoError)
    const showPlaceholder = showFallback && (!fallbackSrc || fallbackError)

    // Show video if available and no error
    if (animationUrl && isVideo && !videoError) {
        return (
            <video
                src={animationUrl}
                autoPlay
                loop
                muted
                playsInline
                className={`h-full w-full object-cover ${className}`}
                onError={() => setVideoError(true)}
            />
        )
    }

    // Show gif/animated image if available
    if (animationUrl && (isGif || (!isVideo && !videoError))) {
        return (
            <img
                src={animationUrl}
                alt={alt}
                className={`h-full w-full object-cover ${className}`}
                onError={() => {
                    setVideoError(true)
                }}
            />
        )
    }

    // Show placeholder if no fallback available
    if (showPlaceholder) {
        return <div className={`h-full w-full bg-secondary ${className}`} />
    }

    // Show fallback (collection image) with warning
    if (showFallback && fallbackSrc && !fallbackError) {
        return (
            <div className="relative h-full w-full">
                <img
                    src={fallbackSrc}
                    alt={alt}
                    className={`h-full w-full object-cover ${className}`}
                    onError={() => setFallbackError(true)}
                />
                <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-black/70 text-white text-xs font-medium">
                    Content not available yet
                </div>
            </div>
        )
    }

    // Show regular image
    if (!src || hasError) {
        // Try fallback if main image fails
        if (fallbackSrc && !fallbackError) {
            return (
                <div className="relative h-full w-full">
                    <img
                        src={fallbackSrc}
                        alt={alt}
                        className={`h-full w-full object-cover ${className}`}
                        onError={() => setFallbackError(true)}
                    />
                    <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-black/70 text-white text-xs font-medium">
                        Content not available yet
                    </div>
                </div>
            )
        }
        return <div className={`h-full w-full bg-secondary ${className}`} />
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

// Skeleton components
function LeftColumnSkeleton() {
    return (
        <div className="space-y-6">
            {/* Image skeleton */}
            <div className="aspect-square w-full max-w-[400px] mx-auto lg:max-w-none rounded-xl bg-muted animate-pulse" />

            {/* Traits section skeleton */}
            <div>
                <div className="flex items-center justify-between py-4">
                    <div className="h-5 w-16 bg-muted animate-pulse rounded" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-lg border border-border bg-secondary/30 p-3">
                            <div className="h-3 w-12 bg-muted animate-pulse rounded mx-auto mb-2" />
                            <div className="h-4 w-20 bg-muted animate-pulse rounded mx-auto" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function RightColumnSkeleton() {
    return (
        <div className="space-y-4">
            {/* Collection name */}
            <div className="h-4 w-24 bg-muted animate-pulse rounded" />

            {/* NFT Name */}
            <div className="h-8 w-64 bg-muted animate-pulse rounded" />

            {/* Owner */}
            <div className="flex items-center gap-2">
                <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                <div className="h-4 w-20 bg-muted animate-pulse rounded" />
            </div>

            {/* Price Box */}
            <div className="space-y-4">
                {/* Price Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                        <div className="h-5 w-5 bg-muted animate-pulse rounded" />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                        <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <div className="h-6 w-6 bg-muted animate-pulse rounded-full" />
                    <div className="h-9 w-24 bg-muted animate-pulse rounded" />
                    <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <div className="flex-1 h-12 bg-muted animate-pulse rounded-lg" />
                    <div className="flex-1 h-12 bg-muted animate-pulse rounded-lg" />
                    <div className="w-12 h-12 bg-muted animate-pulse rounded-lg" />
                </div>
            </div>

            {/* Tabs Section */}
            <div>
                {/* Tab Headers */}
                <div className="flex border-b border-border gap-2 pb-3">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-4 w-16 bg-muted animate-pulse rounded" />
                    ))}
                </div>

                {/* Tab Content - Listings table skeleton */}
                <div className="p-4 space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4 py-2">
                            <div className="h-6 w-6 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-8 w-14 bg-muted animate-pulse rounded-lg ml-auto" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function ActivitySkeleton() {
    return (
        <div className="mt-8">
            <div className="overflow-hidden">
                <div className="flex items-center justify-between p-4">
                    <div className="h-6 w-28 bg-muted animate-pulse rounded" />
                    <div className="h-10 w-24 bg-muted animate-pulse rounded-lg" />
                </div>

                <div className="p-4 space-y-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex items-center gap-6 py-2">
                            <div className="h-6 w-6 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-8 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
                            <div className="h-4 w-14 bg-muted animate-pulse rounded" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default function NFTDetailPage() {
    const params = useParams()
    const collection_id = params.collection_id as string
    const nft_id = params.nft_id as string

    // Wallet connection
    const { address, isConnected } = useAccount()
    const { openConnectModal } = useConnectModal()

    // Buy NFT hook
    const { buyNFT, isLoading: isBuying, isConfirming, isSuccess, error: buyError, txHash, reset: resetBuy } = useBuyNFT()

    const [nft, setNft] = React.useState<NFTData | null>(null)
    const [listings, setListings] = React.useState<Listing[]>([])
    const [activities, setActivities] = React.useState<ActivityEvent[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [activeTab, setActiveTab] = React.useState<"listings" | "offers" | "info" | "description">("listings")
    const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, minutes: 0 })

    // Handle buy button click
    const handleBuyNow = React.useCallback(async () => {
        if (!isConnected) {
            openConnectModal?.()
            return
        }

        if (!nft?.contractAddress || !nft?.tokenId) {
            toast({
                title: "Error",
                description: "NFT information not available",
                variant: "destructive",
            })
            return
        }

        const result = await buyNFT({
            contractAddress: nft.contractAddress,
            tokenId: nft.tokenId,
            orderData: nft.orderData?.bestAsk,
        })

        if (result.success) {
            toast({
                title: "Transaction Submitted",
                description: "Your purchase is being processed...",
            })
        } else {
            toast({
                title: "Transaction Failed",
                description: result.error || "Something went wrong",
                variant: "destructive",
            })
        }
    }, [isConnected, openConnectModal, buyNFT, nft])

    // Show success toast when transaction confirms
    React.useEffect(() => {
        if (isSuccess && txHash) {
            toast({
                title: "Purchase Successful!",
                description: `NFT purchased successfully. TX: ${txHash.slice(0, 10)}...`,
                variant: "success",
            })
            resetBuy()
        }
    }, [isSuccess, txHash, resetBuy])

    // Fetch NFT data
    const fetchNFTData = React.useCallback(async () => {
        setIsLoading(true)
        try {
            // First, get collection info to find the contract address
            const collectionRes = await fetch("https://api.element.market/graphql?args=CollectionDetailStats", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "31c6df7324b8fa084d324b994fb031ac5ad2000c398c455af167e9c8c92391ea.6249.1766439745",
                    "x-query-args": "CollectionDetailStats"
                },
                body: JSON.stringify({
                    operationName: "CollectionDetailStats",
                    variables: { slug: collection_id },
                    query: `query CollectionDetailStats($slug: String!) {
                        collection(slug: $slug) {
                            id name slug imageUrl
                            contracts { address }
                        }
                    }`
                })
            })
            const collectionJson = await collectionRes.json()
            const collection = collectionJson.data?.collection

            if (!collection) {
                throw new Error("Collection not found")
            }

            const contractAddress = collection.contracts?.[0]?.address

            // Polygon chain - our marketplace only supports Polygon
            const chain = "polygon"
            const chainId = "0x89"

            // Fetch asset details using AssetsDetail endpoint
            const assetDetailRes = await fetch("https://api.element.market/graphql?args=AssetsDetail", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "19cf4b2115a36bbf5d15f7dd1a889f9c7f0aae7a2e612f2f892699f98358fd72.1962.1766533094",
                    "x-query-args": "AssetsDetail"
                },
                body: JSON.stringify({
                    operationName: "AssetsDetail",
                    variables: {
                        blockChain: { chain, chainId },
                        contractAddress,
                        tokenId: nft_id
                    },
                    query: `query AssetsDetail($blockChain: BlockChainInput!, $contractAddress: Address!, $tokenId: String!) {
                        asset(identity: {blockChain: $blockChain, contractAddress: $contractAddress, tokenId: $tokenId}) {
                            tokenId
                            name
                            description
                            imageUrl
                            imagePreviewUrl
                            animationUrl
                            chain
                            chainId
                            contractAddress
                            traits {
                                trait
                                value
                            }
                            collection {
                                name
                                slug
                                imageUrl
                            }
                            pendingTx {
                                time
                                hash
                            }
                            orderData {
                                bestAsk {
                                    orderId
                                    chain
                                    chainId
                                    expirationTime
                                    listingTime
                                    maker
                                    paymentToken
                                    quantity
                                    priceBase
                                    priceUSD
                                    price
                                    standard
                                }
                                bestBid {
                                    orderId
                                    price
                                    priceBase
                                    priceUSD
                                    standard
                                    expirationTime
                                }
                            }
                            assetEventData {
                                lastSale {
                                    lastSalePrice
                                    lastSalePriceUSD
                                    lastSaleToken
                                }
                            }
                            assetOwners(first: 1) {
                                edges {
                                    node {
                                        account {
                                            address
                                            profileImageUrl
                                            userName
                                        }
                                    }
                                }
                            }
                        }
                    }`
                })
            })
            const assetDetailJson = await assetDetailRes.json()
            const asset = assetDetailJson.data?.asset

            // Fetch listings/orders using AssetsDetailPrice endpoint
            const ordersRes = await fetch("https://api.element.market/graphql?args=AssetsDetailPrice", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "zQbYj7RhC1VHIBdWU63ki5AJKXloamDT",
                    "x-api-sign": "fd44e54a2d68f119b7fa6df6ea911d21108e84436181e8ccd7a90732d20bdab2.9071.1766533094",
                    "x-query-args": "AssetsDetailPrice"
                },
                body: JSON.stringify({
                    operationName: "AssetsDetailPrice",
                    variables: {
                        first: 24,
                        identity: {
                            blockChain: { chain, chainId },
                            contractAddress,
                            tokenId: nft_id
                        },
                        orderType: 1 // 1 = listings
                    },
                    query: `query AssetsDetailPrice($before: String, $after: String, $first: Int, $last: Int, $identity: AssetIdentityInput!, $orderType: Int, $maker: String) {
                        orders: ordersV3(before: $before, after: $after, first: $first, last: $last, input: {identity: $identity, orderType: $orderType, maker: $maker}) {
                            edges {
                                cursor
                                node {
                                    orderId
                                    chain
                                    chainId
                                    expirationTime
                                    listingTime
                                    maker
                                    paymentToken
                                    quantity
                                    priceBase
                                    priceUSD
                                    price
                                    standard
                                    contractAddress
                                    tokenId
                                    asset {
                                        collection {
                                            stats {
                                                collectionFloorPrice {
                                                    floorPriceSource
                                                    coin {
                                                        chain
                                                        chainId
                                                        name
                                                        address
                                                        icon
                                                        accuracy
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    makerAccount {
                                        address
                                        profileImageUrl
                                        userName
                                    }
                                }
                            }
                            pageInfo {
                                endCursor
                                hasNextPage
                            }
                        }
                    }`
                })
            })
            const ordersJson = await ordersRes.json()
            const orders = ordersJson.data?.orders?.edges || []

            if (asset) {
                const ownerAccount = asset.assetOwners?.edges?.[0]?.node?.account
                const bestAsk = asset.orderData?.bestAsk
                const bestBid = asset.orderData?.bestBid
                const lastSale = asset.assetEventData?.lastSale

                // Get floor price info from orders if available
                const floorPriceInfo = orders[0]?.node?.asset?.collection?.stats?.collectionFloorPrice

                setNft({
                    tokenId: asset.tokenId,
                    name: asset.name || `#${asset.tokenId}`,
                    imageUrl: asset.imagePreviewUrl || asset.imageUrl,
                    animationUrl: asset.animationUrl,
                    price: bestAsk?.price || null,
                    priceUsd: bestAsk?.priceUSD || null,
                    owner: ownerAccount?.address || null,
                    ownerUsername: ownerAccount?.userName || null,
                    collection: {
                        name: asset.collection?.name || collection.name,
                        slug: asset.collection?.slug || collection.slug,
                        imageUrl: asset.collection?.imageUrl || collection.imageUrl
                    },
                    orderData: {
                        bestAsk: bestAsk ? {
                            orderId: bestAsk.orderId,
                            price: bestAsk.price,
                            priceBase: bestAsk.priceBase,
                            priceUSD: bestAsk.priceUSD,
                            standard: bestAsk.standard,
                            expirationTime: bestAsk.expirationTime,
                            paymentToken: bestAsk.paymentToken,
                            maker: bestAsk.maker
                        } : null,
                        bestBid: bestBid ? {
                            orderId: bestBid.orderId,
                            price: bestBid.price,
                            priceBase: bestBid.priceBase,
                            priceUSD: bestBid.priceUSD,
                            standard: bestBid.standard,
                            expirationTime: bestBid.expirationTime
                        } : null
                    },
                    lastSale: lastSale ? {
                        price: lastSale.lastSalePrice,
                        priceUsd: lastSale.lastSalePriceUSD
                    } : null,
                    traits: asset.traits?.map((t: any) => ({
                        trait: t.trait,
                        value: t.value,
                        rarity: null
                    })) || [],
                    description: asset.description,
                    contractAddress,
                    floorPrice: floorPriceInfo?.floorPriceSource || null,
                    floorPriceCoin: floorPriceInfo?.coin ? {
                        name: floorPriceInfo.coin.name,
                        icon: floorPriceInfo.coin.icon
                    } : null
                })

                // Set listings from orders
                if (orders.length > 0) {
                    const listingsData: Listing[] = orders.map((edge: any) => {
                        const order = edge.node
                        const coin = order.asset?.collection?.stats?.collectionFloorPrice?.coin
                        const expDate = new Date(order.expirationTime * 1000)
                        const now = new Date()
                        const diffDays = Math.ceil((expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

                        return {
                            orderId: order.orderId,
                            market: order.standard || "element-ex-v3",
                            price: order.price,
                            priceBase: order.priceBase,
                            priceUsd: order.priceUSD,
                            expiration: diffDays > 0 ? `${diffDays} days` : "Expired",
                            expirationTime: order.expirationTime,
                            from: order.makerAccount?.address?.slice(2, 8).toUpperCase() || "Unknown",
                            fromUsername: order.makerAccount?.userName || null,
                            paymentToken: order.paymentToken,
                            currencyIcon: coin?.icon || getCurrencyIcon(order.paymentToken),
                            currencyName: coin?.name || getCurrencyName(order.paymentToken)
                        }
                    })
                    setListings(listingsData)

                    // Calculate time left from first listing
                    const firstOrder = orders[0]?.node
                    if (firstOrder?.expirationTime) {
                        const expDate = new Date(firstOrder.expirationTime * 1000)
                        const now = new Date()
                        const diff = expDate.getTime() - now.getTime()
                        if (diff > 0) {
                            const days = Math.floor(diff / (1000 * 60 * 60 * 24))
                            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
                            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
                            setTimeLeft({ days, hours, minutes })
                        }
                    }
                }

                // Set activities based on available data
                const activityList: ActivityEvent[] = []

                if (bestAsk) {
                    activityList.push({
                        market: bestAsk.standard || "element-ex-v3",
                        eventType: "Listing",
                        price: bestAsk.price,
                        priceUsd: bestAsk.priceUSD,
                        currency: getCurrencyName(bestAsk.paymentToken),
                        currencyIcon: getCurrencyIcon(bestAsk.paymentToken),
                        quantity: 1,
                        from: ownerAccount?.address?.slice(2, 8).toUpperCase() || "Unknown",
                        to: null,
                        date: "1mo ago",
                        txHash: null
                    })
                }

                if (lastSale) {
                    activityList.push({
                        market: "OpenSea",
                        eventType: "Sale",
                        price: lastSale.lastSalePrice,
                        priceUsd: lastSale.lastSalePriceUSD,
                        currency: getCurrencyName(lastSale.lastSaleToken),
                        currencyIcon: getCurrencyIcon(lastSale.lastSaleToken),
                        quantity: 1,
                        from: "Previous Owner",
                        to: ownerAccount?.address?.slice(2, 8).toUpperCase() || "Unknown",
                        date: "Earlier",
                        txHash: null
                    })
                }

                setActivities(activityList)
            }
        } catch (err) {
            console.error("Fetch error:", err)
        } finally {
            setIsLoading(false)
        }
    }, [collection_id, nft_id])

    // Helper function to get currency icon based on payment token (Polygon only)
    const getCurrencyIcon = (paymentToken: string) => {
        const isNative = paymentToken === "0x0000000000000000000000000000000000000000"
        return isNative
            ? "https://s.nfte.so/icon/currency/matic.svg"
            : "https://s.nfte.so/icon/currency/weth.svg"
    }

    // Helper function to get currency name based on payment token (Polygon only)
    const getCurrencyName = (paymentToken: string) => {
        const isNative = paymentToken === "0x0000000000000000000000000000000000000000"
        return isNative ? "MATIC" : "WETH"
    }

    React.useEffect(() => {
        fetchNFTData()
    }, [fetchNFTData])

    const formatPrice = (num: number) => {
        if (!num && num !== 0) return "-"
        if (num < 0.0001) return num.toExponential(2)
        if (num < 1) return num.toFixed(4)
        return num.toFixed(2)
    }

    const formatAddress = (address: string | null) => {
        if (!address) return "Unknown"
        if (address.startsWith("0x")) {
            return address.slice(2, 8).toUpperCase()
        }
        return address.slice(0, 6).toUpperCase()
    }

    const getMarketplaceIcon = (standard: string) => {
        const s = standard?.toLowerCase() || ""
        if (s.includes("element")) return "https://static.element.bid/build/img/element-market-icon.svg"
        if (s.includes("opensea") || s.includes("seaport")) return "https://static.element.bid/build/img/opensea-137e22eb.svg"
        if (s.includes("blur")) return "https://static.element.bid/build/img/blurswap-721513bd.svg"
        if (s.includes("looksrare")) return "https://static.element.bid/build/img/looksrare.svg"
        return "https://s.nfte.so/icon/market/opensea.svg"
    }

    const tabs = [
        { id: "listings" as const, label: "Listings" },
        { id: "offers" as const, label: "Offers" },
        { id: "info" as const, label: "Info" },
        { id: "description" as const, label: "Description" }
    ]

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <Header />

            <main className="mx-auto max-w-[1400px] px-4 py-4 sm:py-6 lg:px-9 lg:py-8 overflow-x-hidden">
                <div className="grid gap-6 lg:gap-9 lg:grid-cols-[minmax(300px,502px)_1fr]">
                    {/* Left Column - Image and Traits */}
                    <div className="space-y-6 min-w-0">
                        {isLoading ? (
                            <LeftColumnSkeleton />
                        ) : (
                            <>
                                <div className="relative aspect-square overflow-hidden rounded-xl bg-card w-full max-w-[400px] mx-auto lg:max-w-none">
                                    <NFTMedia
                                        src={nft?.imageUrl || null}
                                        animationUrl={nft?.animationUrl}
                                        fallbackSrc={nft?.collection.imageUrl}
                                        alt={nft?.name || "NFT"}
                                        className="rounded-xl"
                                    />
                                </div>

                                {/* Traits Section */}
                                {nft && nft.traits && nft.traits.length > 0 && (
                                    <div>
                                        <div className="flex items-center justify-between py-4">
                                            <h3 className="font-semibold">Traits</h3>
                                        </div>
                                        <div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                                {nft.traits.map((trait, index) => (
                                                    <div
                                                        key={index}
                                                        className="rounded-lg border border-border bg-secondary/30 p-3 text-center hover:bg-secondary/50 transition-colors cursor-pointer"
                                                    >
                                                        <p className="text-xs text-muted-foreground uppercase tracking-wide">{trait.trait}</p>
                                                        <p className="mt-1 font-medium text-sm truncate" title={trait.value}>{trait.value}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-4 min-w-0">
                        {isLoading ? (
                            <RightColumnSkeleton />
                        ) : nft && (
                            <>
                                {/* Header with collection name and action buttons */}
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <Link
                                            href={`/collections/${collection_id}`}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {nft.collection.name}
                                        </Link>
                                    </div>
                                </div>

                                {/* NFT Name */}
                                <h1 className="text-2xl font-bold md:text-3xl">{nft.name}</h1>

                                {/* Owner */}
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-muted-foreground">Owned by</span>
                                    <span className="text-foreground font-medium">{formatAddress(nft.owner)}</span>
                                </div>

                                {/* Price Box */}
                                <div className="rounded-xl border border-border p-4 sm:p-5 bg-card/50">
                                    {/* Price Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span>Best Price From</span>
                                            {nft.orderData?.bestAsk && (
                                                <img
                                                    src={getMarketplaceIcon(nft.orderData.bestAsk.standard)}
                                                    alt="Marketplace"
                                                    className="h-5 w-5"
                                                />
                                            )}
                                        </div>
                                        {nft.orderData?.bestAsk && timeLeft.days > 0 && (
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <ClockIcon />
                                                <span>Time Left</span>
                                                <div className="flex items-center gap-1">
                                                    <span className="font-bold text-foreground">{timeLeft.days}</span>d
                                                    <span className="font-bold text-foreground">{timeLeft.hours}</span>h
                                                    <span className="font-bold text-foreground">{timeLeft.minutes}</span>m
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-baseline gap-2 mb-4">
                                        <img
                                            src={nft.floorPriceCoin?.icon || getCurrencyIcon(nft.orderData?.bestAsk?.paymentToken || "")}
                                            alt={nft.floorPriceCoin?.name || "Currency"}
                                            className="h-6 w-6"
                                        />
                                        <span className="text-3xl font-bold">
                                            {nft.price ? formatPrice(nft.price) : "-"}
                                        </span>
                                        {nft.priceUsd && (
                                            <span className="text-sm text-muted-foreground">
                                                (${nft.priceUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})
                                            </span>
                                        )}
                                    </div>

                                    {/* Top Offer */}
                                    {nft.orderData?.bestBid && (
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                                            <span>Top Offer:</span>
                                            <img
                                                src={getCurrencyIcon("weth")}
                                                alt="WETH"
                                                className="h-4 w-4"
                                            />
                                            <span className="font-medium text-foreground">{formatPrice(nft.orderData.bestBid.price)}</span>
                                            <span>(${nft.orderData.bestBid.priceUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})</span>
                                        </div>
                                    )}


                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={handleBuyNow}
                                            disabled={!nft.orderData?.bestAsk || isBuying || isConfirming}
                                            className="flex items-center justify-center flex-1 py-2 rounded-xl bg-foreground text-background font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isBuying ? "Processing..." : isConfirming ? "Confirming..." : !isConnected ? "Connect Wallet" : nft.orderData?.bestAsk ? "Buy Now" : "Not Listed"}
                                        </button>
                                        <button className="flex items-center justify-center flex-1 sm:flex-none sm:w-32 py-2 rounded-xl border border-border bg-transparent font-semibold hover:bg-secondary transition-colors">
                                            Make Offer
                                        </button>
                                        <button className="flex items-center justify-center w-full sm:w-12 py-2 rounded-xl border border-border bg-transparent hover:bg-secondary transition-colors shrink-0">
                                            <CartIcon />
                                        </button>
                                    </div>
                                </div>

                                {/* Tabs Section */}
                                <div className="rounded-xl border border-border overflow-hidden">
                                    {/* Tab Headers */}
                                    <div className="flex overflow-x-auto scrollbar-hide border-b border-border bg-secondary/30">
                                        {tabs.map((tab) => (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`px-4 sm:px-5 py-3 sm:py-3.5 text-sm font-medium transition-colors whitespace-nowrap ${
                                                    activeTab === tab.id
                                                        ? "text-foreground border-b-2 border-foreground bg-background"
                                                        : "text-muted-foreground hover:text-foreground"
                                                }`}
                                            >
                                                {tab.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Tab Content */}
                                    <div className="p-4">
                                        {activeTab === "listings" && (
                                            <div className="overflow-x-auto">
                                                <table className="w-full min-w-[500px]">
                                                    <thead>
                                                        <tr className="text-xs text-muted-foreground">
                                                            <th className="py-2 px-3 text-center font-medium">Market</th>
                                                            <th className="py-2 px-3 text-left font-medium">Price</th>
                                                            <th className="py-2 px-3 text-left font-medium">USD Price</th>
                                                            <th className="py-2 px-3 text-left font-medium">Expiration</th>
                                                            <th className="py-2 px-3 text-left font-medium">From</th>
                                                            <th className="py-2 px-3 text-center font-medium"></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {listings.length === 0 ? (
                                                            <tr>
                                                                <td colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                                                                    No active listings
                                                                </td>
                                                            </tr>
                                                        ) : (
                                                            listings.map((listing) => (
                                                                <tr key={listing.orderId} className="border-t border-border/50">
                                                                    <td className="py-3 px-3 text-center">
                                                                        <img
                                                                            src={getMarketplaceIcon(listing.market)}
                                                                            alt={listing.market}
                                                                            className="h-6 w-6 mx-auto"
                                                                        />
                                                                    </td>
                                                                    <td className="py-3 px-3">
                                                                        <div className="flex items-center gap-1.5">
                                                                            <img src={listing.currencyIcon} alt={listing.currencyName} className="h-4 w-4" />
                                                                            <span className="font-medium">{formatPrice(listing.price)}</span>
                                                                        </div>
                                                                    </td>
                                                                    <td className="py-3 px-3">
                                                                        <span className="text-sm">${listing.priceUsd?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || "-"}</span>
                                                                    </td>
                                                                    <td className="py-3 px-3">
                                                                        <span className="text-sm">{listing.expiration}</span>
                                                                    </td>
                                                                    <td className="py-3 px-3">
                                                                        <span className="text-sm font-medium text-primary">{listing.fromUsername || listing.from}</span>
                                                                    </td>
                                                                    <td className="py-3 px-3 text-center">
                                                                        <button
                                                                            onClick={handleBuyNow}
                                                                            disabled={isBuying || isConfirming}
                                                                            className="px-4 py-1.5 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                                        >
                                                                            {isBuying || isConfirming ? "..." : "Buy"}
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        {activeTab === "offers" && (
                                            <div className="py-8 text-center text-sm text-muted-foreground">
                                                No offers yet
                                            </div>
                                        )}

                                        {activeTab === "info" && (
                                            <div className="space-y-3 py-2">
                                                <div className="flex items-center justify-between py-2">
                                                    <span className="text-sm text-muted-foreground">Contract Address</span>
                                                    <a
                                                        href={`https://polygonscan.com/address/${nft.contractAddress}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-sm text-primary hover:underline flex items-center gap-1"
                                                    >
                                                        {nft.contractAddress ? `${nft.contractAddress.slice(0, 6)}...${nft.contractAddress.slice(-4)}` : "-"}
                                                        <ExternalLinkIcon />
                                                    </a>
                                                </div>
                                                <div className="flex items-center justify-between py-2 border-t border-border/50">
                                                    <span className="text-sm text-muted-foreground">Token ID</span>
                                                    <span className="text-sm font-medium max-w-[200px] truncate" title={nft.tokenId}>
                                                        {nft.tokenId.length > 20 ? `${nft.tokenId.slice(0, 16)}...` : nft.tokenId}
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-between py-2 border-t border-border/50">
                                                    <span className="text-sm text-muted-foreground">Blockchain</span>
                                                    <span className="text-sm font-medium capitalize">Polygon</span>
                                                </div>
                                                <div className="flex items-center justify-between py-2 border-t border-border/50">
                                                    <span className="text-sm text-muted-foreground">Token Standard</span>
                                                    <span className="text-sm font-medium">ERC-721</span>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === "description" && (
                                            <div className="py-4">
                                                <p className="text-sm text-muted-foreground">
                                                    {nft.description || "No description available"}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Item Activity Section */}
                {isLoading ? (
                    <ActivitySkeleton />
                ) : (
                    <div className="mt-8">
                        <div className="overflow-hidden">
                            <div className="flex items-center justify-between p-4">
                                <h2 className="text-lg font-semibold">Item Activity</h2>
                                <select className="h-10 px-3 rounded-lg bg-secondary text-sm font-medium cursor-pointer outline-none focus:ring-2 focus:ring-ring">
                                    <option value="all">All</option>
                                    <option value="listings">Listings</option>
                                    <option value="sales">Sales</option>
                                    <option value="transfers">Transfers</option>
                                </select>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[800px]">
                                    <thead>
                                        <tr className="text-xs text-muted-foreground border-b border-border">
                                            <th className="py-3 px-4 text-center font-medium">Market</th>
                                            <th className="py-3 px-4 text-left font-medium">Event</th>
                                            <th className="py-3 px-4 text-right font-medium">Price</th>
                                            <th className="py-3 px-4 text-center font-medium">Quantity</th>
                                            <th className="py-3 px-4 text-left font-medium">From</th>
                                            <th className="py-3 px-4 text-left font-medium">To</th>
                                            <th className="py-3 px-4 text-center font-medium">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activities.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="py-12 text-center text-sm text-muted-foreground">
                                                No activity yet
                                            </td>
                                        </tr>
                                    ) : (
                                        activities.map((activity, index) => (
                                            <tr key={index} className="hover:bg-muted/30 transition-colors">
                                                <td className="py-4 px-4 text-center">
                                                    <img
                                                        src={getMarketplaceIcon(activity.market)}
                                                        alt={activity.market}
                                                        className="h-6 w-6 mx-auto"
                                                    />
                                                </td>
                                                <td className="py-4 px-4">
                                                    <div className="flex items-center gap-2">
                                                        {activity.eventType === "Listing" && <ListingIcon />}
                                                        {activity.eventType === "Sale" && <SaleIcon />}
                                                        {activity.eventType === "Cancel Listing" && <CancelListingIcon />}
                                                        <span className="text-sm">{activity.eventType}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-right">
                                                    {activity.price ? (
                                                        <div>
                                                            <div className="flex items-center justify-end gap-1.5">
                                                                <img src={activity.currencyIcon} alt={activity.currency} className="h-4 w-4" />
                                                                <span className="font-medium">{formatPrice(activity.price)}</span>
                                                            </div>
                                                            {activity.priceUsd && (
                                                                <span className="text-xs text-muted-foreground">
                                                                    ${activity.priceUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <span className="text-sm">{activity.quantity}</span>
                                                </td>
                                                <td className="py-4 px-4">
                                                    <span className="text-sm font-medium text-primary">{activity.from}</span>
                                                </td>
                                                <td className="py-4 px-4">
                                                    <span className="text-sm text-muted-foreground">{activity.to || "--"}</span>
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <div className="flex items-center justify-center gap-1">
                                                        <span className="text-sm text-muted-foreground">{activity.date}</span>
                                                        {activity.txHash && <ExternalLinkIcon />}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}
