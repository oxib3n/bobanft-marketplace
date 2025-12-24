export interface NFT {
  id: string
  name: string
  collection: string
  collectionId: string
  image: string
  price: number
  currency: string
  creator: string
  owner: string
  description: string
  attributes: { trait: string; value: string }[]
  soldAt?: string
  listedAt?: string
}

export const nfts: NFT[] = [
  {
    id: "1",
    name: "Cosmic Void #001",
    collection: "Cosmic Voids",
    collectionId: "cosmic-voids",
    image: "/abstract-dark-cosmic-void-digital-art.jpg",
    price: 2.5,
    currency: "ETH",
    creator: "0x1a2b...3c4d",
    owner: "0x5e6f...7g8h",
    description: "A journey through the infinite darkness of space, rendered in stunning monochrome detail.",
    attributes: [
      { trait: "Background", value: "Deep Space" },
      { trait: "Rarity", value: "Legendary" },
      { trait: "Edition", value: "1 of 1" },
    ],
    soldAt: "2024-12-20T10:30:00Z",
  },
  {
    id: "2",
    name: "Digital Horizon #042",
    collection: "Horizons",
    collectionId: "horizons",
    image: "/minimalist-geometric-horizon-black-white.jpg",
    price: 1.8,
    currency: "ETH",
    creator: "0x9i0j...1k2l",
    owner: "0x3m4n...5o6p",
    description: "Where digital meets the infinite, a horizon that stretches beyond perception.",
    attributes: [
      { trait: "Style", value: "Minimalist" },
      { trait: "Rarity", value: "Rare" },
      { trait: "Edition", value: "42 of 100" },
    ],
    soldAt: "2024-12-19T15:45:00Z",
  },
  {
    id: "3",
    name: "Neural Fragment #007",
    collection: "Neural Networks",
    collectionId: "neural-networks",
    image: "/neural-network-abstract-pattern-grayscale.jpg",
    price: 3.2,
    currency: "ETH",
    creator: "0x7q8r...9s0t",
    owner: "0x1u2v...3w4x",
    description: "A fragment of artificial consciousness, visualized in ethereal monochrome.",
    attributes: [
      { trait: "Complexity", value: "High" },
      { trait: "Rarity", value: "Epic" },
      { trait: "Edition", value: "7 of 50" },
    ],
    listedAt: "2024-12-21T08:00:00Z",
  },
  {
    id: "4",
    name: "Monolith #023",
    collection: "Monoliths",
    collectionId: "monoliths",
    image: "/3d-monolith-dark-minimalist-sculpture.jpg",
    price: 5.0,
    currency: "ETH",
    creator: "0x5y6z...7a8b",
    owner: "0x9c0d...1e2f",
    description: "Standing alone in the void, a monument to digital permanence.",
    attributes: [
      { trait: "Material", value: "Obsidian" },
      { trait: "Rarity", value: "Legendary" },
      { trait: "Edition", value: "23 of 25" },
    ],
    listedAt: "2024-12-20T12:00:00Z",
  },
  {
    id: "5",
    name: "Abstract Flow #089",
    collection: "Flows",
    collectionId: "flows",
    image: "/abstract-fluid-motion-black-white-art.jpg",
    price: 0.9,
    currency: "ETH",
    creator: "0x3g4h...5i6j",
    owner: "0x7k8l...9m0n",
    description: "Capturing the essence of movement in static form.",
    attributes: [
      { trait: "Motion", value: "Dynamic" },
      { trait: "Rarity", value: "Common" },
      { trait: "Edition", value: "89 of 500" },
    ],
    soldAt: "2024-12-18T20:15:00Z",
  },
  {
    id: "6",
    name: "Cipher #012",
    collection: "Ciphers",
    collectionId: "ciphers",
    image: "/encrypted-code-pattern-dark-tech-art.jpg",
    price: 4.2,
    currency: "ETH",
    creator: "0x1o2p...3q4r",
    owner: "0x5s6t...7u8v",
    description: "Hidden messages encoded in visual form, waiting to be decrypted.",
    attributes: [
      { trait: "Encryption", value: "SHA-256" },
      { trait: "Rarity", value: "Epic" },
      { trait: "Edition", value: "12 of 30" },
    ],
    listedAt: "2024-12-21T06:30:00Z",
  },
  {
    id: "7",
    name: "Void Walker #005",
    collection: "Void Walkers",
    collectionId: "void-walkers",
    image: "/silhouette-figure-walking-through-void.jpg",
    price: 7.5,
    currency: "ETH",
    creator: "0x9w0x...1y2z",
    owner: "0x3a4b...5c6d",
    description: "Traversing the space between realities, the void walker emerges.",
    attributes: [
      { trait: "Dimension", value: "Liminal" },
      { trait: "Rarity", value: "Mythic" },
      { trait: "Edition", value: "5 of 10" },
    ],
    soldAt: "2024-12-17T14:20:00Z",
  },
  {
    id: "8",
    name: "Pixel Storm #156",
    collection: "Pixel Storms",
    collectionId: "pixel-storms",
    image: "/pixel-art-storm-chaos-black-white.jpg",
    price: 1.2,
    currency: "ETH",
    creator: "0x7e8f...9g0h",
    owner: "0x1i2j...3k4l",
    description: "Digital chaos captured in pixel perfection.",
    attributes: [
      { trait: "Resolution", value: "256x256" },
      { trait: "Rarity", value: "Uncommon" },
      { trait: "Edition", value: "156 of 300" },
    ],
    listedAt: "2024-12-19T18:45:00Z",
  },
]

export function getRecentlySold(): NFT[] {
  return nfts.filter((nft) => nft.soldAt).slice(0, 4)
}

export function getRecentlyListed(): NFT[] {
  return nfts.filter((nft) => nft.listedAt).slice(0, 4)
}

export function getNFTById(id: string): NFT | undefined {
  return nfts.find((nft) => nft.id === id)
}

export function getAllNFTs(): NFT[] {
  return nfts
}
