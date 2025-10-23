import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4 sm:h-16">
        <Link href="/" className="flex items-center">
          <h1 className="font-serif text-xl font-bold text-primary sm:text-2xl">Star of Siam</h1>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button asChild size="sm" className="text-xs sm:text-sm">
            <Link href="#booking">Book Now</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm">
            <Link href="#menu">Menu</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
