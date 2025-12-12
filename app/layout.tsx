import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, DM_Serif_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _dmSans = DM_Sans({ subsets: ["latin"] })
const _dmSerif = DM_Serif_Display({ weight: ["400"], subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ade Akanji & Co. - Estate Surveyors & Valuers",
  description: "Professional estate surveying and valuation services in Lagos, Nigeria. NIESV certified.",
  icons: {
    icon: "/aac-icon.png"
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
