import Link from "next/link"
import Image from "next/image"
import { Leaf, Instagram, Linkedin } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
]

const products = ["Lentils", "Sesame Seeds", "Beans", "Palm Oil", "Soap Noodles", "Dates"]

const socialLinks = [
  // { icon: Facebook, href: "#", label: "Facebook" },
  // { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/amir-jemal-217679363/", label: "LinkedIn" },
  // { icon: Mail, href: "mailto:amirjemal533@gmail.com", label: "Email" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#home" className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-primary/20">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-background">AMIR IMPEX</span>
            </Link>
            <p className="text-background/70 mb-6 leading-relaxed">
              Your trusted partner for quality agricultural imports and exports. Connecting Ethiopian products to the
              world since 2016.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2.5 rounded-xl bg-background/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-background mb-6">Our Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <span className="text-background/70">{product}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-background mb-6">Contact Info</h4>
            <ul className="space-y-4 text-background/70">
              <li>
                <div className="text-sm text-background/50 mb-1">Address</div>
                Addis Ababa, Ethiopia
              </li>
              <li>
                <div className="text-sm text-background/50 mb-1">Phone</div>
                +251930007553
                <br />
                +251920847970
              </li>
              <li>
                <div className="text-sm text-background/50 mb-1">Email</div>
                amirjemal533@gmail.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} AMIR IMPEX. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-16 h-12 rounded-lg overflow-hidden shadow-md flex-shrink-0">
                <Image
                src="/ethio.png"
                alt="Ethiopian Flag"
                width={64}
                height={48}
                className="object-cover"
                />
              </div>  
              {/* <div className="w-8 h-6 rounded overflow-hidden flex flex-col">
                <div className="flex-1 bg-green-500" />
                <div className="flex-1 bg-yellow-400" />
                <div className="flex-1 bg-red-500" />
              </div> */}
              <span className="text-sm text-background/60">Made in Ethiopia</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
