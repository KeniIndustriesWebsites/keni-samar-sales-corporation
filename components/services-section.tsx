"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Package, Mail, Truck, Shield, Clock, Star } from "lucide-react"

const services = [
  {
    icon: Package,
    title: "Packaging Supplies",
    description: "Premium boxes, bubble wrap, packing tape, and protective materials for secure parcel shipping.",
    number: "01",
  },
  {
    icon: Mail,
    title: "Postal Stamps",
    description: "Complete range of postal stamps, priority mail stamps, and international shipping stamps.",
    number: "02",
  },
  {
    icon: Truck,
    title: "Shipping Solutions",
    description: "Express shipping labels, tracking systems, and logistics support for efficient delivery.",
    number: "03",
  },
  {
    icon: Shield,
    title: "Insurance & Protection",
    description: "Comprehensive shipping insurance and damage protection for valuable parcels and packages.",
    number: "04",
  },
  {
    icon: Clock,
    title: "Express Services",
    description: "Same-day and next-day shipping options with priority handling for urgent deliveries.",
    number: "05",
  },
  {
    icon: Star,
    title: "Custom Solutions",
    description: "Tailored packaging solutions and bulk ordering options for businesses and enterprises.",
    number: "06",
  },
]

export function ServicesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleItems((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index]
              }
              return prev
            })
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "50px 0px -50px 0px",
      },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-playfair text-3xl md:text-5xl lg:text-6xl font-light text-foreground mb-4 md:mb-6 text-balance">
            Our Product Range
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Comprehensive parcel packaging and postal solutions for all your shipping needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleItems.includes(index)

            return (
              <Card
                key={index}
                data-index={index}
                className={`group hover:shadow-xl transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm transform-gpu ${
                  isVisible ? "animate-scale-in opacity-100" : "opacity-0"
                }`}
                style={{
                  animationDelay: `${Math.min(index * 50, 300)}ms`,
                  backfaceVisibility: "hidden",
                }}
              >
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl md:text-6xl font-playfair font-light text-muted-foreground/20 group-hover:text-accent/30 transition-colors duration-300">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3 md:mb-4 group-hover:text-accent transition-colors duration-300 text-balance">
                    {service.title}
                  </h3>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
