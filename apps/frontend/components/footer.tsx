import Link from "next/link"
import { Twitter, MessageCircle, FileText } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-8 pb-8">
      <div className="mx-auto max-w-[1440px] px-6">

        {/* Invest Partners Section */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Left Side: Logo & Desc */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex-shrink-0">
              <img src="/logo.png" alt="BobaNFT Logo" className="h-8" />
            </Link>
            <div className="h-4 w-px bg-border hidden md:block"></div>
            <p className="text-sm text-muted-foreground hidden md:block">
              BobaNFT - The premier NFT marketplace on Polygon Network.
            </p>
          </div>

          {/* Right Side: Socials & Links */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Socials */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><MessageCircle className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FileText className="w-5 h-5" /></a>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground font-medium">
              <Link href="#" className="hover:text-foreground transition-colors">Docs</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Privacy Statement</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}
