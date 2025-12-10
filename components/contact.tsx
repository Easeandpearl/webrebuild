"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Send } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Addis Ababa, Ethiopia",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+251930007553, +251920847970",
  },
  {
    icon: Mail,
    label: "Email",
    value: "amirjemal533@gmail.com",
  },
]

export function Contact() {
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
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Let&apos;s Start a Conversation
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to partner with us? Get in touch and let&apos;s discuss how we can help with your import and export
            needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <h3 className="text-2xl font-bold text-foreground mb-8">Get in Touch</h3>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-card shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="p-3 rounded-xl bg-primary/10">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">{item.label}</div>
                    <div className="font-medium text-foreground">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ethiopian Flag */}
            <div className="mt-10 p-6 rounded-2xl bg-card shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 rounded-lg overflow-hidden shadow-md flex flex-col">
                  <Image
                    src="/ethio.png"  
                    alt="Ethiopian Flag"
                    width={64}   
                    height={48}  
                    className="object-cover"
                    />
                  {/* /* <div className="flex-1 bg-green-500" />
                  <div className="flex-1 bg-yellow-400" />
                  <div className="flex-1 bg-red-500" /> */ }
                </div>
                <div>
                  <div className="font-semibold text-foreground">Amir Jemal</div>
                  <div className="text-sm text-muted-foreground">Proudly Ethiopian</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <form className="p-8 rounded-3xl bg-card shadow-xl">
              <h3 className="text-2xl font-bold text-foreground mb-8">Send a Message</h3>
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <Input id="name" placeholder="John Doe" className="rounded-xl h-12" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl h-12" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <Input id="subject" placeholder="How can we help?" className="rounded-xl h-12" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your requirements..."
                    className="rounded-xl min-h-[150px] resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl h-12 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </div>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  )
}
