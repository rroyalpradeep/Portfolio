import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./globals.css"
import "./project-showcase.css"
import "./code-lab-pro.css"
import "./cinematic-hero.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: "Pradeep Soni | Software Engineer",
  description: "Software engineer at TradeIndia. Backend APIs, PostgreSQL and modern full-stack applications.",
  icons: { icon: "/Fox-Icon.png" },
  metadataBase: new URL("https://www.pradeepsoni.tech"),
  alternates: { canonical: "/" },
  openGraph: { title: "Pradeep Soni | Software Engineer", description: "Reliable APIs, efficient databases and modern web applications.", type: "website" },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
