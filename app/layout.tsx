import "./globals.css"
import { Providers } from "./providers"
import { Analytics } from "@vercel/analytics/react"
import Navbar from "@/components/layout/Navbar"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
