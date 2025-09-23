"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Package, Mail, Shield, Truck } from "lucide-react"
import Link from "next/link"
import { convertUSDtoINR } from "@/lib/utils"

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
    name: "USPS Forever Stamps",
    category: "Stamps",
    price: "$0.68 each",
    description: "Official USPS Forever stamps for standard mail delivery",
    image: "/usps-forever-stamps.jpg",
    features: ["Never expire", "Standard rate", "Various designs", "Authentic USPS"],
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
    name: "Priority Mail Boxes",
    category: "Boxes",
    price: "Free with service",
    description: "Official USPS Priority Mail boxes for expedited shipping",
    image: "/usps-priority-mail-boxes.jpg",
    features: ["Free with service", "Flat rate options", "Various sizes", "Pre-printed"],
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
    price: "$199.99 - $899.99",
    description: "Digital postage meters for high-volume mailing operations",
    image: "/digital-postage-meter.jpg",
    features: ["USPS approved", "Digital display", "Automatic date", "Sealed system"],
  },
  {
    id: 20,
    name: "Express Mail Envelopes",
    category: "Envelopes",
    price: "Free with service",
    description: "USPS Express Mail envelopes for overnight delivery",
    image: "/express-mail-envelope.jpg",
    features: ["Overnight delivery", "Tracking included", "Insurance included", "Various sizes"],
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
          <div className="text-center max-w-3xl mx-auto">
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
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                    <span className="text-lg font-bold text-primary">{convertUSDtoINR(product.price)}</span>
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
