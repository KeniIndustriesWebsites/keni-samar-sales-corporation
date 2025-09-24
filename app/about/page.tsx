"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Clock, Shield, Truck, Star } from "lucide-react"

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Gradient Background */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/parcel-logistics-warehouse.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge className="mb-4 text-sm px-4 py-2">Established Excellence</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              About <span className="text-primary">Samar Sales</span> Coroporation
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Your premier partner in comprehensive parcel packaging and postal solutions, delivering excellence across
              every shipment since our founding.
            </p>
            <div className={`flex flex-wrap justify-center gap-4 text-sm transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
              <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2">
                <Award className="h-4 w-4 text-primary" />
                <span>Industry Leader</span>
              </div>
              <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2">
                <Users className="h-4 w-4 text-primary" />
                <span>1000+ Clients</span>
              </div>
              <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2">
                <Star className="h-4 w-4 text-primary" />
                <span>Premium Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story with Visual Appeal */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-1000 delay-500 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <div className="space-y-8">
              <div>
                <Badge variant="outline" className="mb-4">
                  Our Journey
                </Badge>
                <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
                  Pioneering Excellence in <span className="text-primary">Packaging Solutions</span>
                </h2>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Samar Sales Coroporation stands as a beacon of reliability in the parcel packaging industry. We've
                  built our reputation on understanding that every package tells a story, and every shipment carries
                  someone's trust.
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  From humble beginnings to becoming a trusted name across industries, our journey has been defined by
                  innovation, quality, and an unwavering commitment to our clients' success. We don't just supply
                  packaging materials – we provide peace of mind.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-2">500+</div>
                    <div className="text-sm text-muted-foreground">Premium Products</div>
                  </div>
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-2">99.8%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform rotate-3" />
              <img
                src="/modern-warehouse-packaging-facility.jpg"
                alt="Samar Sales Coroporation modern facility"
                className="relative rounded-2xl shadow-2xl w-full transform -rotate-1 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-background border border-border rounded-lg p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Live Operations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section with Enhanced Design */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge variant="outline" className="mb-4">
              Core Values
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">What Drives Us Forward</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our values aren't just words on a wall – they're the foundation of every interaction, every product we
              deliver, and every relationship we build.
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Quality Assurance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every product undergoes rigorous quality checks. We source only premium materials that meet the
                  highest industry standards, ensuring your packages arrive safely.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Reliable Service</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Time is precious in business. Our streamlined processes and dedicated team ensure consistent
                  availability and prompt delivery that keeps your operations running smoothly.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Partnership Focus</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We don't just serve customers – we build partnerships. Our expert team provides personalized guidance
                  and innovative solutions tailored to your unique needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics with Visual Impact */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge variant="outline" className="mb-4">
              By The Numbers
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">Proven Track Record</h2>
          </div>

          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <div className="text-center group">
              <div className="relative mb-4">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  500+
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-muted-foreground font-medium">Premium Products</div>
              <div className="text-sm text-muted-foreground/70">In Our Catalog</div>
            </div>

            <div className="text-center group">
              <div className="relative mb-4">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  1000+
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-muted-foreground font-medium">Happy Clients</div>
              <div className="text-sm text-muted-foreground/70">Nationwide</div>
            </div>

            <div className="text-center group">
              <div className="relative mb-4">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  24/7
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-muted-foreground font-medium">Support Available</div>
              <div className="text-sm text-muted-foreground/70">Always Here</div>
            </div>

            <div className="text-center group">
              <div className="relative mb-4">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  99%
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-muted-foreground font-medium">On-Time Delivery</div>
              <div className="text-sm text-muted-foreground/70">Guaranteed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement with Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/parcel-logistics-warehouse.jpg')] bg-cover bg-center opacity-5" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge className="mb-6">Our Mission</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-balance">
              Empowering Your Success Through <span className="text-primary">Exceptional Packaging</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12 text-pretty">
              To be the leading provider of comprehensive parcel packaging and postal solutions, empowering businesses
              with reliable, high-quality products and exceptional service. We are committed to supporting our clients'
              success through innovative packaging solutions, competitive pricing, and unwavering dedication to customer
              satisfaction.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
              <a
                href="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-accent transition-colors duration-200 hover:scale-105 transform"
              >
                <Truck className="h-5 w-5 mr-2" />
                Explore Our Products
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-border rounded-lg font-semibold hover:bg-muted transition-colors duration-200 hover:scale-105 transform"
              >
                Get Started Today
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
