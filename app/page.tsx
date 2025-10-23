import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ReviewsSection } from "@/components/reviews-section"
import { MenuSection } from "@/components/menu-section"
import { BookingSection } from "@/components/booking-section"
import { AboutSection } from "@/components/about-section"
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ReviewsSection />
      <MenuSection />
      <BookingSection />
      <AboutSection />
      <BlogSection />
      <Footer />
    </main>
  )
}
