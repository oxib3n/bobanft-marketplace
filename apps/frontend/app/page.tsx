import { Header } from "@/components/header"
import { HeroBanner } from "@/components/hero-banner"
import { RankingList } from "@/components/ranking-list"
import { MarketSignal } from "@/components/market-signal"
import { TrendingCarousel } from "@/components/trending-carousel"
import { SupportSection } from "@/components/support-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main className="flex-1">
        <HeroBanner />
        <RankingList />
        <MarketSignal />
        <TrendingCarousel />
        <SupportSection />
      </main>
      <Footer />
    </div>
  )
}
