"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const clients = [
  { name: "Client A", logo: "/DS.webp" },
  { name: "Client B", logo: "/minimal.webp" },
  { name: "Client C", logo: "/caleypeace.webp" },
  { name: "Client D", logo: "/star.webp" },
]

export function Clients() {
  return (
    <section id="clients" className="py-24 bg-muted/20">
      <div className="container mx-auto px-2 lg:px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Our Clients
          </h2>
          <p className="text-muted-foreground text-lg">
            Trusted by leading companies across the globe
          </p>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="flex justify-center space-x-6 overflow-x-auto py-4 px-4 scrollbar-hide">
          {clients.map((client) => (
            <Card
              key={client.name}
              className="flex-shrink-0 w-40 h-40 sm:w-48 sm:h-48 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="flex items-center justify-center p-4">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
