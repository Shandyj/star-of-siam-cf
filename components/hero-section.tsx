'use client'

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.play().catch(() => {
            console.log('Video autoplay not supported')
          })
        } else if (!entry.isIntersecting && videoRef.current) {
          videoRef.current.pause()
        }
      },
      { threshold: 0.25 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b bg-background min-h-[41rem] sm:min-h-[28rem] md:min-h-screen flex flex-col items-center justify-center py-16 sm:py-24 md:py-32"
      style={{ backgroundImage: 'url(/hero-placeholder.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video-min.mp4" type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="container px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-bold leading-tight text-balance text-white sm:text-4xl md:text-5xl">
            Authentic Thai in Keswick
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:mt-6 sm:text-base md:text-lg">
            Family-run, made-to-order Thai dishes on Main Street. Dine-in, takeaway, or order online — with plenty of
            vegan & gluten-free options.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4">
            <Button asChild size="default" className="w-full sm:w-auto">
              <Link href="#menu">Menu</Link>
            </Button>
            <Button asChild size="default" variant="outline" className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10">
              <Link href="#booking">Book a Table</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
