"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Package, Mail, Shield, Truck } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

const products = [
  {
    id: 1,
    name: "Corrugated Shipping Boxes",
    category: "Boxes",
    price: "$0.85 - $3.50",
    description: "Durable corrugated boxes in various sizes for secure shipping",
    image: "/corrugated-shipping-boxes.jpg",
    features: ["Multiple sizes", "Eco-friendly", "Strong construction", "Flat-packed"],
  },
  {
    id: 2,
    name: "Bubble Wrap Rolls",
    category: "Cushioning",
    price: "$12.99 - $45.99",
    description: "Premium bubble wrap for protecting fragile items during shipping",
    image: "/bubble-wrap-packaging.jpg",
    features: ["Various bubble sizes", "Perforated", "Anti-static options", "Recyclable"],
  },
  {
    id: 3,
    name: "Padded Mailer Envelopes",
    category: "Envelopes",
    price: "$0.45 - $1.25",
    description: "Self-sealing padded envelopes for documents and small items",
    image: "/padded-mailer-envelopes.jpg",
    features: ["Tear-resistant", "Moisture-resistant", "Self-sealing", "Lightweight"],
  },
  {
    id: 4,
    name: "Indian Definitive Stamps",
    category: "Stamps",
    price: "₹40 each",
    description: "Official India Post definitive stamps featuring national symbols and heritage",
    image: "https://m.media-amazon.com/images/I/81rGA2kWg6L.jpg",
    features: ["Multiple denominations", "Heritage designs", "National symbols", "Authentic India Post"],
  },
  {
    id: 5,
    name: "Packaging Tape Rolls",
    category: "Tape",
    price: "$2.99 - $8.99",
    description: "Heavy-duty packaging tape for secure box sealing",
    image: "/packaging-tape-rolls.jpg",
    features: ["Strong adhesive", "Clear/brown options", "Various widths", "Dispenser compatible"],
  },
  {
    id: 6,
    name: "India Post Parcel Boxes",
    category: "Boxes",
    price: "₹20 - ₹50",
    description: "Standard India Post approved boxes for domestic and international shipping",
    image: "data:image/jpeg;base64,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",
    features: ["Multiple sizes", "Sturdy construction", "International shipping", "Cost-effective"],
  },
  {
    id: 7,
    name: "Shipping Labels",
    category: "Labels",
    price: "$15.99 - $35.99",
    description: "Self-adhesive shipping labels compatible with all printers",
    image: "/shipping-address-labels.jpg",
    features: ["Laser/inkjet compatible", "Strong adhesive", "Various sizes", "Perforated sheets"],
  },
  {
    id: 8,
    name: "Poly Mailer Bags",
    category: "Envelopes",
    price: "$0.25 - $0.75",
    description: "Lightweight, waterproof poly mailers for clothing and soft goods",
    image: "/poly-mailer-shipping-bags.jpg",
    features: ["Waterproof", "Tear-resistant", "Self-sealing", "Lightweight"],
  },
  {
    id: 9,
    name: "Stretch Wrap Film",
    category: "Wrapping",
    price: "$18.99 - $65.99",
    description: "Industrial stretch wrap for palletizing and securing large shipments",
    image: "/stretch-wrap-film-roll.jpg",
    features: ["High stretch capacity", "Puncture resistant", "Various gauges", "Hand/machine rolls"],
  },
  {
    id: 10,
    name: "Packing Peanuts",
    category: "Cushioning",
    price: "$8.99 - $24.99",
    description: "Biodegradable packing peanuts for void fill protection",
    image: "/biodegradable-packing-peanuts.jpg",
    features: ["Biodegradable", "Static-free", "Lightweight", "Bulk packaging"],
  },
  {
    id: 11,
    name: "Kraft Paper Void Fill",
    category: "Cushioning",
    price: "$12.99 - $28.99",
    description: "Eco-friendly kraft paper for void fill and cushioning",
    image: "/kraft-paper-void-fill-packaging.jpg",
    features: ["100% recyclable", "Fan-folded", "Various widths", "Eco-friendly"],
  },
  {
    id: 12,
    name: "Postal Scales",
    category: "Equipment",
    price: "$45.99 - $199.99",
    description: "Digital postal scales for accurate package weighing",
    image: "/digital-postal-scale.jpg",
    features: ["Digital display", "Multiple units", "Tare function", "Battery/AC power"],
  },
  {
    id: 13,
    name: "Shipping Tubes",
    category: "Tubes",
    price: "$1.99 - $8.99",
    description: "Cardboard tubes for shipping posters, documents, and artwork",
    image: "/cardboard-shipping-tubes.jpg",
    features: ["Various lengths", "End caps included", "Crush-resistant", "Recyclable"],
  },
  {
    id: 14,
    name: "Document Envelopes",
    category: "Envelopes",
    price: "$0.15 - $0.85",
    description: "Professional document envelopes for business correspondence",
    image: "/business-document-envelopes.jpg",
    features: ["Window options", "Security tint", "Various sizes", "Self-sealing"],
  },
  {
    id: 15,
    name: "Fragile Stickers",
    category: "Labels",
    price: "$4.99 - $12.99",
    description: "Warning labels and fragile stickers for package identification",
    image: "/fragile-warning-stickers.jpg",
    features: ["Bright colors", "Strong adhesive", "Weather resistant", "Various messages"],
  },
  {
    id: 16,
    name: "Box Cutters & Knives",
    category: "Tools",
    price: "$3.99 - $15.99",
    description: "Professional box cutters and utility knives for packaging",
    image: "/box-cutter-utility-knife.jpg",
    features: ["Retractable blade", "Ergonomic grip", "Safety lock", "Replacement blades"],
  },
  {
    id: 17,
    name: "Tape Dispensers",
    category: "Tools",
    price: "$8.99 - $35.99",
    description: "Heavy-duty tape dispensers for efficient packaging operations",
    image: "/packaging-tape-dispenser.jpg",
    features: ["Adjustable tension", "Non-slip base", "Various sizes", "Durable construction"],
  },
  {
    id: 18,
    name: "Air Pillows",
    category: "Cushioning",
    price: "$15.99 - $45.99",
    description: "Inflatable air pillows for lightweight void fill protection",
    image: "/air-pillow-packaging.jpg",
    features: ["Lightweight", "Space-saving", "Recyclable", "Various sizes"],
  },
  {
    id: 19,
    name: "Postage Meters",
    category: "Equipment",
    price: "₹16,500 - ₹74,500",
    description: "Digital postage meters for high-volume mailing operations",
    image: "/digital-postage-meter.jpg",
    features: ["India Post compatible", "Digital display", "Automatic date", "Secured system"],
  },
  {
    id: 20,
    name: "Speed Post Envelopes",
    category: "Envelopes",
    price: "₹40 - ₹100",
    description: "India Post Speed Post envelopes for express delivery across India",
    image: "https://pbs.twimg.com/media/CpzkgmHVUAEDpJO?format=jpg&name=4096x4096",
    features: ["Next-day delivery", "Online tracking", "Secure handling", "Pan-India service"],
  },
]

const categories = [
  "All",
  "Boxes",
  "Envelopes",
  "Cushioning",
  "Stamps",
  "Tape",
  "Labels",
  "Wrapping",
  "Equipment",
  "Tubes",
  "Tools",
]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Products</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Comprehensive range of parcel packaging supplies and postal products for all your shipping needs
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`flex flex-col md:flex-row gap-4 items-center justify-between transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="p-4">
                  <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{product.category}</Badge>
                    <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
                  </div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription className="text-sm">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="space-y-2 mb-4">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full" asChild><Link href="/contact">Contact for Quote</Link></Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-muted-foreground">Quick delivery of all packaging supplies to your business</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                All products meet industry standards for durability and reliability
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-muted-foreground">Professional guidance for all your packaging and postal needs</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
