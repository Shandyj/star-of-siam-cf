'use client'

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ScrollLink } from "@/components/scroll-link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-full flex h-14 items-center justify-between px-4 sm:h-16">
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/images/logo.svg"
            alt="Star of Siam Logo"
            width={40}
            height={40}
            className="h-8 w-8 sm:h-10 sm:w-10"
          />
          <h1 className="font-serif text-xl font-bold text-primary sm:text-2xl">Star of Siam</h1>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm">
            <ScrollLink href="#menu">Menu</ScrollLink>
          </Button>
          <Button asChild size="sm" className="text-xs sm:text-sm">
            <ScrollLink href="#booking">Book Now</ScrollLink>
          </Button>
        </div>
      </div>
    </header>
  )
}
