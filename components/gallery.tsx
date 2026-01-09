"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const galleryImages = [
  {
    src: "/yellowpea.webp",
    alt: "Yellow Pea(UKRAINE)",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/warehouse.webp",
    alt: "Warehouse",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/carfront.webp",
    alt: "Loading from Container",
    span: "col-span-1 row-span-1",
  },
  {
    src: "soapnoodles.webp",
    alt: "Soap Noodles(MALASYIA)",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/container.webp?",
    alt: "Dates",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/palmoil.webp",
    alt: "Palmoil(MALAYSIA)",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/sesame.mp4",
    alt: "Sesame Seeds",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/kidney beans.mp4",
    alt: "Kidney Beans",
    span: "col-span-1 row-span-1",
  }
  // {
  //   src: "/variety-kidney-beans.jpg",
  //   alt: "Packed Kidney Beans",
  //   span: "col-span-1 row-span-1",
  // },
  // {
  //   src: "/greenbeans.jpg",
  //   alt: "Packed Grean Beans",
  //   span: "col-span-1 row-span-1",
  // },
]

export function Gallery() {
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

  return (
    <section id="gallery" ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Our Operations
          </h2>
          <p className="text-lg text-muted-foreground">
            Take a look at our facilities, processes, and the journey of our products from farm to international
            markets.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => {
            const isVideo = image.src.endsWith(".mp4")||image.src.endsWith(".webm");
            return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl lg:rounded-3xl ${image.span} transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}

              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`relative overflow-hidden ${image.span} aspect-[4/3]`}>
              {isVideo ? (
                <video
                  src={image.src}
                  className="w-full h full object-cover transition-transform duration-700 hover:scale-110"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              )}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-4 lg:p-6">
                  <span className="text-primary-foreground font-medium text-sm lg:text-base">{image.alt}</span>
                </div>
              </div>
            </div>
            )
 })}
        </div>
      </div>
    </section>
  )
}
