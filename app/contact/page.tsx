"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Clock, MessageCircle, Send } from "lucide-react"



import { useState, useEffect } from "react"

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/parcel-logistics-warehouse.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge className="mb-4 text-sm px-4 py-2">Get In Touch</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Contact <span className="text-primary">Our Team</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Ready to elevate your packaging solutions? Our expert team is here to help you find the perfect products
              for your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
              <h2 className="text-3xl font-bold text-foreground mb-4">Let's Start a Conversation</h2>
              <p className="text-lg text-muted-foreground">
                We're here to help with all your parcel packaging and postal needs
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
              {/* Primary Contact */}
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-2">Email Us</h3>
                      <p className="text-muted-foreground mb-4">
                        Send us an email anytime and we'll get back to you promptly
                      </p>
                      <a
                        href="mailto:amit@samarsalesCoroporation.com"
                        className="text-lg font-semibold text-primary hover:text-accent transition-colors duration-200 hover:underline"
                      >
                        amit@samarsalesCoroporation.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-2">Business Hours</h3>
                      <p className="text-muted-foreground mb-4">We're available during these hours</p>
                      <div className="space-y-2 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Monday - Friday:</span>
                          <span className="font-medium">9:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Saturday:</span>
                          <span className="font-medium">10:00 AM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday:</span>
                          <span className="font-medium">Closed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Response Times */}
            <Card className="mb-16 bg-gradient-to-r from-primary/5 to-accent/5 border-0">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Quick Response Guarantee</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    We understand that time is crucial in business. That's why we prioritize quick responses to all
                    inquiries.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">2-4 hrs</div>
                      <div className="text-sm text-muted-foreground">General Inquiries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">Same Day</div>
                      <div className="text-sm text-muted-foreground">Quote Requests</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">1 hr</div>
                      <div className="text-sm text-muted-foreground">Urgent Matters</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Badge variant="outline" className="mb-4">
              FAQ
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Quick answers to common questions about our products and services
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Do you offer bulk discounts?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  We provide competitive bulk pricing for large orders. The more you order, the better the rates.
                  Contact us with your specific requirements for a personalized quote.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  What payment methods do you accept?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  We accept all major credit cards, bank transfers, and offer flexible net payment terms for established
                  business customers with approved credit.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  How fast is your delivery?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Standard delivery is 3-5 business days nationwide. We also offer expedited shipping options including
                  next-day delivery for urgent orders.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Do you provide custom packaging solutions?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes! We specialize in custom packaging solutions including branded boxes, custom sizes, and
                  specialized packaging for unique product requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Can you help with packaging design?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Our expert team provides consultation on optimal packaging solutions for your specific products,
                  ensuring maximum protection and cost-effectiveness.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Do you offer samples?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, we provide samples for most of our products so you can evaluate quality and suitability before
                  placing larger orders. Contact us to request samples.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
