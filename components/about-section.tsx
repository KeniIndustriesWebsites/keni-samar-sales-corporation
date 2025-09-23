"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"}`}
          >
            <h2 className="font-playfair text-4xl md:text-6xl font-light text-foreground mb-8">
              Premium Packaging Solutions
              <span className="block text-accent">For Every Business</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Samar Sales Coroporation stands as a beacon of innovation in the parcel packaging industry, combining
                decades of expertise with cutting-edge solutions to deliver unparalleled results for our clients.
              </p>

              <p>
                Our approach integrates traditional packaging wisdom with modern technology, creating sustainable
                shipping strategies that adapt to evolving market dynamics and customer expectations.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-playfair font-light text-accent mb-2">25+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-playfair font-light text-accent mb-2">500+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Products Available</div>
              </div>
            </div>

            <Button className="mt-8 bg-primary hover:bg-accent text-primary-foreground transition-all duration-200 hover:scale-105 group">
              Learn More About Us
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Image */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "animate-slide-in-right opacity-100" : "opacity-0"}`}
          >
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-secondary to-muted rounded-lg overflow-hidden">
                <img
                  src="/modern-warehouse-packaging-facility.jpg"
                  alt="Modern packaging facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-lg backdrop-blur-sm border border-accent/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
