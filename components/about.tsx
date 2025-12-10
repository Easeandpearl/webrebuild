"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, ArrowRight } from "lucide-react"

const commitments = [
  "Ensuring quality and reliability in every shipment",
  "Supporting sustainable trade practices",
  "Strengthening connections between producers and consumers worldwide",
]

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images Grid */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/green-mung-beans-close-up-agricultural.jpg"
                    alt="Green mung beans"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    src="/yellow-lentils-close-up-texture.jpg"
                    alt="Yellow lentils"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    src="/sesame-seeds-white-close-up.jpg"
                    alt="Sesame seeds"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/red-kidney-beans-close-up-agricultural.jpg"
                    alt="Red kidney beans"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Welcome to <span className="text-primary">AMIR PULSES</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded Space Import & Export has proudly served the global trade community for the past 8 years, building
              strong partnerships and delivering quality products across borders.
            </p>

            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-2xl bg-muted/50">
                <h3 className="font-semibold text-foreground mb-2">What We Do</h3>
                <p className="text-muted-foreground text-sm">
                  <strong>Imports:</strong> We specialize in bringing essential foodstuffs and raw materials into the
                  market, including lentils, dates, palm oils, and stationery materials.
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  <strong>Exports:</strong> We share the richness of our region with the world, exporting sesame seeds,
                  beans, pulses, and more agricultural products to international markets.
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-10">
              <h4 className="font-semibold text-foreground">Our Commitment</h4>
              {commitments.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="rounded-full px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <Link href="#products" className="flex items-center gap-2">
                See Our Products
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
