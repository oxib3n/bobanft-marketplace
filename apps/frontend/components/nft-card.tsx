import Image from "next/image"
import Link from "next/link"
import type { NFT } from "@/lib/nft-data"

interface NFTCardProps {
  nft: NFT
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <Link href={`/${nft.collectionId}/${nft.id}`} className="group">
      <div className="overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-muted-foreground/50 hover:shadow-2xl hover:shadow-foreground/5">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={nft.image || "/placeholder.svg"}
            alt={nft.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="p-4">
          <p className="text-xs text-muted-foreground">{nft.collection}</p>
          <h3 className="mt-1 font-semibold tracking-tight">{nft.name}</h3>

          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="font-mono text-sm font-semibold">
                {nft.price} {nft.currency}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Creator</p>
              <p className="font-mono text-xs">{nft.creator}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
