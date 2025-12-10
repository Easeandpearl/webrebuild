"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    name: "White Sesame",
    description: "High-quality white sesame seeds for international markets",
    image: "/sesameseeds-1.jpg",
    category: "Export",
  },
  {
    name: "Soy Beans",
    description: "Nutrient-rich, export-ready soybeans processed to meet international food and manufacturing requirements",
    image: "/soyabeansr.jpg",
    category: "Export",
  },
  {
    name: "Green mung beans",
    description: "Fresh, naturally harvested green mung beans suitable for international distribution and food production",
    image: "/green-mung-beans.jpg",
    category: "Export",
  },
  {
    name: "White Round Beans",
    description: "Clean, carefully selected white round beans prepared to meet global quality and export standards",
    image: "/whitebeanpea.jpg",
    category: "Export",
  },
  {
    name: "Red Kidney Beans",
    description: "Premium-grade red kidney beans sourced for global food supply and export markets",
    image: "/red-kidney-beans.jpg",
    category: "Export",
  },
  


  {
    name: "Palm Oil",
    description: "Refined palm oil products for culinary and industrial use",
    image: "/palm-oil-golden-liquid-premium.jpg",
    category: "Import",
  },
  {
    name: "Lentils",
    description: "Premium-quality lentils sourced from international markets, ensuring freshness and consistency",
    image: "/red-green-lentils-close-up-premium-quality.jpg",
    category: "Import"
  },
  {
    name: "Dates",
    description: "Sweet, high-quality dates from the finest producers",
    image: "/medjool-dates-close-up-premium-quality.jpg",
    category: "Import",
  },
  {
    name: "Stationery materials",
    description: "Durable, high-quality stationery materials designed for reliable everyday office and school use",
    image: "/stationary.jpg",
    category: "Import",
  },
  {
    name: "Soap Noodles",
    description: "High-quality soap noodles for manufacturing premium soaps and personal care products",
    image: "/soapnoodles.jpg",
    category: "Import",
  },
]

export function Products() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])
  const exportProducts = products.filter(p => p.category === "Export")
  const importProducts = products.filter(p => p.category === "Import")

  return (
    <section id="products" ref={sectionRef} className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Premium Agricultural Products
          </h2>
          <p className="text-lg text-muted-foreground">
            We specialize in importing and exporting the finest agricultural products, ensuring quality and reliability
            in every shipment.
          </p>
        </div>

        {/* Products Grid */}
        {/* EXPORT SECTION */}
<h3 className="text-2xl font-bold mb-6">Export Products</h3>
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 mb-16">
  {exportProducts.map((product, index) => (
    <Card
      key={product.name}
      className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <Badge className="absolute top-4 right-4 rounded-full">Export</Badge>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-muted-foreground text-sm">{product.description}</p>
      </CardContent>
    </Card>
  ))}
</div>

{/* IMPORT SECTION */}
<h3 className="text-2xl font-bold mb-6">Import Products</h3>
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
  {importProducts.map((product, index) => (
    <Card
      key={product.name}
      className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <Badge variant="secondary" className="absolute top-4 right-4 rounded-full">
          Import
        </Badge>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-muted-foreground text-sm">{product.description}</p>
      </CardContent>
    </Card>
  ))}
</div>

        {/* <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <Card
              key={product.name}
              className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${product.category === "Import" ? "mt-8" : ""}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Badge
                  variant={product.category === "Export" ? "default" : "secondary"}
                  className="absolute top-4 right-4 rounded-full"
                >
                  {product.category}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
              </CardContent>
            </Card>
          ))}
        </div> */}
      </div>
    </section>
  )
}
