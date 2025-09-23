"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-6xl font-light text-foreground mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ready to streamline your shipping operations? Contact us for premium packaging solutions and competitive
            pricing.
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="border-0 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 max-w-md w-full">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Email Us</h3>
              <p className="text-lg text-muted-foreground mb-6">Get quotes, product information, and support</p>
              <a
                href="mailto:amit@samarsalesCoroporation.com"
                className="text-xl font-medium text-accent hover:text-primary transition-colors duration-200"
              >
                amit@samarsalesCoroporation.com
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">We typically respond within 24 hours during business days</p>
        </div>
      </div>
    </section>
  )
}
