"use client"

import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

export function Testimonial() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-8">
            <Quote className="w-8 h-8 text-accent" />
          </div>
          <blockquote className="text-xl sm:text-2xl lg:text-3xl text-primary-foreground font-medium leading-relaxed mb-8 text-pretty">
            &ldquo;Working with AMIR IMPEX has transformed our supply chain. Their commitment to quality and reliability
            has made them our trusted partner for all agricultural imports. What&apos;s your story and where do you go
            from here? Tell the world about your business.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <span className="text-accent font-bold text-lg">R</span>
            </div>
            <div className="text-left">
              <div className="font-semibold text-primary-foreground">Rachel M.</div>
              <div className="text-sm text-primary-foreground/70">International Trade Partner</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
