import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: true,
})

export const metadata: Metadata = {
  title: "AMIR IMPEX | Premium Export & Import House",
  description:
    "Ethiopia's trusted partner for global trade - specializing in quality pulses, sesame seeds, beans, and agricultural products.",
  keywords: [
    "export",
    "import",
    "Ethiopia",
    "pulses",
    "sesame seeds",
    "beans",
    "agricultural products",
    "global trade",
  ],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
