import Image from "next/image"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    name: "Cosmic Voids",
    items: 250,
    floor: 1.5,
    image: "/cosmic-void-collection-dark-abstract.jpg",
  },
  {
    name: "Neural Networks",
    items: 150,
    floor: 2.8,
    image: "/neural-network-collection-dark-tech.jpg",
  },
  {
    name: "Monoliths",
    items: 75,
    floor: 4.2,
    image: "/monolith-collection-dark-minimalist.jpg",
  },
]

export function FeaturedCollections() {
  return (
    <section className="border-b border-border py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Featured Collections</h2>
            <p className="mt-2 text-muted-foreground">Curated sets from top creators</p>
          </div>
          <button className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex">
            View All
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {collections.map((collection) => (
            <div
              key={collection.name}
              className="group relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-semibold">{collection.name}</h3>
                <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{collection.items} items</span>
                  <span>Floor: {collection.floor} ETH</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
