import { PublicHeader } from "@/components/public/public-header"
import { PublicHero } from "@/components/public/public-hero"
import { PublicServices } from "@/components/public/public-services"
import { PublicNews } from "@/components/public/public-news"
import { PublicFooter } from "@/components/public/public-footer"

export default function PublicPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main>
        <PublicHero />
        <PublicServices />
        <PublicNews />
      </main>
      <PublicFooter />
    </div>
  )
}
