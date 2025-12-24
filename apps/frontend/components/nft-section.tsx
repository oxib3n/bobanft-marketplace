import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { NFTCard } from "@/components/nft-card"
import type { NFT } from "@/lib/nft-data"

interface NFTSectionProps {
  title: string
  subtitle: string
  nfts: NFT[]
}

export function NFTSection({ title, subtitle, nfts }: NFTSectionProps) {
  return (
    <section className="border-b border-border py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
          </div>
          <Link
            href="/"
            className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nfts.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </section>
  )
}
