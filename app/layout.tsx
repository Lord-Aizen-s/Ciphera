import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "next-themes"
import { Toaster } from "react-hot-toast"
import { AuthProvider } from "@/components/providers/auth-provider"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Ciphera — Private by Design",
  description:
    "Ciphera keeps passwords, identities, and PINs protected with client-side encryption and private-by-design organization.",
  icons: {
    icon: [{ url: "/ciphera-square.png", type: "image/png" }],
    shortcut: ["/ciphera-square.png"],
    apple: [{ url: "/ciphera-square.png", sizes: "512x512", type: "image/png" }],
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b141e" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <AuthProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                className:
                  "!bg-card !text-card-foreground !border !border-border !shadow-lg !rounded-lg",
                duration: 3500,
              }}
            />
          </AuthProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
