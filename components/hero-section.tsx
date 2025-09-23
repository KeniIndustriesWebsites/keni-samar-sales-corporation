"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-muted/40">
        <div className="absolute inset-0 bg-[url('/modern-warehouse-packaging-facility.jpg')] bg-cover bg-center opacity-15"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-foreground mb-6 text-balance leading-tight">
            Premium Parcel
            <span className="block text-accent font-normal">Packaging & Stamps</span>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}
        >
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 md:mb-12 max-w-3xl mx-auto text-pretty leading-relaxed px-4">
            Samar Sales Corporation is your trusted partner for premium parcel packaging supplies, postal stamps, and
            shipping solutions for businesses of all sizes.
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center transition-all duration-1000 delay-500 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}
        >
          <Link href="/products">
            <Button
              size="lg"
              className="bg-primary hover:bg-accent text-primary-foreground px-6 md:px-8 py-3 md:py-4 text-base md:text-lg transition-all duration-200 hover:scale-105 group w-full sm:w-auto"
            >
              View Our Products
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="px-6 md:px-8 py-3 md:py-4 text-base md:text-lg transition-all duration-200 hover:scale-105 group bg-transparent w-full sm:w-auto"
            >
              <Play className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Get Quote
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
